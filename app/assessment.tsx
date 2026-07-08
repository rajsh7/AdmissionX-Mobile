import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Square, CheckSquare } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface QuestionOption {
  id: string;
  text: string;
  checked: boolean;
}

export default function AssessmentScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [step, setStep] = useState(1);
  const [options, setOptions] = useState<QuestionOption[]>([
    { id: '1', text: 'Solving mathematical problems', checked: true },
    { id: '2', text: 'Helping people', checked: true },
    { id: '3', text: 'Designing or creating things', checked: false },
    { id: '4', text: 'Leading or managing teams', checked: true },
    { id: '5', text: 'Writing or communicating', checked: false },
    { id: '6', text: 'Working with computers', checked: true },
  ]);

  const toggleOption = (id: string) => {
    setOptions(prev => prev.map(opt => 
      opt.id === id ? { ...opt, checked: !opt.checked } : opt
    ));
  };

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
      setOptions([
        { id: '1', text: 'Artificial Intelligence & Data Science', checked: false },
        { id: '2', text: 'Corporate Management & Strategy', checked: false },
        { id: '3', text: 'Hospital Care & Medicine', checked: false },
        { id: '4', text: 'Public Policy & Civil Services', checked: false },
      ]);
    } else if (step === 2) {
      setStep(3);
      setOptions([
        { id: '1', text: 'Metro Cities (Delhi, Bangalore, Mumbai)', checked: true },
        { id: '2', text: 'Under ₹2.0L Avg Fees', checked: false },
        { id: '3', text: 'Top 50 NIRF Rankings', checked: false },
        { id: '4', text: 'Highest Placement Packages', checked: true }
      ]);
    } else {
      Alert.alert(
        'Assessment Complete',
        'Based on your profile, your primary matching track is:\n\n1. Engineering (Computer Science & AI) in Delhi NCR / Bangalore\n2. Management (MBA)',
        [
          { 
            text: 'Explore Match Colleges', 
            onPress: () => router.replace({
              pathname: '/(tabs)/two',
              params: { course: 'B.Tech CSE', location: 'Delhi NCR' }
            }) 
          }
        ]
      );
    }
  };

  return (
    <View style={styles.outerContainer}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ChevronLeft size={22} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Career Assessment</Text>
        <View style={styles.stepBadge}>
          <Text style={styles.stepBadgeText}>{step}/3</Text>
        </View>
      </View>

      {/* Progress Bar visual indicator */}
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${(step / 3) * 100}%` }]} />
      </View>

      <ScrollView 
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <Text style={styles.questionText}>
          {step === 1 
            ? 'Which activities do you enjoy most?' 
            : step === 2
            ? 'Which industries sound most appealing to you?'
            : 'What are your preferred locations or budget constraints?'}
        </Text>
        <Text style={styles.subtitleText}>Select all that apply</Text>

        {/* Options List */}
        <View style={styles.optionsList}>
          {options.map((opt) => (
            <TouchableOpacity 
              key={opt.id} 
              style={[styles.optionRow, opt.checked && styles.selectedOptionRow]}
              onPress={() => toggleOption(opt.id)}
            >
              <Text style={[styles.optionText, opt.checked && styles.selectedOptionText]}>
                {opt.text}
              </Text>
              {opt.checked ? (
                <CheckSquare size={20} color="#E50914" />
              ) : (
                <Square size={20} color="#cbd5e1" />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Next Footer Button */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>{step === 2 ? 'Submit' : 'Next'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 8,
  },
  backBtn: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  stepBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  stepBadgeText: {
    fontSize: 12,
    color: '#475569',
    fontWeight: 'bold',
  },
  progressBarBg: {
    height: 4,
    backgroundColor: '#e2e8f0',
    width: '100%',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#E50914',
  },
  questionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 6,
    lineHeight: 24,
  },
  subtitleText: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 24,
  },
  optionsList: {
    gap: 16,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 16,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  selectedOptionRow: {
    borderColor: '#fca5a5',
    backgroundColor: '#fff5f5',
  },
  optionText: {
    fontSize: 14,
    color: '#334155',
    fontWeight: '600',
    flex: 1,
    paddingRight: 10,
  },
  selectedOptionText: {
    color: '#0f172a',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  nextButton: {
    backgroundColor: '#E50914',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
