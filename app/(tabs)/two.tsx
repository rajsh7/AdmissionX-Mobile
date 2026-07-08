import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, TouchableOpacity, Keyboard, Alert, Image, Modal, Animated, Dimensions, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoritesContext';
import { 
  Menu, Bell, Search, SlidersHorizontal, Sliders, ChevronDown, GraduationCap, 
  BookOpen, Globe, Award, FileText, Heart, Star, MapPin, ChevronRight, TrendingUp,
  User, X, CheckCheck, LogOut, HelpCircle, BarChart2, Home, BarChart, Check
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import api from '../../services/api';

interface College {
  id: string;
  name: string;
  location: string;
  rating: string;
  reviewsCount: string;
  fees: string;
  placement: string;
  image: string;
  logo: string;
  city?: string;
  courses?: string[];
}

const studyAbroadColleges: College[] = [
  {
    id: 'sa-1',
    name: 'Harvard University',
    location: 'Cambridge, Massachusetts (USA)',
    rating: '4.9',
    reviewsCount: '8.4K',
    fees: '₹ 45L - 60L',
    placement: '99%',
    image: 'https://images.unsplash.com/photo-1579710039144-85d6bdffddc9?w=500&q=80',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Harvard_Wreath_Logo_1.svg/180px-Harvard_Wreath_Logo_1.svg.png',
  },
  {
    id: 'sa-2',
    name: 'University of Oxford',
    location: 'Oxford, England (UK)',
    rating: '4.9',
    reviewsCount: '7.1K',
    fees: '₹ 35L - 50L',
    placement: '98%',
    image: 'https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=500&q=80',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/University_of_Oxford_coat_of_arms.svg/180px-University_of_Oxford_coat_of_arms.svg.png',
  },
  {
    id: 'sa-3',
    name: 'Stanford University',
    location: 'Stanford, California (USA)',
    rating: '4.8',
    reviewsCount: '6.9K',
    fees: '₹ 40L - 55L',
    placement: '97%',
    image: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=500&q=80',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Seal_of_Stanford_University.svg/180px-Seal_of_Stanford_University.svg.png',
  }
];

const collegesData: College[] = [
  {
    id: '1',
    name: 'IIT Delhi',
    location: 'New Delhi, India',
    rating: '4.8',
    reviewsCount: '1.6K',
    fees: '₹ 2.2L',
    placement: '95%',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&q=80',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/fd/IIT_Delhi_Pin_Logo.svg/180px-IIT_Delhi_Pin_Logo.svg.png',
  },
  {
    id: '2',
    name: 'BITS Pilani',
    location: 'Pilani, Rajasthan',
    rating: '4.7',
    reviewsCount: '1.6K',
    fees: '₹ 4.5L',
    placement: '92%',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=500&q=80',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/BITS_Pilani-Logo.svg/180px-BITS_Pilani-Logo.svg.png',
  },
  {
    id: '3',
    name: 'VIT Vellore',
    location: 'Vellore, Tamil Nadu',
    rating: '4.6',
    reviewsCount: '2.1K',
    fees: '₹ 3.2L',
    placement: '90%',
    image: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=500&q=80',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/BITS_Pilani-Logo.svg/180px-BITS_Pilani-Logo.svg.png',
  },
  {
    id: '4',
    name: 'Amity University',
    location: 'Noida, Uttar Pradesh',
    rating: '4.5',
    reviewsCount: '3.4K',
    fees: '₹ 2.8L',
    placement: '88%',
    image: 'https://images.unsplash.com/photo-1605902811132-2d473517f9ab?w=500&q=80',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Amity_University_logo.png/180px-Amity_University_logo.png',
  }
];

export default function ExploreScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { q, studyAbroad } = useLocalSearchParams<{ q?: string; studyAbroad?: string }>();
  
  const { favorites, toggleFavorite } = useFavorites();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-Dimensions.get('window').width)).current;

  // Filter selection states
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [selectedFees, setSelectedFees] = useState<string | null>(null);
  const [selectedRanking, setSelectedRanking] = useState<string | null>(null);
  const [activeFilterModal, setActiveFilterModal] = useState<'location' | 'course' | 'fees' | 'ranking' | null>(null);
  const [logoErrors, setLogoErrors] = useState<Record<string, boolean>>({});

  const [collegesList, setCollegesList] = useState<College[]>(collegesData);

  useEffect(() => {
    if (q) {
      setSearchQuery(q);
    }
  }, [q]);

  useEffect(() => {
    if (studyAbroad === 'true') {
      setCollegesList(studyAbroadColleges);
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      const fetchColleges = async () => {
        try {
          const res = await api.get('/colleges', {
            params: { 
              search: searchQuery,
              limit: 1000
            }
          });
          if (res.data && Array.isArray(res.data) && res.data.length > 0) {
            setCollegesList(res.data);
          }
        } catch (err) {
          console.warn('Failed to fetch from MongoDB API, utilizing local fallback:', err);
        }
      };
      fetchColleges();
    }, 300); // 300ms debounce delay

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, studyAbroad]);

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

  const quickCategories = [
    { id: 'qc-1', name: 'Universities', count: '2,000+', icon: GraduationCap, color: '#0066FF', bg: '#F0F7FF' },
    { id: 'qc-2', name: 'Courses', count: '10,000+', icon: BookOpen, color: '#00CC66', bg: '#F0FFF7' },
    { id: 'qc-3', name: 'Study Abroad', count: '50+ Countries', icon: Globe, color: '#9933FF', bg: '#FAF2FF' },
    { id: 'qc-4', name: 'Scholarships', count: '1,500+', icon: Award, color: '#FF9500', bg: '#FFF9F0' },
    { id: 'qc-5', name: 'Exams', count: '25+', icon: FileText, color: '#EF4444', bg: '#FFF2F2' },
  ];

  const filterPills = [
    { id: 'fp-1', name: 'Location', type: 'location' },
    { id: 'fp-2', name: 'Course', type: 'course' },
    { id: 'fp-3', name: 'Fees', type: 'fees' },
    { id: 'fp-4', name: 'Ranking', type: 'ranking' },
  ];

  const { course, location } = useLocalSearchParams<{ course?: string; location?: string }>();

  useEffect(() => {
    if (q) {
      setSearchQuery(q);
    }
  }, [q]);

  useEffect(() => {
    if (course) setSelectedCourse(course);
    if (location) setSelectedLocation(location);
  }, [course, location]);

  const displayedColleges = collegesList.filter(college => {
    // If studyAbroad category is selected, only show international ones
    if (studyAbroad === 'true') {
      const isInternational = ['Harvard University', 'Oxford University', 'Stanford University'].includes(college.name);
      if (!isInternational) return false;
    } else {
      // Don't show international universities in normal domestic recommended colleges
      const isInternational = ['Harvard University', 'Oxford University', 'Stanford University'].includes(college.name);
      if (isInternational) return false;
    }

    // 1. Location filter
    if (selectedLocation && selectedLocation !== 'All Cities') {
      const collegeCity = college.city || '';
      const collegeLoc = college.location || '';
      if (!collegeCity.toLowerCase().includes(selectedLocation.toLowerCase()) && 
          !collegeLoc.toLowerCase().includes(selectedLocation.toLowerCase())) {
        return false;
      }
    }
    
    // 2. Course filter
    if (selectedCourse && selectedCourse !== 'All Courses') {
      const collegeCourses = college.courses || [];
      const match = collegeCourses.some(c => c.toLowerCase().includes(selectedCourse.toLowerCase()));
      if (!match) return false;
    }
    
    // 3. Fees filter
    if (selectedFees && selectedFees !== 'All Fees') {
      const feeClean = college.fees.replace(/[^\d.]/g, '');
      const feeNum = parseFloat(feeClean) || 0;
      if (selectedFees === 'Under ₹2.0L' && feeNum >= 2.0) return false;
      if (selectedFees === '₹2.0L - ₹4.0L' && (feeNum < 2.0 || feeNum > 4.0)) return false;
      if (selectedFees === 'Over ₹4.0L' && feeNum <= 4.0) return false;
    }
    
    // 4. Ranking filter
    if (selectedRanking && selectedRanking !== 'All Rankings') {
      const ratingNum = parseFloat(college.rating) || 0;
      if (selectedRanking === 'Top 10 NIRF' && ratingNum < 4.8) return false;
      if (selectedRanking === 'Top 50 NIRF' && ratingNum < 4.5) return false;
      if (selectedRanking === 'Top 100 NIRF' && ratingNum < 4.0) return false;
    }
    
    return true;
  });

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

              <TouchableOpacity style={styles.drawerItem} onPress={() => { closeDrawer(); }}>
                <GraduationCap size={20} color="#D30000" />
                <Text style={[styles.drawerItemText, styles.activeDrawerItemText]}>Explore</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.drawerItem} onPress={() => handleDrawerNavigate('/assessment')}>
                <Compass size={20} color="#64748b" />
                <Text style={styles.drawerItemText}>Career Assessment</Text>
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

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const toggleNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const renderNotificationsModal = () => {
    return (
      <Modal animationType="slide" transparent={true} visible={isNotificationsOpen} onRequestClose={() => setIsNotificationsOpen(false)}>
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={() => setIsNotificationsOpen(false)} />
          <View style={styles.modalContent}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Bell size={20} color="#D30000" style={{ marginRight: 6 }} />
                <Text style={styles.modalTitle}>Notifications</Text>
                {unreadCount > 0 && (
                  <View style={{ backgroundColor: '#fee2e2', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, marginLeft: 8 }}>
                    <Text style={{ fontSize: 10, color: '#D30000', fontWeight: 'bold' }}>{unreadCount} new</Text>
                  </View>
                )}
              </View>
              <TouchableOpacity onPress={() => setIsNotificationsOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>

            {notifications.length > 0 && (
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' }}>
                <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }} onPress={handleMarkAllRead}>
                  <CheckCheck size={14} color="#64748b" style={{ marginRight: 4 }} />
                  <Text style={{ fontSize: 12, color: '#64748b', fontWeight: '600' }}>Mark all read</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleClearAll}>
                  <Text style={{ fontSize: 12, color: '#ef4444', fontWeight: '600' }}>Clear all</Text>
                </TouchableOpacity>
              </View>
            )}

            <ScrollView 
              style={{ paddingHorizontal: 20, paddingTop: 12 }} 
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 30 }}
            >
              {notifications.length > 0 ? (
                notifications.map((item) => (
                  <TouchableOpacity 
                    key={item.id} 
                    style={[
                      { flexDirection: 'row', paddingVertical: 14, paddingHorizontal: 12, borderRadius: 16, borderWidth: 1, borderColor: '#f1f5f9', backgroundColor: '#ffffff', marginBottom: 10 },
                      !item.read && { backgroundColor: '#fef2f2', borderColor: '#fecaca' }
                    ]}
                    onPress={() => toggleNotificationRead(item.id)}
                    activeOpacity={0.7}
                  >
                    <View style={{ justifyContent: 'flex-start', paddingTop: 4, marginRight: 10 }}>
                      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: item.read ? '#cbd5e1' : '#D30000' }} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[{ fontSize: 13, color: '#334155', lineHeight: 16, marginBottom: 4 }, !item.read && { fontWeight: 'bold', color: '#0f172a' }]}>
                        {item.title}
                      </Text>
                      <Text style={{ fontSize: 12, color: '#64748b', lineHeight: 16, marginBottom: 6 }}>{item.description}</Text>
                      <Text style={{ fontSize: 10, color: '#94a3b8', fontWeight: '500' }}>{item.time}</Text>
                    </View>
                  </TouchableOpacity>
                ))
              ) : (
                <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 60, paddingHorizontal: 30 }}>
                  <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: '#f8fafc', justifyContent: 'center', alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: '#f1f5f9' }}>
                    <Bell size={32} color="#94a3b8" />
                  </View>
                  <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#334155', marginBottom: 8 }}>You're all caught up!</Text>
                  <Text style={{ fontSize: 12, color: '#94a3b8', textAlign: 'center', lineHeight: 18 }}>
                    When you receive updates about applications or exams, they will appear here.
                  </Text>
                </View>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    );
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
        <Text style={styles.title}>Explore Colleges</Text>
        <Text style={styles.subtitle}>Discover the best colleges and courses for your future</Text>
        
        {/* Search Bar Row */}
        <View style={styles.searchBarRow}>
          <View style={styles.searchContainer}>
            <Search size={18} color="#8E8E93" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search colleges, courses, exams..."
              placeholderTextColor="#8E8E93"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterBtn} onPress={() => Alert.alert('Filters', 'Advanced Filters')}>
            <SlidersHorizontal size={18} color="#64748b" />
          </TouchableOpacity>
        </View>

        {/* Quick Categories */}
        <Text style={styles.sectionTitle}>Quick Categories</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.categoriesScroll}
        >
          {quickCategories.map((item) => {
            const Icon = item.icon;
            const isStudyAbroadSelected = item.id === 'qc-3' && studyAbroad === 'true';
            return (
              <TouchableOpacity 
                key={item.id} 
                style={[
                  styles.categoryCard,
                  isStudyAbroadSelected && { borderColor: '#D30000', borderWidth: 1, backgroundColor: '#FFF2F2' }
                ]}
                onPress={() => {
                  if (item.id === 'qc-3') {
                    router.setParams({ studyAbroad: studyAbroad === 'true' ? 'false' : 'true' });
                  } else {
                    router.setParams({ studyAbroad: 'false' });
                  }
                }}
              >
                <View style={[styles.categoryIconCircle, { backgroundColor: item.bg }]}>
                  <Icon size={22} color={item.color} />
                </View>
                <Text style={styles.categoryLabel}>{item.name}</Text>
                <Text style={styles.categoryCount}>{item.count}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Filters Scroll */}
        <Text style={styles.sectionTitle}>Filters</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.filtersScroll}
        >
          {[
            { id: 'fp-1', name: selectedLocation || 'Location', type: 'location' },
            { id: 'fp-2', name: selectedCourse || 'Course', type: 'course' },
            { id: 'fp-3', name: selectedFees || 'Fees', type: 'fees' },
            { id: 'fp-4', name: selectedRanking || 'Ranking', type: 'ranking' }
          ].map((pill) => {
            const isPillActive = 
              (pill.type === 'location' && selectedLocation) ||
              (pill.type === 'course' && selectedCourse) ||
              (pill.type === 'fees' && selectedFees) ||
              (pill.type === 'ranking' && selectedRanking);
            return (
              <TouchableOpacity 
                key={pill.id} 
                style={[
                  styles.filterPill,
                  isPillActive && { borderColor: '#D30000', backgroundColor: '#FFF2F2' }
                ]}
                onPress={() => setActiveFilterModal(pill.type as any)}
              >
                {pill.type === 'location' && <MapPin size={12} color={isPillActive ? '#D30000' : '#8E8E93'} style={{ marginRight: 4 }} />}
                {pill.type === 'course' && <BookOpen size={12} color={isPillActive ? '#D30000' : '#8E8E93'} style={{ marginRight: 4 }} />}
                {pill.type === 'fees' && <Text style={[styles.rupeePillText, isPillActive && { color: '#D30000' }]}>₹</Text>}
                {pill.type === 'ranking' && <BarChart2 size={12} color={isPillActive ? '#D30000' : '#8E8E93'} style={{ marginRight: 4 }} />}
                
                <Text style={[styles.filterPillText, isPillActive && { color: '#D30000', fontWeight: 'bold' }]}>{pill.name}</Text>
                <ChevronDown size={12} color={isPillActive ? '#D30000' : '#8E8E93'} style={{ marginLeft: 4 }} />
              </TouchableOpacity>
            );
          })}
          <TouchableOpacity 
            style={styles.moreFiltersPill} 
            onPress={() => {
              setSelectedLocation(null);
              setSelectedCourse(null);
              setSelectedFees(null);
              setSelectedRanking(null);
              router.setParams({ studyAbroad: 'false' });
            }}
          >
            <X size={12} color="#1c1c1e" style={{ marginRight: 4 }} />
            <Text style={styles.filterPillText}>Reset Filters</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Recommended Colleges Grid */}
        <Text style={styles.sectionTitle}>
          {studyAbroad === 'true' ? 'Study Abroad Programs' : 'Recommended Colleges'} ({displayedColleges.length})
        </Text>
        <View style={styles.collegeGrid}>
          {displayedColleges.map((college) => {
            const isLiked = !!favorites[college.id];
            return (
              <View key={college.id} style={styles.collegeCardContainer}>
                <TouchableOpacity 
                  style={styles.collegeCard}
                  activeOpacity={0.9}
                  onPress={() => router.push({ pathname: '/details', params: { id: college.id } })}
                >
                  <View style={styles.collegeImageContainer}>
                    <Image source={{ uri: college.image }} style={styles.collegeImage} />
                    <TouchableOpacity style={styles.favoriteBtn} onPress={() => toggleFavorite(college.id)}>
                      <Heart 
                        size={16} 
                        color={isLiked ? '#D30000' : '#ffffff'} 
                        fill={isLiked ? '#D30000' : 'transparent'} 
                      />
                    </TouchableOpacity>
                  </View>

                  {/* Overlapping College Logo */}
                  <View style={styles.crestLogoContainer}>
                    {(!college.logo || logoErrors[college.id]) ? (
                      <View style={styles.crestLogoFallback}>
                        <Text style={styles.crestLogoFallbackText}>
                          {college.name
                            .split(' ')
                            .map((w: string) => w[0])
                            .join('')
                            .substring(0, 3)
                            .toUpperCase()}
                        </Text>
                      </View>
                    ) : (
                      <Image 
                        source={{ uri: college.logo }} 
                        style={styles.crestLogo} 
                        resizeMode="contain"
                        onError={() => {
                          setLogoErrors(prev => ({ ...prev, [college.id]: true }));
                        }}
                      />
                    )}
                  </View>

                  <View style={styles.collegeContent}>
                    <Text style={styles.collegeName} numberOfLines={1}>{college.name}</Text>
                    
                    <View style={styles.locationRow}>
                      <MapPin size={10} color="#8E8E93" style={{ marginRight: 2 }} />
                      <Text style={styles.locationText} numberOfLines={1}>{college.location}</Text>
                    </View>

                    {/* Single Row Rating and Fees as in Figma Mockup */}
                    <View style={styles.ratingFeesRow}>
                      <View style={styles.ratingLeft}>
                        <Star size={11} color="#FF9500" fill="#FF9500" style={{ marginRight: 2 }} />
                        <Text style={styles.ratingText}>{college.rating}</Text>
                        <Text style={styles.ratingCountText}> ({college.reviewsCount})</Text>
                      </View>
                      <Text style={styles.feesText}>{college.fees}<Text style={styles.feesLabel}> Avg. Fees</Text></Text>
                    </View>

                    <View style={styles.placementBadge}>
                      <TrendingUp size={12} color="#00CC66" style={{ marginRight: 4 }} />
                      <Text style={styles.placementText}>{college.placement} Placement</Text>
                    </View>

                    <TouchableOpacity 
                      style={styles.viewDetailsBtn}
                      onPress={() => router.push({ pathname: '/details', params: { id: college.id } })}
                    >
                      <Text style={styles.viewDetailsText}>View Details</Text>
                      <ChevronRight size={12} color="#D30000" />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {renderDrawer()}
      {renderNotificationsModal()}

      {/* Filter Options Bottom Sheet Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={activeFilterModal !== null}
        onRequestClose={() => setActiveFilterModal(null)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setActiveFilterModal(null)} 
          />
          <View style={styles.modalContent}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Select {activeFilterModal ? activeFilterModal.charAt(0).toUpperCase() + activeFilterModal.slice(1) : ''}
              </Text>
              <TouchableOpacity onPress={() => setActiveFilterModal(null)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ padding: 16 }}>
              {activeFilterModal === 'location' && 
                ['All Cities', 'Delhi NCR', 'Bangalore', 'Mumbai', 'Pune', 'Chennai', 'Hyderabad', 'Kolkata'].map((item) => (
                  <TouchableOpacity 
                    key={item} 
                    style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#f1f5f9', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                    onPress={() => {
                      setSelectedLocation(item === 'All Cities' ? null : item);
                      setActiveFilterModal(null);
                    }}
                  >
                    <Text style={{ fontSize: 14, color: (selectedLocation === item || (item === 'All Cities' && !selectedLocation)) ? '#D30000' : '#334155', fontWeight: (selectedLocation === item || (item === 'All Cities' && !selectedLocation)) ? 'bold' : 'normal' }}>{item}</Text>
                    {(selectedLocation === item || (item === 'All Cities' && !selectedLocation)) && <Check size={16} color="#D30000" />}
                  </TouchableOpacity>
                ))
              }
              {activeFilterModal === 'course' && 
                ['All Courses', 'B.Tech CSE', 'MBA', 'BBA', 'BCA', 'LLB'].map((item) => (
                  <TouchableOpacity 
                    key={item} 
                    style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#f1f5f9', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                    onPress={() => {
                      setSelectedCourse(item === 'All Courses' ? null : item);
                      setActiveFilterModal(null);
                    }}
                  >
                    <Text style={{ fontSize: 14, color: (selectedCourse === item || (item === 'All Courses' && !selectedCourse)) ? '#D30000' : '#334155', fontWeight: (selectedCourse === item || (item === 'All Courses' && !selectedCourse)) ? 'bold' : 'normal' }}>{item}</Text>
                    {(selectedCourse === item || (item === 'All Courses' && !selectedCourse)) && <Check size={16} color="#D30000" />}
                  </TouchableOpacity>
                ))
              }
              {activeFilterModal === 'fees' && 
                ['All Fees', 'Under ₹2.0L', '₹2.0L - ₹4.0L', 'Over ₹4.0L'].map((item) => (
                  <TouchableOpacity 
                    key={item} 
                    style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#f1f5f9', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                    onPress={() => {
                      setSelectedFees(item === 'All Fees' ? null : item);
                      setActiveFilterModal(null);
                    }}
                  >
                    <Text style={{ fontSize: 14, color: (selectedFees === item || (item === 'All Fees' && !selectedFees)) ? '#D30000' : '#334155', fontWeight: (selectedFees === item || (item === 'All Fees' && !selectedFees)) ? 'bold' : 'normal' }}>{item}</Text>
                    {(selectedFees === item || (item === 'All Fees' && !selectedFees)) && <Check size={16} color="#D30000" />}
                  </TouchableOpacity>
                ))
              }
              {activeFilterModal === 'ranking' && 
                ['All Rankings', 'Top 10 NIRF', 'Top 50 NIRF', 'Top 100 NIRF'].map((item) => (
                  <TouchableOpacity 
                    key={item} 
                    style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#f1f5f9', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                    onPress={() => {
                      setSelectedRanking(item === 'All Rankings' ? null : item);
                      setActiveFilterModal(null);
                    }}
                  >
                    <Text style={{ fontSize: 14, color: (selectedRanking === item || (item === 'All Rankings' && !selectedRanking)) ? '#D30000' : '#334155', fontWeight: (selectedRanking === item || (item === 'All Rankings' && !selectedRanking)) ? 'bold' : 'normal' }}>{item}</Text>
                    {(selectedRanking === item || (item === 'All Rankings' && !selectedRanking)) && <Check size={16} color="#D30000" />}
                  </TouchableOpacity>
                ))
              }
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
    marginTop: 4,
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
  },
  subtitle: {
    fontSize: 13,
    color: '#8E8E93',
    fontWeight: '500',
    marginTop: 4,
    marginBottom: 16,
  },
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    paddingHorizontal: 12,
    height: 48,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: '#1c1c1e',
    fontSize: 13,
    fontWeight: '500',
  },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1c1c1e',
    marginBottom: 12,
    marginTop: 4,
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
  categoryCount: {
    fontSize: 10,
    color: '#8E8E93',
    fontWeight: '600',
    marginTop: 2,
  },
  filtersScroll: {
    gap: 8,
    paddingRight: 20,
    paddingBottom: 8,
    marginBottom: 16,
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    height: 36,
  },
  moreFiltersPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    height: 36,
  },
  filterPillText: {
    color: '#1c1c1e',
    fontSize: 12,
    fontWeight: '700',
  },
  rupeePillText: {
    fontSize: 13,
    color: '#8E8E93',
    fontWeight: 'bold',
    marginRight: 4,
  },
  collegeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  collegeCardContainer: {
    width: '48.5%',
    marginBottom: 14,
  },
  collegeCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
    overflow: 'hidden',
    position: 'relative',
    paddingBottom: 18,
  },
  collegeImageContainer: {
    width: '100%',
    height: 115,
    position: 'relative',
  },
  collegeImage: {
    width: '100%',
    height: '100%',
  },
  favoriteBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  crestLogoContainer: {
    position: 'absolute',
    top: 95,
    left: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    overflow: 'hidden',
  },
  crestLogo: {
    width: '100%',
    height: '100%',
  },
  crestLogoFallback: {
    width: '100%',
    height: '100%',
    backgroundColor: '#D30000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  crestLogoFallbackText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  collegeContent: {
    paddingHorizontal: 14,
    paddingTop: 34, // Increased padding to prevent overlap with crest logo
  },
  collegeName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  locationText: {
    fontSize: 10,
    color: '#8E8E93',
    fontWeight: '500',
    flex: 1,
  },
  ratingFeesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  ratingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1c1c1e',
  },
  ratingCountText: {
    fontSize: 9,
    color: '#8E8E93',
  },
  feesText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  feesLabel: {
    fontSize: 9,
    color: '#8E8E93',
    fontWeight: '500',
  },
  placementBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBFDF3',
    alignSelf: 'flex-start',
    paddingVertical: 3,
    paddingHorizontal: 6,
    borderRadius: 6,
    marginTop: 12,
  },
  placementText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#00CC66',
  },
  viewDetailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF2F2',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    paddingVertical: 6,
    marginTop: 14,
    gap: 2,
  },
  viewDetailsText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#D30000',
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
