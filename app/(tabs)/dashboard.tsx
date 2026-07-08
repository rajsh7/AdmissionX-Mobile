import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, ActivityIndicator, Alert, Image, Modal, Animated, Dimensions } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useRouter } from 'expo-router';
import { 
  Menu, Bell, X, CheckCheck, LogOut, HelpCircle, BarChart2, Home, Search,
  ChevronRight, Headphones, Heart, Bookmark, BookOpen, School, FileText, 
  Laptop, TrendingUp, Stethoscope, MapPin, CheckCircle, Award, SlidersHorizontal,
  GraduationCap, ClipboardList, Target, User, Check
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SavedScreen() {
  const { user, logout } = useAuth();
  const { savedColleges: ctxSavedColleges } = useFavorites();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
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

  const categories = [
    { id: 'all', name: 'All', count: 12, icon: GraduationCap, color: '#D30000', bg: '#FFF2F2', activeBg: '#FFF2F2', activeBorder: '#D30000' },
    { id: 'colleges', name: 'Colleges', count: 5, icon: School, color: '#64748B', bg: '#ffffff', activeBg: '#ffffff', activeBorder: '#e2e8f0' },
    { id: 'courses', name: 'Courses', count: 4, icon: BookOpen, color: '#64748B', bg: '#ffffff', activeBg: '#ffffff', activeBorder: '#e2e8f0' },
    { id: 'exams', name: 'Exams', count: 2, icon: ClipboardList, color: '#64748B', bg: '#ffffff', activeBg: '#ffffff', activeBorder: '#e2e8f0' },
    { id: 'articles', name: 'Articles', count: 1, icon: FileText, color: '#64748B', bg: '#ffffff', activeBg: '#ffffff', activeBorder: '#e2e8f0' },
  ];

  const savedColleges = ctxSavedColleges.length > 0 ? ctxSavedColleges.map(c => ({
    id: c.id,
    name: c.name,
    location: c.location,
    tags: 'Private',
    tagBg: '#FFF2F2',
    tagColor: '#D30000',
    topChoice: parseFloat(c.rating) >= 4.7,
    meta: `Placement ${c.placement} • Rating ${c.rating} • ${c.fees}`,
    image: c.image
  })) : [
    {
      id: '1',
      name: 'IIT Delhi',
      location: 'New Delhi, India',
      tags: 'Engineering',
      tagBg: '#EBF3FF',
      tagColor: '#0066FF',
      topChoice: true,
      meta: 'NIRF Rank #2 • Public • Est. 1961',
      image: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=300&q=80',
    },
    {
      id: '5',
      name: 'Christ University',
      location: 'Bangalore, India',
      tags: 'Management',
      tagBg: '#FAF2FF',
      tagColor: '#9933FF',
      topChoice: false,
      meta: 'NAAC A+ • Private • Est. 1969',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=300&q=80',
    },
    {
      id: '4',
      name: 'Amity University',
      location: 'Noida, India',
      tags: 'Law',
      tagBg: '#FFF9F0',
      tagColor: '#FF9500',
      topChoice: false,
      meta: 'NAAC A+ • Private • Est. 2005',
      image: 'https://images.unsplash.com/photo-1605902811132-2d473517f9ab?w=300&q=80',
    }
  ];

  const savedCourses = [
    {
      id: 'c-1',
      name: 'B.Tech in Computer Science',
      university: 'IIT Bombay',
      meta: '4 Years • Full Time',
      icon: Laptop,
      color: '#0066FF',
      bg: '#EBF3FF'
    },
    {
      id: 'c-2',
      name: 'MBA in Business Analytics',
      university: 'IIM Bangalore',
      meta: '2 Years • Full Time',
      icon: TrendingUp,
      color: '#00CC66',
      bg: '#EBFDF3'
    },
    {
      id: 'c-3',
      name: 'MBBS Bachelor of Medicine',
      university: 'AIIMS Delhi',
      meta: '5.5 Years • Full Time',
      icon: Stethoscope,
      color: '#FF9500',
      bg: '#FFF9F0'
    }
  ];

  const savedExams = [
    {
      id: 'e-1',
      name: 'JEE Main',
      stream: 'Engineering',
      logoType: 'checkmark',
      color: '#FF9500',
      bg: '#FFF9F0'
    },
    {
      id: 'e-2',
      name: 'CAT',
      stream: 'Management',
      logoType: 'text',
      color: '#0066FF',
      bg: '#EBF3FF'
    },
    {
      id: 'e-3',
      name: 'NEET',
      stream: 'Medical',
      logoType: 'shield',
      color: '#00CC66',
      bg: '#EBFDF3'
    },
    {
      id: 'e-4',
      name: 'CUET',
      stream: 'UG Admission',
      logoType: 'check-circle',
      color: '#FF9500',
      bg: '#FFF9F0'
    },
    {
      id: 'e-5',
      name: 'GATE',
      stream: 'Engineering',
      logoType: 'gear',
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

              <TouchableOpacity style={styles.drawerItem} onPress={() => handleDrawerNavigate('/(tabs)/applications')}>
                <Headphones size={20} color="#64748b" />
                <Text style={styles.drawerItemText}>Counselling</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.drawerItem} onPress={() => { closeDrawer(); }}>
                <Heart size={20} color="#D30000" />
                <Text style={[styles.drawerItemText, styles.activeDrawerItemText]}>Saved</Text>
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

  const renderExamLogo = (type: string, color: string) => {
    switch (type) {
      case 'checkmark':
        return (
          <View style={styles.examLogoOuter}>
            <View style={[styles.examLogoBadge, { backgroundColor: '#FF9500' }]}>
              <CheckCircle size={16} color="#ffffff" />
            </View>
          </View>
        );
      case 'text':
        return (
          <View style={styles.examLogoOuter}>
            <Text style={styles.examLogoTxt}>CAT</Text>
          </View>
        );
      case 'shield':
        return (
          <View style={styles.examLogoOuter}>
            <View style={[styles.examLogoBadge, { backgroundColor: '#00CC66', borderRadius: 6 }]}>
              <Award size={18} color="#ffffff" />
            </View>
          </View>
        );
      case 'check-circle':
        return (
          <View style={styles.examLogoOuter}>
            <View style={[styles.examLogoBadge, { backgroundColor: '#00CC66' }]}>
              <CheckCircle size={16} color="#ffffff" />
            </View>
          </View>
        );
      case 'gear':
        return (
          <View style={styles.examLogoOuter}>
            <View style={[styles.examLogoBadge, { backgroundColor: '#0088cc', borderRadius: 10 }]}>
              <School size={16} color="#ffffff" />
            </View>
          </View>
        );
      default:
        return null;
    }
  };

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

        {/* Title */}
        <Text style={styles.title}>Saved</Text>
        <Text style={styles.subtitle}>All your saved colleges, courses and important items in one place.</Text>

        {/* Categories Tab Row */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.tabsScroll}
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.name;
            const Icon = cat.icon;
            return (
              <TouchableOpacity 
                key={cat.id} 
                style={[
                  styles.tabCard, 
                  isActive && { borderColor: cat.activeBorder, backgroundColor: cat.activeBg }
                ]}
                onPress={() => setSelectedCategory(cat.name)}
              >
                {/* Count Badge in top right corner of tab card */}
                <View style={styles.tabBadge}>
                  <Text style={styles.tabBadgeText}>{cat.count}</Text>
                </View>

                <Icon size={20} color={isActive ? cat.color : '#8E8E93'} style={{ marginBottom: 6 }} />
                <Text style={[styles.tabLabel, isActive && { color: cat.color }]}>{cat.name}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Saved Colleges */}
        {(selectedCategory === 'All' || selectedCategory === 'Colleges') && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Saved Colleges</Text>
              <TouchableOpacity onPress={() => router.push('/(tabs)/two')}>
                <View style={styles.viewAllRow}>
                  <Text style={styles.viewAllText}>View All</Text>
                  <ChevronRight size={14} color="#D30000" />
                </View>
              </TouchableOpacity>
            </View>

            <View style={styles.collegesList}>
              {savedColleges.map((college) => (
                <TouchableOpacity 
                  key={college.id} 
                  style={styles.collegeRowCard}
                  activeOpacity={0.95}
                  onPress={() => router.push({ pathname: '/details', params: { id: college.id } })}
                >
                  {/* Left Cover Photo with Solid Heart Overlay */}
                  <View style={styles.collegeImgContainer}>
                    <Image source={{ uri: college.image }} style={styles.collegeImg} />
                    <View style={styles.heartCircle}>
                      <Heart size={10} color="#D30000" fill="#D30000" />
                    </View>
                  </View>

                  {/* Center details */}
                  <View style={styles.collegeInfo}>
                    <View style={styles.collegeTitleRow}>
                      <Text style={styles.collegeNameText} numberOfLines={1}>{college.name}</Text>
                      {college.topChoice && (
                        <View style={styles.topChoiceBadge}>
                          <Award size={8} color="#00CC66" style={{ marginRight: 2 }} />
                          <Text style={styles.topChoiceText}>Top Choice</Text>
                        </View>
                      )}
                    </View>

                    <View style={styles.locationRow}>
                      <MapPin size={10} color="#8E8E93" style={{ marginRight: 2 }} />
                      <Text style={styles.locationText}>{college.location}</Text>
                    </View>

                    <Text style={styles.collegeMetaText}>{college.meta}</Text>

                    <View style={[styles.streamBadge, { backgroundColor: college.tagBg }]}>
                      <Text style={[styles.streamBadgeText, { color: college.tagColor }]}>{college.tags}</Text>
                    </View>
                  </View>

                  {/* Bookmark Button */}
                  <TouchableOpacity style={styles.bookmarkBtn} onPress={() => Alert.alert('Bookmark', 'Remove from saved')}>
                    <Bookmark size={15} color="#1c1c1e" fill="#1c1c1e" />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Saved Courses */}
        {(selectedCategory === 'All' || selectedCategory === 'Courses') && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Saved Courses</Text>
              <TouchableOpacity onPress={() => Alert.alert('Saved Courses', 'Open all saved courses')}>
                <View style={styles.viewAllRow}>
                  <Text style={styles.viewAllText}>View All</Text>
                  <ChevronRight size={14} color="#D30000" />
                </View>
              </TouchableOpacity>
            </View>

            <View style={styles.coursesList}>
              {savedCourses.map((course) => {
                const Icon = course.icon;
                return (
                  <View key={course.id} style={styles.courseRowCard}>
                    {/* Left Icon circle */}
                    <View style={[styles.courseIconCircle, { backgroundColor: course.bg }]}>
                      <Icon size={20} color={course.color} />
                    </View>

                    {/* Center details */}
                    <View style={styles.courseInfo}>
                      <Text style={styles.courseNameText} numberOfLines={1}>{course.name}</Text>
                      <Text style={styles.courseUniversityText}>{course.university}</Text>
                      <Text style={styles.courseMetaText}>{course.meta}</Text>
                    </View>

                    {/* Bookmark Right */}
                    <TouchableOpacity style={styles.bookmarkBtn} onPress={() => Alert.alert('Bookmark', 'Remove from saved')}>
                      <Bookmark size={15} color="#1c1c1e" fill="#1c1c1e" />
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Saved Exams */}
        {(selectedCategory === 'All' || selectedCategory === 'Exams') && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Saved Exams</Text>
              <TouchableOpacity onPress={() => Alert.alert('Saved Exams', 'Open all saved exams')}>
                <View style={styles.viewAllRow}>
                  <Text style={styles.viewAllText}>View All</Text>
                  <ChevronRight size={14} color="#D30000" />
                </View>
              </TouchableOpacity>
            </View>

            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              contentContainerStyle={styles.examsScroll}
            >
              {savedExams.map((exam) => (
                <View key={exam.id} style={styles.examCard}>
                  {/* Top center logo */}
                  {renderExamLogo(exam.logoType, exam.color)}

                  <Text style={styles.examTitleText}>{exam.name}</Text>
                  <Text style={styles.examStreamText}>{exam.stream}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        )}
      </ScrollView>

      {renderDrawer()}
      {renderNotificationsModal()}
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
    marginBottom: 20,
  },
  tabsScroll: {
    gap: 10,
    paddingRight: 20,
    paddingBottom: 8,
    marginBottom: 16,
    paddingTop: 8,
  },
  tabCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    paddingVertical: 12,
    width: 75,
    height: 75,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
    position: 'relative',
  },
  tabBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#D30000',
    borderRadius: 8,
    minWidth: 14,
    height: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  tabBadgeText: {
    color: '#ffffff',
    fontSize: 8,
    fontWeight: 'bold',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#8E8E93',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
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
  collegesList: {
    gap: 12,
  },
  collegeRowCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  collegeImgContainer: {
    width: 90,
    height: 70,
    borderRadius: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  collegeImg: {
    width: '100%',
    height: '100%',
  },
  heartCircle: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  collegeInfo: {
    flex: 1,
    marginLeft: 12,
  },
  collegeTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  collegeNameText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1c1c1e',
    maxWidth: '65%',
  },
  topChoiceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBFDF3',
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 4,
  },
  topChoiceText: {
    fontSize: 7.5,
    fontWeight: '800',
    color: '#00CC66',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  locationText: {
    fontSize: 10,
    color: '#8E8E93',
    fontWeight: '500',
  },
  collegeMetaText: {
    fontSize: 9.5,
    color: '#8E8E93',
    fontWeight: '500',
    marginTop: 4,
  },
  streamBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 4,
    marginTop: 6,
  },
  streamBadgeText: {
    fontSize: 8.5,
    fontWeight: '800',
  },
  bookmarkBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  coursesList: {
    gap: 12,
  },
  courseRowCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  courseIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  courseInfo: {
    flex: 1,
    marginLeft: 12,
  },
  courseNameText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  courseUniversityText: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '600',
    marginTop: 2,
  },
  courseMetaText: {
    fontSize: 9.5,
    color: '#8E8E93',
    fontWeight: '500',
    marginTop: 4,
  },
  examsScroll: {
    gap: 12,
    paddingRight: 20,
    paddingBottom: 8,
  },
  examCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    padding: 14,
    width: 100,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  examLogoOuter: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: '#ffffff',
  },
  examLogoBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  examLogoTxt: {
    fontSize: 11,
    fontWeight: '900',
    color: '#0066FF',
  },
  examTitleText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1c1c1e',
    textAlign: 'center',
  },
  examStreamText: {
    fontSize: 8.5,
    color: '#8E8E93',
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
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
