import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, ActivityIndicator, Alert, TextInput, Image, Modal, Animated, Dimensions } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoritesContext';
import api from '../../services/api';
import { useRouter } from 'expo-router';
import { 
  Menu, Bell, Search, Mic, SlidersHorizontal, GraduationCap, BookOpen, Globe, Bot, 
  ChevronRight, Heart, Star, MapPin, Sparkles, Clock, Calendar, CheckCircle2, 
  User, X, CheckCheck, LogOut, HelpCircle, BarChart2, Home, FileText, ClipboardList, 
  Award, TrendingUp, Send, Check
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface AppStats {
  total: number;
  submitted: number;
  under_review: number;
  verified: number;
  enrolled: number;
  rejected: number;
  pending_pay: number;
}

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const { favorites, toggleFavorite } = useFavorites();
  const [stats, setStats] = useState<AppStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  // Interactive Modals States
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [chatbotInput, setChatbotInput] = useState('');
  const [chatbotMessages, setChatbotMessages] = useState<Array<{ id: string; sender: 'user' | 'bot'; text: string }>>([
    { id: '1', sender: 'bot', text: 'Hi! I am the AdmissionX AI Assistant. Ask me anything about Delhi NCR private colleges, course fees, placements, or admission criteria!' }
  ]);
  const [selectedExam, setSelectedExam] = useState<any>(null);
  const [isReviewsOpen, setIsReviewsOpen] = useState(false);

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

  // Mock Data matching Figma design
  const recommendedColleges = [
    {
      id: 'rec-1',
      name: 'IIT Delhi',
      location: 'New Delhi, Delhi',
      rating: '4.8',
      reviewsCount: '1.2K',
      placement: '98%',
      fees: '₹ 2.4L - 8L',
      ranking: '#2 NIRF Ranking 2024',
      image: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=500&q=80'
    },
    {
      id: 'rec-2',
      name: 'BITS Pilani',
      location: 'Pilani, Rajasthan',
      rating: '4.7',
      reviewsCount: '987',
      placement: '95%',
      fees: '₹ 3.4L - 9.5L',
      ranking: '#4 NIRF Ranking 2024',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=500&q=80'
    }
  ];

  const upcomingExams = [
    { id: 'exam-1', name: 'JEE Main', year: '2024', daysLeft: 25, color: '#0066FF', bg: '#EBF3FF' },
    { id: 'exam-2', name: 'NEET', year: '2024', daysLeft: 40, color: '#00CC66', bg: '#EBFDF3' },
    { id: 'exam-3', name: 'CUET', year: '2024', daysLeft: 55, color: '#9933FF', bg: '#F6EBFF' },
  ];

  const studyAbroadDestinations = [
    {
      id: 'sa-1',
      country: 'Canada',
      flag: '🇨🇦',
      universitiesCount: '200+',
      image: 'https://images.unsplash.com/photo-1507565842045-5727e5f1800f?w=400&q=80'
    },
    {
      id: 'sa-2',
      country: 'United Kingdom',
      flag: '🇬🇧',
      universitiesCount: '150+',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=80'
    },
    {
      id: 'sa-3',
      country: 'Australia',
      flag: '🇦🇺',
      universitiesCount: '180+',
      image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400&q=80'
    }
  ];

  const studentReviews = [
    {
      id: 'rev-1',
      college: 'IIT Delhi',
      logo: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=100&q=80',
      rating: '4.8',
      quote: '“Amazing campus, top faculty and excellent placement opportunities. The exposure here is unmatched!”',
      authorType: 'Verified Student'
    },
    {
      id: 'rev-2',
      college: 'BITS Pilani',
      logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=100&q=80',
      rating: '4.7',
      quote: '“Great learning environment and awesome peer group. The curriculum is industry focused.”',
      authorType: 'Verified Student'
    },
    {
      id: 'rev-3',
      college: 'VIT Vellore',
      logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=100&q=80',
      rating: '4.6',
      quote: '“Beautiful campus, supportive faculty and lots of opportunities to grow and explore your interests.”',
      authorType: 'Verified Student'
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

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const toggleNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const fetchDashboardData = async () => {
    if (!user) {
      setLoading(false);
      setRefreshing(false);
      return;
    }
    try {
      const res = await api.get(`/student/${user.id}/applications`);
      if (res.data && res.data.stats) {
        setStats(res.data.stats);
      }
    } catch (err: any) {
      setStats({
        total: 4,
        submitted: 1,
        under_review: 2,
        verified: 1,
        enrolled: 0,
        rejected: 0,
        pending_pay: 0
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const handleSendChatbotMessage = (inputText?: string) => {
    const textToSend = inputText || chatbotInput;
    if (!textToSend.trim()) return;

    const userMsg = { id: String(Date.now()), sender: 'user' as const, text: textToSend };
    setChatbotMessages(prev => [...prev, userMsg]);
    if (!inputText) setChatbotInput('');

    // Simulate AI response based on keyword matching
    setTimeout(() => {
      let replyText = "That's an interesting question! AdmissionX connects you to premium Delhi NCR colleges. For specific details on courses or placements, you can explore the 'Explore' tab or schedule a session with a human counselor.";
      
      const query = textToSend.toLowerCase();
      if (query.includes('cse') || query.includes('computer science') || query.includes('b.tech')) {
        replyText = "For B.Tech CSE in Delhi NCR, top choices include Amity University (Noida), Sharda University (Greater Noida), and Galgotias University. Placement rates average 85% to 95% with average packages starting around ₹5.5 LPA.";
      } else if (query.includes('mba') || query.includes('management') || query.includes('business')) {
        replyText = "Top private MBA options include IMT Ghaziabad, Bennett University, and Amity University. Annual MBA fees typically range from ₹3.5L to ₹7.5L, with strong corporate placement networks.";
      } else if (query.includes('fee') || query.includes('cost')) {
        replyText = "Delhi NCR private colleges have fees ranging from ₹1.2L to ₹4.5L per annum for undergraduate programs (BBA, BCA, B.Tech). MBA and Medical courses generally range higher, up to ₹8L per annum.";
      } else if (query.includes('placement') || query.includes('job')) {
        replyText = "Top-tier private universities like RV College, Amity, and SSN report B.Tech placement rates of 90%+. Companies like TCS, Infosys, Wipro, and Cognizant are regular campus recruiters.";
      }

      setChatbotMessages(prev => [...prev, {
        id: String(Date.now() + 1),
        sender: 'bot',
        text: replyText
      }]);
    }, 1000);
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout }
    ]);
  };

  const handleSearch = () => {
    router.push({
      pathname: '/(tabs)/two',
      params: { q: searchQuery }
    });
  };

  const handleQuickLink = (title: string, route?: string) => {
    if (route) {
      router.push(route as any);
    } else {
      Alert.alert('Quick Link', `${title} feature will be available shortly!`);
    }
  };

  const renderDrawer = () => {
    if (!isDrawerOpen) return null;
    const screenWidth = Dimensions.get('window').width;

    return (
      <Modal
        transparent={true}
        visible={isDrawerOpen}
        onRequestClose={closeDrawer}
        animationType="none"
      >
        <View style={styles.drawerOverlay}>
          <TouchableOpacity 
            style={styles.drawerBackdrop} 
            activeOpacity={1} 
            onPress={closeDrawer} 
          />
          <Animated.View 
            style={[
              styles.drawerContent, 
              { 
                width: screenWidth * 0.78,
                transform: [{ translateX: slideAnim }] 
              }
            ]}
          >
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
                      <TouchableOpacity 
                        style={styles.drawerLoginBtn}
                        onPress={() => {
                          closeDrawer();
                          router.push('/(auth)/login');
                        }}
                      >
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
              <TouchableOpacity style={styles.drawerItem} onPress={() => { closeDrawer(); }}>
                <Home size={20} color="#D30000" />
                <Text style={[styles.drawerItemText, styles.activeDrawerItemText]}>Home</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.drawerItem} onPress={() => handleDrawerNavigate('/(tabs)/two')}>
                <GraduationCap size={20} color="#64748b" />
                <Text style={styles.drawerItemText}>Top Universities</Text>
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
                  Alert.alert(
                    'Help & Support',
                    'Contact our 24/7 admission support:\n\n📧 support@admissionx.com\n📞 +1-800-ADMIT-X\n💬 Live Chat on website',
                    [{ text: 'OK' }]
                  );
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

  const renderNotificationsModal = () => {
    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={isNotificationsOpen}
        onRequestClose={() => setIsNotificationsOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setIsNotificationsOpen(false)} 
          />

          <View style={styles.modalContent}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderTitleRow}>
                <Bell size={20} color="#D30000" />
                <Text style={styles.modalTitle}>Notifications</Text>
                {unreadCount > 0 && (
                  <View style={styles.modalCountBadge}>
                    <Text style={styles.modalCountText}>{unreadCount} new</Text>
                  </View>
                )}
              </View>
              <TouchableOpacity onPress={() => setIsNotificationsOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>

            {notifications.length > 0 && (
              <View style={styles.actionBar}>
                <TouchableOpacity style={styles.actionBtn} onPress={handleMarkAllRead}>
                  <CheckCheck size={16} color="#64748b" style={{ marginRight: 4 }} />
                  <Text style={styles.actionBtnText}>Mark all as read</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn} onPress={handleClearAll}>
                  <Text style={[styles.actionBtnText, { color: '#ef4444' }]}>Clear all</Text>
                </TouchableOpacity>
              </View>
            )}

            <ScrollView 
              style={styles.notificationsList} 
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 30 }}
            >
              {notifications.length > 0 ? (
                notifications.map((item) => (
                  <TouchableOpacity 
                    key={item.id} 
                    style={[styles.notificationCard, !item.read && styles.unreadCard]}
                    onPress={() => toggleNotificationRead(item.id)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.notificationIconWrapper}>
                      <View 
                        style={[
                          styles.notificationDot, 
                          { backgroundColor: item.read ? '#cbd5e1' : '#D30000' }
                        ]} 
                      />
                    </View>
                    <View style={styles.notificationMain}>
                      <Text style={[styles.notificationTitle, !item.read && styles.unreadText]}>
                        {item.title}
                      </Text>
                      <Text style={styles.notificationDesc}>{item.description}</Text>
                      <Text style={styles.notificationTime}>{item.time}</Text>
                    </View>
                  </TouchableOpacity>
                ))
              ) : (
                <View style={styles.emptyNotificationsContainer}>
                  <View style={styles.emptyBellCircle}>
                    <Bell size={32} color="#94a3b8" />
                  </View>
                  <Text style={styles.emptyTitle}>You're all caught up!</Text>
                  <Text style={styles.emptyDesc}>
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

  const Compass = ({ size, color }: { size: number; color: string }) => (
    <View style={{ transform: [{ rotate: '45deg' }] }}>
      <SlidersHorizontal size={size} color={color} />
    </View>
  );

  if (loading && user) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#D30000" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* Main Scrollable Content */}
      <ScrollView 
        style={[styles.container, { paddingTop: insets.top }]}
        contentContainerStyle={{ paddingBottom: 60 }}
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

        {/* Hero Search Banner */}
        <View style={styles.heroSection}>
          <View style={styles.heroBanner}>
            {/* Background Accent Circle */}
            <View style={styles.accentCircle} />
            
            <View style={styles.heroLeft}>
              <Text style={styles.heroTitle}>Discover.</Text>
              <Text style={styles.heroTitle}>Compare.</Text>
              <Text style={styles.heroTitle}>Decide.</Text>
              <Text style={styles.heroSubtitle}>
                Explore colleges, courses, scholarships and study abroad opportunities.
              </Text>
            </View>
            
            <View style={styles.heroRight}>
              {/* Floating female student image */}
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&q=80' }} 
                style={styles.studentImage} 
                resizeMode="cover"
              />
            </View>
          </View>

          {/* Overlaid Search Bar */}
          <View style={styles.searchBox}>
            <Search size={20} color="#8E8E93" style={{ marginRight: 10 }} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search colleges, courses, universities..."
              placeholderTextColor="#8E8E93"
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
            />
            <TouchableOpacity style={styles.searchIconBtn}>
              <Mic size={20} color="#D30000" />
            </TouchableOpacity>
            <View style={styles.searchDivider} />
            <TouchableOpacity style={styles.searchIconBtn} onPress={() => Alert.alert('Filters', 'Open Advanced Filters')}>
              <SlidersHorizontal size={20} color="#1c1c1e" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories grid */}
        <View style={styles.categoriesRow}>
          <TouchableOpacity style={styles.categoryCard} onPress={() => handleQuickLink('Top Universities', '/(tabs)/two')}>
            <GraduationCap size={28} color="#D30000" style={styles.categoryIcon} />
            <Text style={styles.categoryLabel}>Universities</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryCard} onPress={() => handleQuickLink('Courses')}>
            <BookOpen size={26} color="#0066FF" style={styles.categoryIcon} />
            <Text style={styles.categoryLabel}>Courses</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryCard} onPress={() => handleQuickLink('Study Abroad')}>
            <Globe size={26} color="#00CC66" style={styles.categoryIcon} />
            <Text style={styles.categoryLabel}>Study Abroad</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryCard} onPress={() => handleQuickLink('AI Guide')}>
            <Bot size={26} color="#9933FF" style={styles.categoryIcon} />
            <Text style={styles.categoryLabel}>AI Guide</Text>
          </TouchableOpacity>
        </View>

        {/* Continue Your Journey */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Continue Your Journey</Text>
          <TouchableOpacity onPress={() => handleQuickLink('Journey Progress')}>
            <View style={styles.viewAllRow}>
              <Text style={styles.viewAllText}>View all</Text>
              <ChevronRight size={14} color="#D30000" />
            </View>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.journeyCard}
          onPress={() => handleQuickLink('B.Tech Computer Science Status')}
        >
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&q=80' }} 
            style={styles.journeyImage}
          />
          <View style={styles.journeyDetails}>
            <Text style={styles.journeyTitle}>B.Tech Computer Science</Text>
            <Text style={styles.journeySubtitle}>12 Colleges Explored</Text>
            <View style={styles.progressRow}>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: '60%' }]} />
              </View>
              <Text style={styles.progressText}>60%</Text>
            </View>
          </View>
          <View style={styles.journeyActionCircle}>
            <ChevronRight size={20} color="#D30000" />
          </View>
        </TouchableOpacity>

        {/* Recommended for You */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recommended for You</Text>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.scrollContainer}
        >
          {recommendedColleges.map((college) => (
            <TouchableOpacity 
              key={college.id} 
              style={styles.collegeCard}
              activeOpacity={0.9}
              onPress={() => router.push({ pathname: '/details', params: { id: college.id } })}
            >
              <View style={styles.collegeImageContainer}>
                <Image source={{ uri: college.image }} style={styles.collegeImage} />
                <TouchableOpacity 
                  style={styles.favoriteBtn}
                  onPress={() => toggleFavorite(college.id)}
                >
                  <Heart 
                    size={18} 
                    color={favorites[college.id] ? '#D30000' : '#8E8E93'} 
                    fill={favorites[college.id] ? '#D30000' : 'transparent'} 
                  />
                </TouchableOpacity>
              </View>
              
              <View style={styles.collegeDetails}>
                <Text style={styles.collegeName}>{college.name}</Text>
                
                <View style={styles.collegeLocationRow}>
                  <View style={styles.collegeLocLeft}>
                    <MapPin size={12} color="#8E8E93" style={{ marginRight: 3 }} />
                    <Text style={styles.collegeLocationText} numberOfLines={1}>
                      {college.location}
                    </Text>
                  </View>
                  <View style={styles.collegeRatingBadge}>
                    <Star size={11} color="#FF9500" fill="#FF9500" style={{ marginRight: 2 }} />
                    <Text style={styles.ratingText}>{college.rating}</Text>
                    <Text style={styles.ratingCountText}> ({college.reviewsCount})</Text>
                  </View>
                </View>
                
                <View style={styles.statsDivider} />
                
                <View style={styles.collegeStatsRow}>
                  <View style={styles.statItem}>
                    <TrendingUp size={14} color="#00CC66" style={{ marginRight: 4 }} />
                    <View>
                      <Text style={styles.statValue}>{college.placement}</Text>
                      <Text style={styles.statLabel}>Placement</Text>
                    </View>
                  </View>
                  <View style={styles.statDividerVertical} />
                  <View style={styles.statItem}>
                    <FileText size={14} color="#FF9500" style={{ marginRight: 4 }} />
                    <View>
                      <Text style={styles.statValue}>{college.fees}</Text>
                      <Text style={styles.statLabel}>Avg. Fees</Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.collegeFooterRow}>
                  <View style={styles.rankingBadge}>
                    <Text style={styles.rankingBadgeText}>{college.ranking}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* View all Universities outlined button */}
        <TouchableOpacity 
          style={styles.viewAllCollegesBtn}
          onPress={() => router.push('/(tabs)/two')}
        >
          <View style={styles.viewAllCollegesBtnRow}>
            <Text style={styles.viewAllCollegesBtnText}>View all Universities</Text>
            <ChevronRight size={16} color="#D30000" />
          </View>
        </TouchableOpacity>

        {/* Ask AdmissionX AI */}
        <View style={styles.aiCard}>
          <View style={styles.aiTopRow}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&q=80' }} 
              style={styles.aiRobotImg} 
            />
            <View style={styles.aiTextContainer}>
              <Text style={styles.aiConfusedText}>Still confused?</Text>
              <Text style={styles.aiTitleText}>Ask AdmissionX AI</Text>
              <Text style={styles.aiSubText} numberOfLines={2}>
                Get personalized college & course suggestions
              </Text>
            </View>
            <TouchableOpacity 
              style={styles.aiBtn}
              onPress={() => setIsChatbotOpen(true)}
            >
              <Sparkles size={13} color="#FFFFFF" fill="#FFFFFF" />
              <Text style={styles.aiBtnText}>Ask AI</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.aiCardDivider} />
          
          <TouchableOpacity 
            style={styles.careerAssessmentPromoBtn}
            onPress={() => router.push('/assessment')}
          >
            <ClipboardList size={16} color="#D30000" style={{ marginRight: 8 }} />
            <Text style={styles.careerAssessmentPromoText}>Career Assessment</Text>
            <ChevronRight size={14} color="#D30000" style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>
        </View>

        {/* Upcoming Exams */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Exams</Text>
          <TouchableOpacity onPress={() => setSelectedExam(upcomingExams[0])}>
            <View style={styles.viewAllRow}>
              <Text style={styles.viewAllText}>View all</Text>
              <ChevronRight size={14} color="#D30000" />
            </View>
          </TouchableOpacity>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.scrollContainer}
        >
          {upcomingExams.map((exam) => (
            <TouchableOpacity 
              key={exam.id} 
              style={styles.examCard}
              onPress={() => setSelectedExam(exam)}
            >
              <View style={[styles.examIconCircle, { backgroundColor: exam.bg }]}>
                <FileText size={24} color={exam.color} />
              </View>
              <Text style={styles.examTitle}>{exam.name}</Text>
              <Text style={styles.examYear}>{exam.year}</Text>
              <View style={[styles.examBadge, { backgroundColor: exam.bg }]}>
                <Clock size={12} color={exam.color} style={{ marginRight: 3 }} />
                <Text style={[styles.examBadgeText, { color: exam.color }]}>{exam.daysLeft} Days Left</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Study Abroad */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Study Abroad</Text>
          <TouchableOpacity onPress={() => router.push({ pathname: '/(tabs)/two', params: { studyAbroad: 'true' } })}>
            <View style={styles.viewAllRow}>
              <Text style={styles.viewAllText}>View all</Text>
              <ChevronRight size={14} color="#D30000" />
            </View>
          </TouchableOpacity>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.scrollContainer}
        >
          {studyAbroadDestinations.map((dest) => (
            <TouchableOpacity 
              key={dest.id} 
              style={styles.destCard}
              onPress={() => router.push({ pathname: '/(tabs)/two', params: { studyAbroad: 'true' } })}
            >
              <Image source={{ uri: dest.image }} style={styles.destImage} />
              <View style={styles.destGradientOverlay} />
              <View style={styles.destContent}>
                <Text style={styles.destCountryText}>{dest.flag} {dest.country}</Text>
                <View style={styles.destSubRow}>
                  <Text style={styles.destUniversitiesCountText}>Top Universities</Text>
                  <View style={styles.destBadge}>
                    <Text style={styles.destBadgeText}>{dest.universitiesCount}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Reviews from Students */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Reviews from Students</Text>
          <TouchableOpacity onPress={() => setIsReviewsOpen(true)}>
            <View style={styles.viewAllRow}>
              <Text style={styles.viewAllText}>View all</Text>
              <ChevronRight size={14} color="#D30000" />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.reviewsList}>
          {studentReviews.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Image source={{ uri: review.logo }} style={styles.reviewLogo} />
                <View style={styles.reviewInfo}>
                  <Text style={styles.reviewCollegeName}>{review.college}</Text>
                  <View style={styles.starsRow}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11} color="#FF9500" fill="#FF9500" />
                    ))}
                    <Text style={styles.ratingNumText}>{review.rating}</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.reviewText}>{review.quote}</Text>
              <View style={styles.verifiedBadge}>
                <CheckCircle2 size={12} color="#00CC66" style={{ marginRight: 4 }} />
                <Text style={styles.verifiedText}>{review.authorType}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {renderDrawer()}
      {renderNotificationsModal()}

      {/* Ask AI Chatbot Modal (Issue 7) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isChatbotOpen}
        onRequestClose={() => setIsChatbotOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setIsChatbotOpen(false)} 
          />
          <View style={[styles.modalContent, { height: '80%' }]}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Bot size={24} color="#D30000" style={{ marginRight: 8 }} />
                <View>
                  <Text style={styles.modalTitle}>AdmissionX AI</Text>
                  <Text style={{ fontSize: 11, color: '#00cc66', fontWeight: '600' }}>● Online Counselor</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => setIsChatbotOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>

            {/* Chat Thread */}
            <ScrollView 
              style={{ flex: 1, padding: 16 }}
              contentContainerStyle={{ paddingBottom: 20 }}
              showsVerticalScrollIndicator={false}
            >
              {chatbotMessages.map(msg => (
                <View 
                  key={msg.id} 
                  style={{
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    backgroundColor: msg.sender === 'user' ? '#D30000' : '#f1f5f9',
                    padding: 12,
                    borderRadius: 16,
                    borderBottomRightRadius: msg.sender === 'user' ? 4 : 16,
                    borderBottomLeftRadius: msg.sender === 'bot' ? 4 : 16,
                    marginBottom: 10,
                    maxWidth: '80%'
                  }}
                >
                  <Text style={{ color: msg.sender === 'user' ? '#ffffff' : '#1e293b', fontSize: 13, lineHeight: 18 }}>
                    {msg.text}
                  </Text>
                </View>
              ))}
            </ScrollView>

            {/* AI Suggestion Chips */}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 6, marginBottom: 8 }}>
              {['Top CSE Colleges in Delhi', 'Average private college fees?', 'Colleges with 90%+ placement'].map((chip, idx) => (
                <TouchableOpacity 
                  key={idx} 
                  style={{ backgroundColor: '#f8fafc', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#e2e8f0' }}
                  onPress={() => handleSendChatbotMessage(chip)}
                >
                  <Text style={{ fontSize: 11, color: '#475569' }}>{chip}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Chat Input Bar */}
            <View style={{ flexDirection: 'row', padding: 12, borderTopWidth: 1, borderTopColor: '#f1f5f9', alignItems: 'center' }}>
              <TextInput
                style={{ flex: 1, height: 40, backgroundColor: '#f8fafc', borderRadius: 20, paddingHorizontal: 16, fontSize: 13, borderWidth: 1, borderColor: '#e2e8f0', marginRight: 8 }}
                placeholder="Ask about colleges, fees, courses..."
                placeholderTextColor="#94a3b8"
                value={chatbotInput}
                onChangeText={setChatbotInput}
                onSubmitEditing={() => handleSendChatbotMessage()}
              />
              <TouchableOpacity 
                style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#D30000', justifyContent: 'center', alignItems: 'center' }}
                onPress={() => handleSendChatbotMessage()}
              >
                <Send size={16} color="#ffffff" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Exam Details Modal (Issue 8) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={selectedExam !== null}
        onRequestClose={() => setSelectedExam(null)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setSelectedExam(null)} 
          />
          <View style={styles.modalContent}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedExam?.name} {selectedExam?.year} Details</Text>
              <TouchableOpacity onPress={() => setSelectedExam(null)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <View style={{ padding: 24, gap: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: selectedExam?.bg, justifyContent: 'center', alignItems: 'center' }}>
                  <FileText size={24} color={selectedExam?.color} />
                </View>
                <View>
                  <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#0f172a' }}>{selectedExam?.name} Entrance Exam</Text>
                  <Text style={{ fontSize: 13, color: '#64748b' }}>National Level Test</Text>
                </View>
              </View>

              <View style={{ backgroundColor: '#f8fafc', padding: 16, borderRadius: 12, gap: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 13, color: '#64748b' }}>Status:</Text>
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#16a34a' }}>Registration Open</Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 13, color: '#64748b' }}>Time Remaining:</Text>
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: selectedExam?.color }}>{selectedExam?.daysLeft} Days Left</Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 13, color: '#64748b' }}>Eligibility:</Text>
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#334155' }}>Class 12 Passed/Appearing</Text>
                </View>
              </View>

              <Text style={{ fontSize: 13, color: '#475569', lineHeight: 20 }}>
                The {selectedExam?.name} is highly competitive and serves as the gateway for admissions to premier institutions across India. Complete your application and practice mock assessments early.
              </Text>

              <TouchableOpacity 
                style={{ backgroundColor: '#D30000', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 }}
                onPress={() => {
                  setSelectedExam(null);
                  router.push('/assessment');
                }}
              >
                <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 14 }}>Practice Free Mock Test</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Student Reviews Modal (Issue 10) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isReviewsOpen}
        onRequestClose={() => setIsReviewsOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setIsReviewsOpen(false)} 
          />
          <View style={[styles.modalContent, { height: '80%' }]}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Verified Student Reviews</Text>
              <TouchableOpacity onPress={() => setIsReviewsOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ padding: 20 }}>
              {[
                ...studentReviews,
                {
                  id: 'rev-4',
                  college: 'Amity University, Noida',
                  logo: 'https://images.unsplash.com/photo-1605902811132-2d473517f9ab?w=100&q=80',
                  rating: '4.5',
                  quote: '“Great infrastructure, outstanding sports facilities, and very helpful placement coordinators. Truly premium vibe!”',
                  authorType: 'Verified Student'
                },
                {
                  id: 'rev-5',
                  college: 'RV College of Engineering',
                  logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=100&q=80',
                  rating: '4.7',
                  quote: '“Academic rigor is top class. Placements in computer science are outstanding, with top software giants visiting campus.”',
                  authorType: 'Alumni Review'
                }
              ].map(review => (
                <View key={review.id} style={[styles.reviewCard, { marginBottom: 16 }]}>
                  <View style={styles.reviewHeader}>
                    <Image source={{ uri: review.logo }} style={styles.reviewLogo} />
                    <View style={styles.reviewInfo}>
                      <Text style={styles.reviewCollegeName}>{review.college}</Text>
                      <View style={styles.starsRow}>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={11} color="#FF9500" fill="#FF9500" />
                        ))}
                        <Text style={styles.ratingNumText}>{review.rating}</Text>
                      </View>
                    </View>
                  </View>
                  <Text style={styles.reviewText}>{review.quote}</Text>
                  <View style={styles.verifiedBadge}>
                    <CheckCircle2 size={12} color="#00CC66" style={{ marginRight: 4 }} />
                    <Text style={styles.verifiedText}>{review.authorType}</Text>
                  </View>
                </View>
              ))}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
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
  profileAvatarPlaceholder: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    justifyContent: 'center',
    alignItems: 'center',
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
  heroSection: {
    marginBottom: 28,
    position: 'relative',
  },
  heroBanner: {
    backgroundColor: '#D30000',
    borderRadius: 24,
    padding: 24,
    height: 180,
    flexDirection: 'row',
    overflow: 'hidden',
    position: 'relative',
  },
  accentCircle: {
    position: 'absolute',
    right: -10,
    bottom: -30,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  heroLeft: {
    flex: 1.3,
    justifyContent: 'center',
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '900',
    lineHeight: 30,
  },
  heroSubtitle: {
    color: 'rgba(255, 255, 255, 0.85)',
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
  studentImage: {
    width: 140,
    height: '115%',
    bottom: -24,
    position: 'absolute',
    right: -10,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    height: 52,
    paddingHorizontal: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
    marginTop: -26,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: '#1c1c1e',
    fontSize: 13,
    fontWeight: '500',
  },
  searchIconBtn: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#e2e8f0',
    marginHorizontal: 4,
  },
  categoriesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingHorizontal: 2,
  },
  categoryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    width: '23%',
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  categoryIcon: {
    marginBottom: 8,
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1c1c1e',
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 17,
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
  journeyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    padding: 12,
    marginBottom: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  journeyImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  journeyDetails: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  journeyTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  journeySubtitle: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#f1f5f9',
    borderRadius: 3,
    flex: 1,
    marginRight: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#D30000',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 11,
    color: '#D30000',
    fontWeight: '800',
  },
  journeyActionCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFF2F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  scrollContainer: {
    gap: 14,
    paddingRight: 20,
    paddingBottom: 8,
    marginBottom: 16,
  },
  collegeCard: {
    backgroundColor: '#111827', // Dark gray card background as in mockup
    borderRadius: 18,
    width: 240,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },
  collegeImageContainer: {
    width: '100%',
    height: 120,
    position: 'relative',
  },
  collegeImage: {
    width: '100%',
    height: '100%',
  },
  favoriteBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  collegeDetails: {
    padding: 12,
  },
  collegeName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#ffffff',
  },
  collegeLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  collegeLocLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 6,
  },
  collegeLocationText: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  collegeRatingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 6,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  ratingCountText: {
    fontSize: 9,
    color: '#9CA3AF',
  },
  statsDivider: {
    height: 0.5,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    marginVertical: 10,
  },
  collegeStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statDividerVertical: {
    width: 0.5,
    height: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    marginHorizontal: 8,
  },
  statValue: {
    fontSize: 11,
    fontWeight: '800',
    color: '#ffffff',
  },
  statLabel: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: '500',
    marginTop: 1,
  },
  collegeFooterRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  rankingBadge: {
    backgroundColor: '#FEE2E2',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  rankingBadgeText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  viewAllCollegesBtn: {
    borderWidth: 1.5,
    borderColor: '#D30000',
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    marginTop: 6,
  },
  viewAllCollegesBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewAllCollegesBtnText: {
    color: '#D30000',
    fontSize: 13,
    fontWeight: '800',
  },
  aiCard: {
    backgroundColor: '#FFF5F5',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    marginBottom: 24,
  },
  aiTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiRobotImg: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFF',
  },
  aiTextContainer: {
    flex: 1,
    marginLeft: 12,
    marginRight: 6,
  },
  aiConfusedText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#EF4444',
  },
  aiTitleText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1c1c1e',
    marginTop: 1,
  },
  aiSubText: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 14,
  },
  aiBtn: {
    backgroundColor: '#D30000',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    gap: 4,
    shadowColor: '#D30000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  aiBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  aiCardDivider: {
    height: 1,
    backgroundColor: '#FEE2E2',
    marginVertical: 12,
  },
  careerAssessmentPromoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  careerAssessmentPromoText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#D30000',
  },
  examCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    padding: 14,
    width: 115,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  examIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  examTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1c1c1e',
    textAlign: 'center',
  },
  examYear: {
    fontSize: 11,
    color: '#8E8E93',
    marginTop: 1,
    marginBottom: 10,
    textAlign: 'center',
  },
  examBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  examBadgeText: {
    fontSize: 9,
    fontWeight: '800',
  },
  destCard: {
    borderRadius: 18,
    width: 170,
    height: 120,
    overflow: 'hidden',
    position: 'relative',
  },
  destImage: {
    width: '100%',
    height: '100%',
  },
  destGradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  destContent: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
  },
  destCountryText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '800',
  },
  destSubRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  destUniversitiesCountText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 10,
    fontWeight: '500',
  },
  destBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 6,
  },
  destBadgeText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: 'bold',
  },
  reviewsList: {
    gap: 12,
  },
  reviewCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    padding: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewLogo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#f8fafc',
  },
  reviewInfo: {
    marginLeft: 10,
    flex: 1,
  },
  reviewCollegeName: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 1,
    gap: 2,
  },
  ratingNumText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1c1c1e',
    marginLeft: 3,
  },
  reviewText: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 16,
    fontStyle: 'italic',
    marginBottom: 10,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EBFDF3',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#00CC66',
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
  modalHeaderTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  modalCountBadge: {
    backgroundColor: '#fef2f2',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#fee2e2',
  },
  modalCountText: {
    color: '#D30000',
    fontSize: 10,
    fontWeight: 'bold',
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 10,
    backgroundColor: '#f8fafc',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  actionBtnText: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '600',
  },
  notificationsList: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  notificationCard: {
    flexDirection: 'row',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    marginBottom: 10,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.01,
    shadowRadius: 2,
    elevation: 0.5,
  },
  unreadCard: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
  },
  notificationIconWrapper: {
    justifyContent: 'flex-start',
    paddingTop: 4,
    marginRight: 10,
  },
  notificationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  notificationMain: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 16,
    marginBottom: 4,
  },
  unreadText: {
    fontWeight: 'bold',
    color: '#0f172a',
  },
  notificationDesc: {
    fontSize: 12,
    color: '#64748b',
    lineHeight: 16,
    marginBottom: 6,
  },
  notificationTime: {
    fontSize: 10,
    color: '#94a3b8',
    fontWeight: '500',
  },
  emptyNotificationsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 30,
  },
  emptyBellCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 8,
  },
  emptyDesc: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 18,
  },
});
