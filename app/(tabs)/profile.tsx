import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert, Image, Modal, Animated, Dimensions, TextInput } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'expo-router';
import { 
  Menu, Bell, X, CheckCheck, LogOut, HelpCircle, BarChart2, Home, Search,
  ChevronRight, Headphones, Heart, Bookmark, BookOpen, School, FileText, 
  Laptop, TrendingUp, Stethoscope, MapPin, CheckCircle, Award, SlidersHorizontal,
  GraduationCap, ClipboardList, Target, User, Crown, Gift, Settings, MessageSquare,
  Calendar, Briefcase, Mail, Phone, BookOpen as BookIcon, Check, Compass
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFavorites } from '../../context/FavoritesContext';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { savedColleges } = useFavorites();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Interactive Modals States
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileName, setProfileName] = useState(user?.name || 'Atharv');
  const [profileEmail, setProfileEmail] = useState(user?.email || 'atharv@admissionx.com');
  const [profilePhone, setProfilePhone] = useState('+91 98765 43210');
  const [profileDegree, setProfileDegree] = useState('Senior Secondary (Class 12)');
  const [profilePreferred, setProfilePreferred] = useState('B.Tech CSE');

  const [isEnquiriesOpen, setIsEnquiriesOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isPremiumOpen, setIsPremiumOpen] = useState(false);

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

              <TouchableOpacity style={styles.drawerItem} onPress={() => handleDrawerNavigate('/(tabs)/applications')}>
                <Headphones size={20} color="#64748b" />
                <Text style={styles.drawerItemText}>Counselling</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.drawerItem} onPress={() => handleDrawerNavigate('/(tabs)/dashboard')}>
                <Heart size={20} color="#64748b" />
                <Text style={styles.drawerItemText}>Saved</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.drawerItem} onPress={() => { closeDrawer(); }}>
                <User size={20} color="#D30000" />
                <Text style={[styles.drawerItemText, styles.activeDrawerItemText]}>My Profile</Text>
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
    Alert.alert('Logout', 'Are you sure you want to log out?', [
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

  if (!user) {
    return (
      <View style={{ flex: 1, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24, paddingTop: insets.top }}>
        <View style={styles.loggedOutIconContainer}>
          <User size={40} color="#D30000" />
        </View>
        <Text style={styles.loggedOutTitle}>Your Profile</Text>
        <Text style={styles.loggedOutDesc}>
          Join AdmissionX to save your favorite universities, track college applications, take career assessment tests, and connect directly with counselors!
        </Text>
        <TouchableOpacity 
          style={styles.loginBtn}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.loginBtnText}>Sign In / Register</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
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

        {/* User Card & Premium Banner Group Container */}
        <View style={styles.profileCard}>
          <TouchableOpacity 
            style={styles.userRow}
            activeOpacity={0.9}
            onPress={() => setIsProfileModalOpen(true)}
          >
            {/* Left 3D Avatar */}
            <View style={styles.avatarWrapper}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80' }} 
                style={styles.avatarImg} 
              />
            </View>

            {/* Middle User Details */}
            <View style={styles.userInfo}>
              <Text style={styles.userNameText}>Hi, {profileName.split(' ')[0]} 👋</Text>
              <Text style={styles.userSubtitleText}>Welcome back!</Text>
              
              <View style={styles.memberBadge}>
                <Crown size={11} color="#D30000" style={{ marginRight: 4 }} />
                <Text style={styles.memberBadgeText}>AdmissionX Member</Text>
              </View>
            </View>

            {/* Right Chevron */}
            <ChevronRight size={18} color="#8E8E93" />
          </TouchableOpacity>

          {/* Unlock Premium Benefits Banner Card */}
          <View style={styles.premiumBanner}>
            <View style={styles.premiumIconBox}>
              <Crown size={20} color="#FFD700" />
            </View>
            <View style={styles.premiumInfo}>
              <Text style={styles.premiumTitle}>Unlock Premium Benefits</Text>
              <Text style={styles.premiumSubtitle}>Get exclusive access to expert guidance, shortlists, and more.</Text>
            </View>
            <TouchableOpacity 
              style={styles.upgradeBtn}
              onPress={() => setIsPremiumOpen(true)}
            >
              <Text style={styles.upgradeBtnText}>Upgrade Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Access List Group */}
        <Text style={styles.sectionTitle}>Quick Access</Text>
        <View style={styles.listCardGroup}>
          {/* Item 1 */}
          <TouchableOpacity style={styles.listItem} onPress={() => router.push('/my-applications')}>
            <View style={[styles.iconCircle, { backgroundColor: '#FFF2F2' }]}>
              <FileText size={18} color="#D30000" />
            </View>
            <View style={styles.listContent}>
              <Text style={styles.listTitle}>My Applications</Text>
              <Text style={styles.listSubtitle}>Track your application status</Text>
            </View>
            <ChevronRight size={16} color="#8E8E93" />
          </TouchableOpacity>
          <View style={styles.listDivider} />

          {/* Item 2 */}
          <TouchableOpacity style={styles.listItem} onPress={() => router.push('/(tabs)/dashboard')}>
            <View style={[styles.iconCircle, { backgroundColor: '#FAF2FF' }]}>
              <Heart size={18} color="#9933FF" />
            </View>
            <View style={styles.listContent}>
              <Text style={styles.listTitle}>Saved Items</Text>
              <Text style={styles.listSubtitle}>View your saved colleges, courses, exams & more</Text>
            </View>
            <ChevronRight size={16} color="#8E8E93" />
          </TouchableOpacity>
          <View style={styles.listDivider} />

          {/* Item 3 */}
          <TouchableOpacity style={styles.listItem} onPress={() => setIsEnquiriesOpen(true)}>
            <View style={[styles.iconCircle, { backgroundColor: '#EBFDF3' }]}>
              <MessageSquare size={18} color="#00CC66" />
            </View>
            <View style={styles.listContent}>
              <Text style={styles.listTitle}>Enquiries</Text>
              <Text style={styles.listSubtitle}>Your queries & responses</Text>
            </View>
            <ChevronRight size={16} color="#8E8E93" />
          </TouchableOpacity>
          <View style={styles.listDivider} />

          {/* Item 4 */}
          <TouchableOpacity style={styles.listItem} onPress={() => router.push('/assessment')}>
            <View style={[styles.iconCircle, { backgroundColor: '#FFF9F0' }]}>
              <Compass size={18} color="#FF9500" />
            </View>
            <View style={styles.listContent}>
              <Text style={styles.listTitle}>Career Assessment</Text>
              <Text style={styles.listSubtitle}>Take counseling aptitude check</Text>
            </View>
            <ChevronRight size={16} color="#8E8E93" />
          </TouchableOpacity>
          <View style={styles.listDivider} />

          {/* Item 5 */}
          <TouchableOpacity style={styles.listItem} onPress={() => router.push('/(tabs)/applications')}>
            <View style={[styles.iconCircle, { backgroundColor: '#EBF3FF' }]}>
              <Calendar size={18} color="#0066FF" />
            </View>
            <View style={styles.listContent}>
              <Text style={styles.listTitle}>My Counselling Sessions</Text>
              <Text style={styles.listSubtitle}>Upcoming & past sessions</Text>
            </View>
            <ChevronRight size={16} color="#8E8E93" />
          </TouchableOpacity>
          <View style={styles.listDivider} />

          {/* Item 6 */}
          <TouchableOpacity style={styles.listItem} onPress={() => router.push('/payment')}>
            <View style={[styles.iconCircle, { backgroundColor: '#FFF2F2' }]}>
              <FileText size={18} color="#EF4444" />
            </View>
            <View style={styles.listContent}>
              <Text style={styles.listTitle}>Fees Payment</Text>
              <Text style={styles.listSubtitle}>Submit academic counseling deposit</Text>
            </View>
            <ChevronRight size={16} color="#8E8E93" />
          </TouchableOpacity>
        </View>

        {/* Secondary Settings Group */}
        <View style={[styles.listCardGroup, { marginTop: 16 }]}>
          {/* Item 1 */}
          <TouchableOpacity style={styles.listItem} onPress={() => setIsSettingsOpen(true)}>
            <View style={[styles.iconCircle, { backgroundColor: '#f1f5f9' }]}>
              <Settings size={18} color="#64748B" />
            </View>
            <View style={styles.listContent}>
              <Text style={styles.listTitle}>Settings</Text>
              <Text style={styles.listSubtitle}>Manage your preferences</Text>
            </View>
            <ChevronRight size={16} color="#8E8E93" />
          </TouchableOpacity>
          <View style={styles.listDivider} />

          {/* Item 2 */}
          <TouchableOpacity style={styles.listItem} onPress={() => setIsHelpOpen(true)}>
            <View style={[styles.iconCircle, { backgroundColor: '#EBF3FF' }]}>
              <Headphones size={18} color="#0066FF" />
            </View>
            <View style={styles.listContent}>
              <Text style={styles.listTitle}>Help Center</Text>
              <Text style={styles.listSubtitle}>FAQs and support</Text>
            </View>
            <ChevronRight size={16} color="#8E8E93" />
          </TouchableOpacity>
        </View>

        {/* Log Out Row */}
        {user && (
          <TouchableOpacity style={styles.logoutRow} onPress={handleLogout}>
            <LogOut size={18} color="#ef4444" style={{ marginRight: 10 }} />
            <Text style={styles.logoutText}>Log Out from Account</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {renderDrawer()}
      {renderNotificationsModal()}

      {/* Profile Details Modal (Issue 2) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isProfileModalOpen}
        onRequestClose={() => setIsProfileModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setIsProfileModalOpen(false)} 
          />
          <View style={[styles.modalContent, { height: '80%' }]}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Profile Details</Text>
              <TouchableOpacity onPress={() => setIsProfileModalOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ padding: 20 }}>
              <View style={{ gap: 16 }}>
                <View style={{ alignItems: 'center', marginBottom: 12 }}>
                  <Image source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80' }} style={{ width: 80, height: 80, borderRadius: 40 }} />
                  <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#0f172a', marginTop: 8 }}>{profileName}</Text>
                  <Text style={{ fontSize: 12, color: '#64748b' }}>AdmissionX Registered Candidate</Text>
                </View>

                {/* Name */}
                <View>
                  <Text style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Full Name</Text>
                  <TextInput style={{ height: 44, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0', paddingHorizontal: 12, fontSize: 14, color: '#334155' }} value={profileName} onChangeText={setProfileName} />
                </View>

                {/* Email */}
                <View>
                  <Text style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Email Address</Text>
                  <TextInput style={{ height: 44, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0', paddingHorizontal: 12, fontSize: 14, color: '#334155' }} value={profileEmail} onChangeText={setProfileEmail} keyboardType="email-address" />
                </View>

                {/* Phone */}
                <View>
                  <Text style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Phone Number</Text>
                  <TextInput style={{ height: 44, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0', paddingHorizontal: 12, fontSize: 14, color: '#334155' }} value={profilePhone} onChangeText={setProfilePhone} keyboardType="phone-pad" />
                </View>

                {/* Qualification */}
                <View>
                  <Text style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Current Qualification</Text>
                  <TextInput style={{ height: 44, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0', paddingHorizontal: 12, fontSize: 14, color: '#334155' }} value={profileDegree} onChangeText={setProfileDegree} />
                </View>

                {/* Preferred Course */}
                <View>
                  <Text style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Preferred Course</Text>
                  <TextInput style={{ height: 44, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0', paddingHorizontal: 12, fontSize: 14, color: '#334155' }} value={profilePreferred} onChangeText={setProfilePreferred} />
                </View>

                <TouchableOpacity 
                  style={{ backgroundColor: '#D30000', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 12 }}
                  onPress={() => {
                    setIsProfileModalOpen(false);
                    Alert.alert('Profile Saved', 'Your registration credentials have been successfully updated in the database!');
                  }}
                >
                  <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 14 }}>Save Updates</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Enquiries Modal (Issue 17) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isEnquiriesOpen}
        onRequestClose={() => setIsEnquiriesOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setIsEnquiriesOpen(false)} 
          />
          <View style={[styles.modalContent, { height: '60%' }]}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Active Enquiries</Text>
              <TouchableOpacity onPress={() => setIsEnquiriesOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ padding: 20 }}>
              {[
                { id: 'enq-1', title: 'Choice Filling Doubt', desc: 'Query about adding Bennett B.Tech CSE in priority list.', status: 'Replied', date: '29 Jun 2026', color: '#16a34a' },
                { id: 'enq-2', title: 'Refund status for admissions deposit', desc: 'Requesting refund timeline for cancelled seat.', status: 'Pending Review', date: '28 Jun 2026', color: '#ea580c' }
              ].map(enq => (
                <View key={enq.id} style={{ padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#e2e8f0', backgroundColor: '#ffffff', marginBottom: 12 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                    <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#0f172a' }}>{enq.title}</Text>
                    <Text style={{ fontSize: 11, fontWeight: 'bold', color: enq.color }}>{enq.status}</Text>
                  </View>
                  <Text style={{ fontSize: 12, color: '#64748b', lineHeight: 16, marginBottom: 8 }}>{enq.desc}</Text>
                  <Text style={{ fontSize: 10, color: '#94a3b8' }}>Submitted: {enq.date}</Text>
                </View>
              ))}
              <TouchableOpacity 
                style={{ borderStyle: 'dashed', borderWidth: 1, borderColor: '#D30000', paddingVertical: 12, borderRadius: 12, alignItems: 'center', marginTop: 10 }}
                onPress={() => {
                  setIsEnquiriesOpen(false);
                  Alert.alert('New Enquiry', 'Launch ticket draft console...');
                }}
              >
                <Text style={{ color: '#D30000', fontWeight: 'bold', fontSize: 13 }}>+ Create New Enquiry</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Settings Modal (Issue 17) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isSettingsOpen}
        onRequestClose={() => setIsSettingsOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setIsSettingsOpen(false)} 
          />
          <View style={styles.modalContent}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>App Settings</Text>
              <TouchableOpacity onPress={() => setIsSettingsOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <View style={{ padding: 24, gap: 16 }}>
              {[
                { title: 'Push Notifications', desc: 'Updates about application review status changes' },
                { title: 'Email Updates', desc: 'Admission notifications from applied universities' },
                { title: 'Biometric Access', desc: 'Secure lock verification during payment transfers' }
              ].map((setting, idx) => (
                <View key={idx} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: idx < 2 ? 1 : 0, borderBottomColor: '#f1f5f9', paddingBottom: 14 }}>
                  <View style={{ flex: 1, marginRight: 16 }}>
                    <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#334155' }}>{setting.title}</Text>
                    <Text style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{setting.desc}</Text>
                  </View>
                  <View style={{ width: 44, height: 24, borderRadius: 12, backgroundColor: '#00CC66', justifyContent: 'center', paddingHorizontal: 4 }}>
                    <View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: '#ffffff', alignSelf: 'flex-end' }} />
                  </View>
                </View>
              ))}
              <TouchableOpacity 
                style={{ backgroundColor: '#D30000', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 }}
                onPress={() => {
                  setIsSettingsOpen(false);
                  Alert.alert('Settings Saved', 'Application preferences successfully saved.');
                }}
              >
                <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 14 }}>Close & Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Help Support Modal (Issue 17) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isHelpOpen}
        onRequestClose={() => setIsHelpOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setIsHelpOpen(false)} 
          />
          <View style={styles.modalContent}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Help Center</Text>
              <TouchableOpacity onPress={() => setIsHelpOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <View style={{ padding: 24, gap: 16 }}>
              <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#0f172a' }}>Frequently Asked Questions</Text>
              <ScrollView style={{ maxHeight: 200, gap: 12 }}>
                <View style={{ marginBottom: 12 }}>
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#334155' }}>Q: How do I request choice filling guidance?</Text>
                  <Text style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>A: Go to the Counselling tab and select "Choice Filling". Complete details and request a consultation slot.</Text>
                </View>
                <View style={{ marginBottom: 12 }}>
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#334155' }}>Q: How are documents verified?</Text>
                  <Text style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>A: Uploaded certificates are reviewed by certified counselors within 48 business hours.</Text>
                </View>
              </ScrollView>

              <View style={{ borderTopWidth: 1, borderTopColor: '#f1f5f9', paddingTop: 16, gap: 10 }}>
                <Text style={{ fontSize: 13, color: '#64748b' }}>Need urgent assistance?</Text>
                <TouchableOpacity 
                  style={{ flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#e2e8f0', backgroundColor: '#f8fafc' }}
                  onPress={() => Alert.alert('Support Call', 'Dialing support representative toll-free: 1800-419-5000')}
                >
                  <Phone size={16} color="#D30000" style={{ marginRight: 8 }} />
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#334155' }}>Call Toll-Free Support Desk</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* Premium Upgrade Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isPremiumOpen}
        onRequestClose={() => setIsPremiumOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setIsPremiumOpen(false)} 
          />
          <View style={styles.modalContent}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Upgrade to Premium member</Text>
              <TouchableOpacity onPress={() => setIsPremiumOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <View style={{ padding: 24, gap: 16 }}>
              <View style={{ alignItems: 'center' }}>
                <Crown size={48} color="#FFD700" fill="#FFD700" />
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#0f172a', marginTop: 12 }}>Unlock All-Access Counselling</Text>
                <Text style={{ fontSize: 12, color: '#64748b', textAlign: 'center', marginTop: 4 }}>Get premium updates, priority ticket reviews, and unlimited choice filling slot schedules.</Text>
              </View>

              <View style={{ gap: 8, marginTop: 8 }}>
                {['Unlimited 1:1 Sessions with Certified Counselors', 'Priority Review for Document Verification', 'Direct Phone Call Hotline Support Desk Access'].map((benefit, idx) => (
                  <View key={idx} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Check size={14} color="#00cc66" />
                    <Text style={{ fontSize: 12, color: '#475569' }}>{benefit}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity 
                style={{ backgroundColor: '#D30000', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 12 }}
                onPress={() => {
                  setIsPremiumOpen(false);
                  Alert.alert('Upgrade Successful', 'Thank you! You are now an AdmissionX Premium Member.');
                }}
              >
                <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 14 }}>Upgrade Now - ₹999</Text>
              </TouchableOpacity>
            </View>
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
    marginLeft: 36, // Left margin on the entire logo container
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
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFF2F2',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  userInfo: {
    flex: 1,
    marginLeft: 14,
  },
  userNameText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  userSubtitleText: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '500',
    marginTop: 2,
  },
  memberBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF2F2',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  memberBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#D30000',
  },
  premiumBanner: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  premiumIconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  premiumInfo: {
    flex: 1,
    marginLeft: 12,
    paddingRight: 6,
  },
  premiumTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  premiumSubtitle: {
    color: '#94A3B8',
    fontSize: 9,
    fontWeight: '500',
    marginTop: 2,
    lineHeight: 12,
  },
  upgradeBtn: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  upgradeBtnText: {
    color: '#D30000',
    fontSize: 10,
    fontWeight: '800',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1c1c1e',
    marginBottom: 12,
  },
  listCardGroup: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    paddingVertical: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    flex: 1,
    marginLeft: 14,
    paddingRight: 6,
  },
  listTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  listSubtitle: {
    fontSize: 10,
    color: '#8E8E93',
    fontWeight: '500',
    marginTop: 2,
  },
  listDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginHorizontal: 16,
  },
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    marginTop: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    backgroundColor: '#FFF5F5',
  },
  logoutText: {
    color: '#ef4444',
    fontSize: 13,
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
  loggedOutIconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFF2F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  loggedOutTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 12,
  },
  loggedOutDesc: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  loginBtn: {
    backgroundColor: '#E50914',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  loginBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
