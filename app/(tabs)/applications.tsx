import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, ActivityIndicator, Alert, TextInput, Image, Modal, Animated, Dimensions } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { useRouter } from 'expo-router';
import { 
  Menu, Bell, X, CheckCheck, LogOut, HelpCircle, BarChart2, Home, Search,
  ChevronRight, Headphones, Heart, Bookmark, BookOpen, School, FileText, 
  Laptop, TrendingUp, Stethoscope, MapPin, CheckCircle, Award, SlidersHorizontal,
  GraduationCap, ClipboardList, Target, User, MessageSquare, ArrowRight, Calendar,
  ArrowRightLeft, Sparkles, CheckCircle2, Check, Globe, Calculator, Clock
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CounsellingScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  // Interactive Modals States
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingDate, setBookingDate] = useState('Tomorrow');
  const [bookingTime, setBookingTime] = useState('10:00 AM');
  const [bookingType, setBookingType] = useState('General Career Counseling');
  
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const slideAnim = useRef(new Animated.Value(-Dimensions.get('window').width)).current;

  // Mock Notifications
  const [notifications, setNotifications] = useState([
    {
      id: 'n-1',
      title: 'Welcome to AdmissionX!',
      description: 'Start exploring top universities and complete your profile to begin applying.',
      time: '2 hours ago',
      read: false,
      type: 'success'
    },
    {
      id: 'n-2',
      title: 'Stanford Application Status Updated',
      description: 'Your application is now under review by the university admissions board.',
      time: '1 day ago',
      read: false,
      type: 'info'
    },
    {
      id: 'n-3',
      title: 'SAT Test Reminder',
      description: 'The upcoming registration window for the December SAT closes in 5 days.',
      time: '3 days ago',
      read: true,
      type: 'alert'
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const quickHelpCategories = [
    { id: 'qh-1', name: 'Free Counselling', subtext: 'Talk to our experts for free', icon: User, color: '#EF4444', bg: '#FFF2F2' },
    { id: 'qh-2', name: 'Book Session', subtext: 'Schedule 1:1 counselling', icon: Calendar, color: '#9933FF', bg: '#FAF2FF' },
    { id: 'qh-3', name: 'Career Assessment', subtext: 'Discover the right career for you', icon: Target, color: '#00CC66', bg: '#EBFDF3' },
    { id: 'qh-4', name: 'Financial Planner', subtext: 'Plan your education budget', icon: Calculator, color: '#0066FF', bg: '#EBF3FF' },
    { id: 'qh-5', name: 'Ask an Expert', subtext: 'Get answers to your queries', icon: HelpCircle, color: '#FF9500', bg: '#FFF9F0' },
  ];

  const topServices = [
    {
      id: 'ts-1',
      name: 'Admission Guidance',
      subtext: 'Get step-by-step guidance for college admissions.',
      icon: GraduationCap,
      color: '#D30000',
      bg: '#FFF2F2'
    },
    {
      id: 'ts-2',
      name: 'College Shortlisting',
      subtext: 'Shortlist the best colleges based on your profile.',
      icon: FileText,
      color: '#9933FF',
      bg: '#FAF2FF'
    },
    {
      id: 'ts-3',
      name: 'Counselling Support',
      subtext: 'Expert support for counselling and seat allocation.',
      icon: School,
      color: '#00CC66',
      bg: '#EBFDF3'
    }
  ];

  const openDrawer = () => {
    setIsDrawerOpen(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(slideAnim, {
      toValue: -Dimensions.get('window').width,
      duration: 220,
      useNativeDriver: true,
    }).start(() => setIsDrawerOpen(false));
  };

  const handleDrawerNavigate = (route: string) => {
    closeDrawer();
    router.push(route as any);
  };

  const handleAuthenticatedAction = (route: string, screenName: string) => {
    closeDrawer();
    if (user) {
      router.push(route as any);
    } else {
      Alert.alert(
        'Login Required',
        `Please log in to access ${screenName}.`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Log In', onPress: () => router.push('/(auth)/login') }
        ]
      );
    }
  };

  const Compass = ({ size, color }: { size: number; color: string }) => (
    <View style={{ transform: [{ rotate: '45deg' }] }}>
      <SlidersHorizontal size={size} color={color} />
    </View>
  );

  const renderDrawer = () => {
    if (!isDrawerOpen) return null;
    const screenWidth = Dimensions.get('window').width;

    return (
      <Modal transparent={true} visible={isDrawerOpen} onRequestClose={closeDrawer} animationType="none">
        <View style={styles.drawerOverlay}>
          <TouchableOpacity style={styles.drawerBackdrop} activeOpacity={1} onPress={closeDrawer} />
          <Animated.View style={[styles.drawerContent, { width: screenWidth * 0.78, transform: [{ translateX: slideAnim }] }]}>
            <View style={[styles.drawerHeader, { paddingTop: insets.top + 16 }]}>
              <View style={styles.drawerUserSection}>
                {user ? (
                  <>
                    <View style={styles.drawerAvatar}>
                      <Text style={styles.drawerAvatarText}>
                        {user.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'ST'}
                      </Text>
                    </View>
                    <View style={styles.drawerUserInfo}>
                      <Text style={styles.drawerUserName} numberOfLines={1}>{user.name}</Text>
                      <Text style={styles.drawerUserEmail} numberOfLines={1}>{user.email}</Text>
                    </View>
                  </>
                ) : (
                  <>
                    <View style={styles.drawerAvatarGuest}>
                      <User size={24} color="#64748b" />
                    </View>
                    <View style={styles.drawerUserInfo}>
                      <Text style={styles.drawerUserName}>Welcome Guest</Text>
                      <TouchableOpacity style={styles.drawerLoginBtn} onPress={() => { closeDrawer(); router.push('/(auth)/login'); }}>
                        <Text style={styles.drawerLoginBtnText}>Log In / Sign Up</Text>
                      </TouchableOpacity>
                    </View>
                  </>
                )}
              </View>
              <TouchableOpacity style={styles.drawerCloseBtn} onPress={closeDrawer}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.drawerItemsContainer} showsVerticalScrollIndicator={false}>
              <TouchableOpacity style={styles.drawerItem} onPress={() => { closeDrawer(); router.push('/(tabs)'); }}>
                <Home size={20} color="#64748b" />
                <Text style={styles.drawerItemText}>Home</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.drawerItem} onPress={() => handleDrawerNavigate('/(tabs)/two')}>
                <Search size={20} color="#64748b" />
                <Text style={styles.drawerItemText}>Explore</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.drawerItem} onPress={() => { closeDrawer(); }}>
                <Headphones size={20} color="#D30000" />
                <Text style={[styles.drawerItemText, styles.activeDrawerItemText]}>Counselling</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.drawerItem} onPress={() => handleAuthenticatedAction('/my-applications', 'Applications')}>
                <FileText size={20} color="#64748b" />
                <Text style={styles.drawerItemText}>My Applications</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.drawerItem} onPress={() => handleAuthenticatedAction('/(tabs)/dashboard', 'Dashboard')}>
                <BarChart2 size={20} color="#64748b" />
                <Text style={styles.drawerItemText}>Dashboard & Stats</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.drawerItem} onPress={() => handleAuthenticatedAction('/(tabs)/profile', 'Profile')}>
                <User size={20} color="#64748b" />
                <Text style={styles.drawerItemText}>My Profile</Text>
              </TouchableOpacity>

              <View style={styles.drawerDivider} />

              <TouchableOpacity 
                style={styles.drawerItem} 
                onPress={() => {
                  closeDrawer();
                  Alert.alert('Help & Support', 'Support details...');
                }}
              >
                <HelpCircle size={20} color="#64748b" />
                <Text style={styles.drawerItemText}>Help & Support</Text>
              </TouchableOpacity>
            </ScrollView>

            {user && (
              <View style={styles.drawerFooter}>
                <TouchableOpacity style={styles.drawerLogoutRow} onPress={() => { closeDrawer(); handleLogout(); }}>
                  <LogOut size={20} color="#ef4444" />
                  <Text style={styles.drawerLogoutText}>Log Out</Text>
                </TouchableOpacity>
              </View>
            )}
          </Animated.View>
        </View>
      </Modal>
    );
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Log out prompt...', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout }
    ]);
  };

  const renderNotificationsModal = () => {
    return (
      <Modal animationType="slide" transparent={true} visible={isNotificationsOpen} onRequestClose={() => setIsNotificationsOpen(false)}>
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={() => setIsNotificationsOpen(false)} />
          <View style={styles.modalContent}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Notifications</Text>
              <TouchableOpacity onPress={() => setIsNotificationsOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ padding: 20 }} />
          </View>
        </View>
      </Modal>
    );
  };

  const handleSearch = () => {
    Alert.alert('Search Guidance', `Searching for: ${searchQuery}`);
  };

  const handleQuickLink = (name: string) => {
    Alert.alert('Guidance Services', `Opening ${name} details page...`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* Scroll View wrapping all elements */}
      <ScrollView 
        style={[styles.container, { paddingTop: insets.top }]}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerBtn} onPress={openDrawer}>
            <Menu size={24} color="#1c1c1e" />
          </TouchableOpacity>
          
          <View style={styles.logoContainerRow}>
            <Text style={styles.logoTextBlack}>Admission</Text>
            <Text style={styles.logoTextRed}>X</Text>
          </View>
          
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerBtn} onPress={() => setIsNotificationsOpen(true)}>
              <View>
                <Bell size={24} color="#1c1c1e" />
                {unreadCount > 0 && (
                  <View style={styles.badgeContainer}>
                    <Text style={styles.badgeText}>{unreadCount}</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.profileBtn}
              onPress={() => router.push(user ? '/(tabs)/profile' : '/(auth)/login')}
            >
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&q=80' }} 
                style={styles.profileAvatar} 
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>Counselling</Text>

        {/* Guidance Hero Banner */}
        <View style={styles.heroSection}>
          <View style={styles.heroBanner}>
            <View style={styles.heroLeft}>
              <Text style={styles.heroTitle}>Your Admission Journey,</Text>
              <Text style={styles.heroTitle}>Our <Text style={{ color: '#D30000' }}>Expert Guidance</Text></Text>
              <Text style={styles.heroSubtitle}>
                Get personalized counselling and expert support at every step.
              </Text>
            </View>
            
            <View style={styles.heroRight}>
              {/* Floating counsellor illustration */}
              <Image 
                source={{ uri: 'https://img.freepik.com/free-vector/flat-support-operator-woman-with-headphones-helping-customers_23-2148204646.jpg' }} 
                style={styles.counsellorImage} 
                resizeMode="contain"
              />
            </View>

            {/* Floating Badges */}
            <View style={styles.speechBubbleBadge}>
              <MessageSquare size={10} color="#0066FF" fill="#0066FF" />
            </View>
            <View style={styles.gradCapBadge}>
              <GraduationCap size={12} color="#EF4444" />
            </View>
            <View style={styles.chartBadge}>
              <BarChart2 size={10} color="#0066FF" />
            </View>
          </View>

          {/* Overlaid Search & Booking Button Bar */}
          <View style={styles.searchBox}>
            <Search size={20} color="#8E8E93" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search counselling services, guidance..."
              placeholderTextColor="#8E8E93"
              value={searchQuery}
              onChangeText={setSearchQuery}
              returnKeyType="search"
            />
            <TouchableOpacity 
              style={styles.bookSessionBtn}
              onPress={() => {
                setBookingType('General Career Counseling');
                setIsBookingOpen(true);
              }}
            >
              <Calendar size={16} color="#FFFFFF" style={{ marginRight: 4 }} />
              <Text style={styles.bookSessionBtnText}>Book a Session</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Get Help With */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Get Help With</Text>
          <TouchableOpacity onPress={() => setIsServicesOpen(true)}>
            <View style={styles.viewAllRow}>
              <Text style={styles.viewAllText}>View All</Text>
              <ChevronRight size={14} color="#D30000" />
            </View>
          </TouchableOpacity>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.categoriesScroll}
        >
          {quickHelpCategories.filter(cat => 
            cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            cat.subtext.toLowerCase().includes(searchQuery.toLowerCase())
          ).map((item) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity 
                key={item.id} 
                style={styles.categoryCard}
                onPress={() => {
                  setBookingType(item.name);
                  setIsBookingOpen(true);
                }}
              >
                <View style={[styles.categoryIconCircle, { backgroundColor: item.bg }]}>
                  <Icon size={22} color={item.color} />
                </View>
                <Text style={styles.categoryLabel}>{item.name}</Text>
                <Text style={styles.categorySubtext}>{item.subtext}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Personalized Guidance Banner */}
        <View style={styles.personalizedGuidanceCard}>
          <View style={styles.guidanceLeft}>
            <Text style={styles.guidanceCardTitle}>Personalized Guidance</Text>
            <Text style={styles.guidanceCardSubtext}>
              Tell us about your goals and preferences, and our experts will guide you with the best options.
            </Text>
            <TouchableOpacity 
              style={styles.getStartedBtn}
              onPress={() => router.push('/assessment')}
            >
              <Text style={styles.getStartedBtnText}>Get Started</Text>
              <ArrowRight size={14} color="#FFFFFF" style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          </View>
          <View style={styles.guidanceRight}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&q=80' }} 
              style={styles.guidanceGraphicImg} 
            />
          </View>
        </View>

        {/* Top Counselling Services */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Counselling Services</Text>
          <TouchableOpacity onPress={() => setIsServicesOpen(true)}>
            <View style={styles.viewAllRow}>
              <Text style={styles.viewAllText}>View All</Text>
              <ChevronRight size={14} color="#D30000" />
            </View>
          </TouchableOpacity>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.scrollContainer}
        >
          {topServices.filter(service => 
            service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            service.subtext.toLowerCase().includes(searchQuery.toLowerCase())
          ).map((service) => {
            const Icon = service.icon;
            return (
              <View key={service.id} style={styles.serviceCard}>
                <View style={[styles.serviceIconCircle, { backgroundColor: service.bg }]}>
                  <Icon size={24} color={service.color} />
                </View>
                <Text style={styles.serviceTitle}>{service.name}</Text>
                <Text style={styles.serviceSubtext}>{service.subtext}</Text>
                <TouchableOpacity 
                  style={[styles.bookNowBtn, { backgroundColor: service.bg }]}
                  onPress={() => {
                    setBookingType(service.name);
                    setIsBookingOpen(true);
                  }}
                >
                  <Text style={[styles.bookNowBtnText, { color: service.color }]}>Book Now →</Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </ScrollView>
      </ScrollView>

      {renderDrawer()}
      {renderNotificationsModal()}

      {/* Counselling Booking Modal (Issue 14) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isBookingOpen}
        onRequestClose={() => setIsBookingOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setIsBookingOpen(false)} 
          />
          <View style={styles.modalContent}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Book Counseling Session</Text>
              <TouchableOpacity onPress={() => setIsBookingOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <View style={{ padding: 24, gap: 16 }}>
              <Text style={{ fontSize: 13, color: '#64748b' }}>Service Selected:</Text>
              <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#D30000', marginTop: -8 }}>{bookingType}</Text>

              {/* Date Selection */}
              <Text style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Select Date:</Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {['Tomorrow', 'In 2 Days', 'Next Monday'].map(d => (
                  <TouchableOpacity 
                    key={d} 
                    style={[{ flex: 1, paddingVertical: 10, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0', alignItems: 'center' }, bookingDate === d && { borderColor: '#D30000', backgroundColor: '#FFF2F2' }]}
                    onPress={() => setBookingDate(d)}
                  >
                    <Text style={{ fontSize: 12, color: bookingDate === d ? '#D30000' : '#475569', fontWeight: bookingDate === d ? 'bold' : 'normal' }}>{d}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Time Selection */}
              <Text style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Select Time Slot:</Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {['10:00 AM', '02:00 PM', '04:00 PM'].map(t => (
                  <TouchableOpacity 
                    key={t} 
                    style={[{ flex: 1, paddingVertical: 10, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0', alignItems: 'center' }, bookingTime === t && { borderColor: '#D30000', backgroundColor: '#FFF2F2' }]}
                    onPress={() => setBookingTime(t)}
                  >
                    <Text style={{ fontSize: 12, color: bookingTime === t ? '#D30000' : '#475569', fontWeight: bookingTime === t ? 'bold' : 'normal' }}>{t}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Action Button */}
              <TouchableOpacity 
                style={{ backgroundColor: '#D30000', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 12 }}
                onPress={() => {
                  setIsBookingOpen(false);
                  Alert.alert('Booking Confirmed', `Your 1:1 session for "${bookingType}" has been successfully scheduled for ${bookingDate} at ${bookingTime}! An invitations link has been sent to your email.`);
                }}
              >
                <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 14 }}>Confirm Slot Booking</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Guidance Services List Modal (Issue 15) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isServicesOpen}
        onRequestClose={() => setIsServicesOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setIsServicesOpen(false)} 
          />
          <View style={[styles.modalContent, { height: '80%' }]}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>All Counseling Services</Text>
              <TouchableOpacity onPress={() => setIsServicesOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ padding: 20 }}>
              {[
                ...topServices,
                {
                  id: 'serv-5',
                  name: 'Study Abroad Support',
                  subtext: 'Get admissions guidance for universities in the USA, UK, Canada & Europe.',
                  icon: Globe,
                  color: '#9933FF',
                  bg: '#FAF2FF'
                },
                {
                  id: 'serv-6',
                  name: 'Scholarships Guidance',
                  subtext: 'Find and apply for premium international & national government financial aid.',
                  icon: Award,
                  color: '#FF9500',
                  bg: '#FFF9F0'
                }
              ].map(service => {
                const Icon = service.icon;
                return (
                  <View key={service.id} style={{ flexDirection: 'row', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#f1f5f9', backgroundColor: '#ffffff', marginBottom: 12, alignItems: 'center' }}>
                    <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: service.bg, justifyContent: 'center', alignItems: 'center', marginRight: 12 }}>
                      <Icon size={20} color={service.color} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#0f172a', marginBottom: 2 }}>{service.name}</Text>
                      <Text style={{ fontSize: 12, color: '#64748b', lineHeight: 16, marginBottom: 8 }}>{service.subtext}</Text>
                      <TouchableOpacity 
                        style={{ alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, backgroundColor: service.bg }}
                        onPress={() => {
                          setIsServicesOpen(false);
                          setBookingType(service.name);
                          setIsBookingOpen(true);
                        }}
                      >
                        <Text style={{ fontSize: 11, fontWeight: 'bold', color: service.color }}>Request Consultation</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 10,
  },
  headerBtn: {
    padding: 6,
  },
  logoContainerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: -2, // Visually align text with padded menu/bell buttons
    marginLeft: 36, // Increased left margin to push logo into screen center
  },
  logoTextBlack: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1c1c1e',
    letterSpacing: -0.5,
  },
  logoTextRed: {
    fontSize: 30,
    fontWeight: '900',
    color: '#D30000',
    letterSpacing: -0.5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  profileBtn: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  profileAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.5,
    borderColor: '#f1f5f9',
  },
  badgeContainer: {
    position: 'absolute',
    right: -4,
    top: -4,
    backgroundColor: '#D30000',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1c1c1e',
    letterSpacing: -0.5,
    marginBottom: 16,
  },
  heroSection: {
    marginBottom: 28,
    position: 'relative',
  },
  heroBanner: {
    backgroundColor: '#ffffff', // Clean white background matching the mockup
    borderRadius: 24,
    padding: 24,
    height: 180,
    flexDirection: 'row',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 2,
  },
  heroLeft: {
    flex: 1.4,
    justifyContent: 'center',
  },
  heroTitle: {
    color: '#1c1c1e',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 26,
  },
  heroSubtitle: {
    color: '#8E8E93',
    fontSize: 12,
    marginTop: 8,
    lineHeight: 16,
    fontWeight: '500',
  },
  heroRight: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    position: 'relative',
  },
  counsellorImage: {
    width: 140,
    height: '110%',
    bottom: -15,
    position: 'absolute',
    right: -10,
  },
  speechBubbleBadge: {
    position: 'absolute',
    top: 36,
    left: 200,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E0F2FE',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  gradCapBadge: {
    position: 'absolute',
    top: 40,
    right: 15,
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  chartBadge: {
    position: 'absolute',
    bottom: 75,
    right: 15,
    width: 24,
    height: 24,
    borderRadius: 8,
    backgroundColor: '#E0F2FE',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    height: 48,
    paddingLeft: 14,
    paddingRight: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 3,
    marginTop: -24,
    marginHorizontal: 0, // Aligns perfectly with the left & right borders of the heroBanner card!
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  searchInput: {
    flex: 1,
    flexShrink: 1, // Allow input to shrink on smaller screens
    height: 36, // Match the height of the button for consistent centering
    color: '#1c1c1e',
    fontSize: 12,
    fontWeight: '500',
    paddingHorizontal: 6, // Spacing between search icon and text
    paddingVertical: 0, // Reset padding for vertical centering of input text
    textAlignVertical: 'center', // Center text vertically on Android
  },
  bookSessionBtn: {
    backgroundColor: '#D30000',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 36, // Smaller button height
    paddingHorizontal: 10, // Compact horizontal padding
    borderRadius: 10, // Tighter border radius
    flexShrink: 0, // Prevent the button from shrinking or wrapping text
  },
  bookSessionBtnText: {
    color: '#FFFFFF',
    fontSize: 10.5, // Smaller font size
    fontWeight: 'bold',
    lineHeight: 14, // Explicit line height to prevent vertical font shifting
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  viewAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewAllText: {
    fontSize: 12,
    color: '#D30000',
    fontWeight: '700',
  },
  categoriesScroll: {
    gap: 10,
    paddingRight: 20,
    paddingBottom: 8,
    marginBottom: 16,
  },
  categoryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    padding: 12,
    width: 105,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  categoryIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1c1c1e',
    textAlign: 'center',
  },
  categorySubtext: {
    fontSize: 9,
    color: '#8E8E93',
    fontWeight: '500',
    marginTop: 4,
    textAlign: 'center',
    lineHeight: 12,
  },
  personalizedGuidanceCard: {
    backgroundColor: '#FFF5F5',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    marginBottom: 28,
    flexDirection: 'row',
    alignItems: 'center',
  },
  guidanceLeft: {
    flex: 1.5,
    justifyContent: 'center',
  },
  guidanceCardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  guidanceCardSubtext: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 6,
    lineHeight: 14,
  },
  getStartedBtn: {
    backgroundColor: '#D30000',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginTop: 14,
  },
  getStartedBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  guidanceRight: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  guidanceGraphicImg: {
    width: 90,
    height: 90,
    borderRadius: 14,
  },
  scrollContainer: {
    gap: 14,
    paddingRight: 20,
    paddingBottom: 8,
    marginBottom: 16,
  },
  serviceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    padding: 16,
    width: 140,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  serviceIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  serviceTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1c1c1e',
    textAlign: 'center',
  },
  serviceSubtext: {
    fontSize: 10,
    color: '#8E8E93',
    fontWeight: '500',
    marginTop: 4,
    marginBottom: 12,
    textAlign: 'center',
    lineHeight: 13,
  },
  bookNowBtn: {
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  bookNowBtnText: {
    fontSize: 10,
    fontWeight: '800',
  },
  drawerOverlay: {
    flex: 1,
    flexDirection: 'row',
  },
  drawerBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
  },
  drawerContent: {
    height: '100%',
    backgroundColor: '#ffffff',
    shadowColor: '#0f172a',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
    justifyContent: 'space-between',
  },
  drawerHeader: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  drawerUserSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 10,
  },
  drawerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fef2f2',
    borderWidth: 1.5,
    borderColor: '#fee2e2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  drawerAvatarText: {
    color: '#D30000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  drawerAvatarGuest: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  drawerUserInfo: {
    marginLeft: 12,
    flex: 1,
  },
  drawerUserName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 2,
  },
  drawerUserEmail: {
    fontSize: 11,
    color: '#64748b',
  },
  drawerLoginBtn: {
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  drawerLoginBtnText: {
    color: '#D30000',
    fontSize: 12,
    fontWeight: '700',
  },
  drawerCloseBtn: {
    padding: 4,
  },
  drawerItemsContainer: {
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 4,
    gap: 12,
  },
  drawerItemText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  activeDrawerItemText: {
    color: '#D30000',
  },
  drawerDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 12,
    marginHorizontal: 12,
  },
  drawerFooter: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    marginBottom: 20,
  },
  drawerLogoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#fff5f5',
    gap: 12,
  },
  drawerLogoutText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ef4444',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    minHeight: '45%',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 20,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#e2e8f0',
    alignSelf: 'center',
    marginTop: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
});
