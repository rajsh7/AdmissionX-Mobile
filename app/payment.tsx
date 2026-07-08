import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, TextInput, ScrollView, Modal, FlatList, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, Lock, ChevronDown, Check } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as SecureStore from 'expo-secure-store';
import api from '../services/api';

export default function PaymentScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { univId, univName, courseName } = useLocalSearchParams<{ univId: string; univName: string; courseName: string }>();

  // Step state: 'details' | 'payment'
  const [step, setStep] = useState<'details' | 'payment'>('details');

  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [qualification, setQualification] = useState('');
  const [gpa, setGpa] = useState('');
  
  // Selected course
  const [selectedCourse, setSelectedCourse] = useState(courseName || 'B.Tech in Computer Science');
  const [coursesList, setCoursesList] = useState<string[]>([]);
  const [isCoursePickerOpen, setIsCoursePickerOpen] = useState(false);
  const [loadingCourses, setLoadingCourses] = useState(false);

  // Payment method
  const [selectedMethod, setSelectedMethod] = useState<'easebuzz' | 'upi' | 'card' | 'netbanking'>('easebuzz');

  // Load college courses dynamically
  useEffect(() => {
    const loadCollegeCourses = async () => {
      if (!univId) return;
      setLoadingCourses(true);
      try {
        const queryId = univId.startsWith('rec-') ? univId.replace('rec-', '') : univId;
        const res = await api.get(`/colleges/${queryId}`);
        if (res.data && Array.isArray(res.data.courses)) {
          setCoursesList(res.data.courses);
          if (res.data.courses.length > 0 && !courseName) {
            setSelectedCourse(res.data.courses[0]);
          }
        }
      } catch (err) {
        console.warn('Failed to load courses, utilizing fallback list:', err);
        setCoursesList([
          'B.Tech Computer Science',
          'B.Tech Information Technology',
          'B.Tech Electronics & Comm',
          'BBA General',
          'MBA Business Analytics',
          'BCA Mobile Applications'
        ]);
      } finally {
        setLoadingCourses(false);
      }
    };
    loadCollegeCourses();
  }, [univId]);

  // Form submission check
  const handleProceedToPayment = () => {
    if (!fullName.trim()) return Alert.alert('Error', 'Please enter your Full Name');
    if (!email.trim() || !email.includes('@')) return Alert.alert('Error', 'Please enter a valid Email Address');
    if (!phone.trim() || phone.length < 10) return Alert.alert('Error', 'Please enter a valid 10-digit Phone Number');
    if (!qualification.trim()) return Alert.alert('Error', 'Please select or enter your Last Qualification');
    if (!gpa.trim()) return Alert.alert('Error', 'Please enter your aggregate percentage / CGPA');

    setStep('payment');
  };

  const handlePay = async () => {
    try {
      // 1. Save new application to SecureStore
      const stored = await SecureStore.getItemAsync('adx_applications');
      const appsList = stored ? JSON.parse(stored) : [];
      
      const newApplication = {
        id: `app-${Date.now()}`,
        course: selectedCourse,
        university: univName || 'Galgotias University',
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        appId: `ADX${Math.floor(10000 + Math.random() * 90000)}`,
        status: 'Submitted',
        statusColor: '#00CC66',
        statusBg: '#EBFDF3',
        logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=100&q=80',
        logoTxt: (univName || 'HU').substring(0, 3).toUpperCase()
      };

      appsList.unshift(newApplication);
      await SecureStore.setItemAsync('adx_applications', JSON.stringify(appsList));

      // 2. Alert Success
      Alert.alert(
        'Payment Successful',
        `Your application for ${selectedCourse} at ${univName} has been submitted successfully.\n\nApplication ID: ${newApplication.appId}`,
        [
          {
            text: 'Track Application',
            onPress: () => router.replace('/my-applications')
          }
        ]
      );
    } catch (err) {
      console.error('Failed to process application pay:', err);
      Alert.alert('Error', 'Something went wrong while submitting your application.');
    }
  };

  return (
    <View style={styles.outerContainer}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10, paddingBottom: 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => step === 'payment' ? setStep('details') : router.back()}>
          <ChevronLeft size={22} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{step === 'details' ? 'Application Form' : 'Payment Details'}</Text>
        <View style={{ width: 34 }} />
      </View>

      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Step Indicator */}
        <View style={styles.indicatorContainer}>
          <View style={styles.indicatorRow}>
            <View style={[styles.indicatorCircle, styles.activeIndicator]}>
              <Text style={styles.indicatorText}>1</Text>
            </View>
            <Text style={[styles.indicatorLabel, styles.activeIndicatorLabel]}>Details</Text>
            <View style={[styles.indicatorLine, step === 'payment' && styles.activeLine]} />
            <View style={[styles.indicatorCircle, step === 'payment' && styles.activeIndicator]}>
              <Text style={[styles.indicatorText, step !== 'payment' && styles.inactiveText]}>2</Text>
            </View>
            <Text style={[styles.indicatorLabel, step === 'payment' && styles.activeIndicatorLabel]}>Payment</Text>
          </View>
        </View>

        <ScrollView style={styles.scrollContainer} contentContainerStyle={{ paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        {step === 'details' ? (
          <View style={styles.formContainer}>
            <Text style={styles.sectionHeader}>Choose Course</Text>
            
            {/* Course Selector Dropdown */}
            <TouchableOpacity style={styles.dropdownTrigger} onPress={() => setIsCoursePickerOpen(true)}>
              <Text style={styles.dropdownValue}>{selectedCourse}</Text>
              <ChevronDown size={18} color="#64748b" />
            </TouchableOpacity>

            <Text style={styles.sectionHeader}>Personal Information</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name (As in Class 10/12 Certificate)</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="Enter your full name"
                placeholderTextColor="#94a3b8"
                value={fullName}
                onChangeText={setFullName}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="Enter your email"
                placeholderTextColor="#94a3b8"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone Number</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="Enter your 10-digit mobile number"
                placeholderTextColor="#94a3b8"
                keyboardType="phone-pad"
                maxLength={10}
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            <Text style={styles.sectionHeader}>Academic Details</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Highest Qualification</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="e.g. Class 12, Bachelor of Commerce"
                placeholderTextColor="#94a3b8"
                value={qualification}
                onChangeText={setQualification}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Qualifying Score (Aggregate % or CGPA)</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="e.g. 85% or 8.2 CGPA"
                placeholderTextColor="#94a3b8"
                value={gpa}
                onChangeText={setGpa}
              />
            </View>
          </View>
        ) : (
          <View style={styles.paymentContainer}>
            {/* Application Summary */}
            <Text style={styles.sectionTitle}>Application Summary</Text>
            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <View style={styles.logoBadge}>
                  <Text style={styles.logoBadgeText}>{(univName || 'HU').substring(0,2).toUpperCase()}</Text>
                </View>
                <View style={styles.summaryDetails}>
                  <Text style={styles.univName}>{univName}</Text>
                  <Text style={styles.courseName}>{selectedCourse}</Text>
                </View>
              </View>
              <View style={styles.divider} />
              
              {/* Fee Breakdown */}
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Registration Fee</Text>
                <Text style={styles.breakdownValue}>₹ 750</Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Processing Charges</Text>
                <Text style={styles.breakdownValue}>₹ 250</Text>
              </View>
              <View style={styles.divider} />
              
              <View style={styles.feeRow}>
                <Text style={styles.feeLabel}>Total Application Fee</Text>
                <Text style={styles.feeAmount}>₹ 1,000</Text>
              </View>
            </View>

            {/* Payment Method Selector */}
            <Text style={styles.sectionTitle}>Payment Method</Text>
            <View style={styles.methodsList}>
              {/* Easebuzz option */}
              <TouchableOpacity 
                style={[styles.methodRow, selectedMethod === 'easebuzz' && styles.selectedMethodRow]}
                onPress={() => setSelectedMethod('easebuzz')}
              >
                <View style={styles.methodRowLeft}>
                  <View style={styles.radioOuter}>
                    {selectedMethod === 'easebuzz' && <View style={styles.radioInner} />}
                  </View>
                  <View style={styles.methodDetails}>
                    <Text style={styles.methodName}>Easebuzz Checkout</Text>
                    <Text style={styles.methodRecommendText}>Recommended (UPI, Card, Netbanking)</Text>
                  </View>
                </View>
              </TouchableOpacity>

              {/* UPI Option */}
              <TouchableOpacity 
                style={[styles.methodRow, selectedMethod === 'upi' && styles.selectedMethodRow]}
                onPress={() => setSelectedMethod('upi')}
              >
                <View style={styles.methodRowLeft}>
                  <View style={styles.radioOuter}>
                    {selectedMethod === 'upi' && <View style={styles.radioInner} />}
                  </View>
                  <View style={styles.methodDetails}>
                    <Text style={styles.methodName}>Instant UPI (GPay, PhonePe, Paytm)</Text>
                  </View>
                </View>
              </TouchableOpacity>

              {/* Card Option */}
              <TouchableOpacity 
                style={[styles.methodRow, selectedMethod === 'card' && styles.selectedMethodRow]}
                onPress={() => setSelectedMethod('card')}
              >
                <View style={styles.methodRowLeft}>
                  <View style={styles.radioOuter}>
                    {selectedMethod === 'card' && <View style={styles.radioInner} />}
                  </View>
                  <View style={styles.methodDetails}>
                    <Text style={styles.methodName}>Credit / Debit Card</Text>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        )}
        </ScrollView>

        {/* Footer bar */}
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          {step === 'details' ? (
            <TouchableOpacity style={styles.payButton} onPress={handleProceedToPayment}>
              <Text style={styles.payButtonText}>Proceed to Payment</Text>
            </TouchableOpacity>
          ) : (
            <>
              <View style={styles.amountBar}>
                <Text style={styles.totalLabel}>Payable Amount</Text>
                <Text style={styles.totalVal}>₹ 1,000</Text>
              </View>
              <TouchableOpacity style={styles.payButton} onPress={handlePay}>
                <Lock size={16} color="#ffffff" style={{ marginRight: 4 }} />
                <Text style={styles.payButtonText}>Pay Securely via Easebuzz</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </KeyboardAvoidingView>

      {/* Course Selector Dropdown Modal */}
      <Modal visible={isCoursePickerOpen} animationType="slide" transparent>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Course</Text>
              <TouchableOpacity onPress={() => setIsCoursePickerOpen(false)}>
                <Text style={styles.closeBtnText}>Done</Text>
              </TouchableOpacity>
            </View>
            {loadingCourses ? (
              <ActivityIndicator size="large" color="#E50914" style={{ marginVertical: 40 }} />
            ) : (
              <FlatList
                data={coursesList}
                keyExtractor={(item) => item}
                renderItem={({ item }) => {
                  const isSelected = selectedCourse === item;
                  return (
                    <TouchableOpacity 
                      style={[styles.courseOptionRow, isSelected && styles.selectedOptionRow]}
                      onPress={() => {
                        setSelectedCourse(item);
                        setIsCoursePickerOpen(false);
                      }}
                    >
                      <Text style={[styles.courseOptionText, isSelected && styles.selectedOptionText]}>{item}</Text>
                      {isSelected && <Check size={18} color="#E50914" />}
                    </TouchableOpacity>
                  );
                }}
                contentContainerStyle={{ paddingBottom: 30 }}
              />
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    backgroundColor: '#ffffff',
  },
  backBtn: {
    padding: 6,
  },
  headerTitle: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: 'bold',
  },
  indicatorContainer: {
    paddingVertical: 14,
    backgroundColor: '#f8fafc',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  indicatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  indicatorCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#cbd5e1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeIndicator: {
    backgroundColor: '#E50914',
  },
  indicatorText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  inactiveText: {
    color: '#475569',
  },
  indicatorLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
  },
  activeIndicatorLabel: {
    color: '#E50914',
    fontWeight: 'bold',
  },
  indicatorLine: {
    width: 40,
    height: 2,
    backgroundColor: '#cbd5e1',
  },
  activeLine: {
    backgroundColor: '#E50914',
  },
  scrollContainer: {
    flex: 1,
    padding: 20,
  },
  formContainer: {
    gap: 16,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 8,
  },
  dropdownTrigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#f8fafc',
  },
  dropdownValue: {
    fontSize: 14,
    color: '#0f172a',
    fontWeight: '600',
  },
  inputGroup: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: '#0f172a',
    backgroundColor: '#ffffff',
  },
  paymentContainer: {
    gap: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 16,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBadge: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#D30000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  summaryDetails: {
    marginLeft: 14,
    flex: 1,
  },
  univName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  courseName: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 12,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  breakdownLabel: {
    fontSize: 12,
    color: '#64748b',
  },
  breakdownValue: {
    fontSize: 12,
    color: '#334155',
    fontWeight: '500',
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  feeLabel: {
    fontSize: 13,
    color: '#0f172a',
    fontWeight: 'bold',
  },
  feeAmount: {
    fontSize: 16,
    color: '#D30000',
    fontWeight: 'bold',
  },
  methodsList: {
    gap: 10,
  },
  methodRow: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 14,
  },
  selectedMethodRow: {
    borderColor: '#fca5a5',
    backgroundColor: '#fff5f5',
  },
  methodRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#cbd5e1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E50914',
  },
  methodDetails: {
    flex: 1,
  },
  methodName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#334155',
  },
  methodRecommendText: {
    fontSize: 10,
    color: '#16a34a',
    fontWeight: 'bold',
    marginTop: 2,
  },
  footer: {
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  amountBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '500',
  },
  totalVal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  payButton: {
    backgroundColor: '#E50914',
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  payButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '60%',
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingBottom: 10,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  closeBtnText: {
    fontSize: 14,
    color: '#E50914',
    fontWeight: 'bold',
  },
  courseOptionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f8fafc',
  },
  selectedOptionRow: {
    backgroundColor: '#fff5f5',
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  courseOptionText: {
    fontSize: 13,
    color: '#334155',
    flex: 1,
  },
  selectedOptionText: {
    color: '#E50914',
    fontWeight: 'bold',
  },
});
