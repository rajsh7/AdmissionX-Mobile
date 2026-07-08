import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Alert, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { 
  ChevronLeft, ChevronRight, Calendar, SlidersHorizontal, 
  Folder, Clock, FileText, CheckCircle, XCircle, ArrowUpDown, X, Check
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as SecureStore from 'expo-secure-store';

export default function MyApplicationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState<'latest' | 'oldest' | 'alphabetical'>('latest');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [applications, setApplications] = useState<any[]>([]);

  const filterTabs = ['All', 'In Progress', 'Submitted', 'Under Review', 'Offer Received', 'Rejected'];

  const staticApplications = [
    {
      id: '1',
      course: 'B.Tech in Computer Science',
      university: 'IIT Delhi',
      date: '10 May 2024',
      appId: 'ADX12345',
      status: 'Under Review',
      statusColor: '#0066FF',
      statusBg: '#EBF3FF',
      logo: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=100&q=80',
      logoTxt: 'IIT DELHI'
    },
    {
      id: '2',
      course: 'BBA in Finance',
      university: 'Christ University, Bangalore',
      date: '08 May 2024',
      appId: 'ADX12344',
      status: 'In Progress',
      statusColor: '#FF9500',
      statusBg: '#FFF9F0',
      logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=100&q=80',
      logoTxt: 'CHRIST\nUNIVERSITY'
    },
    {
      id: '3',
      course: 'MBA in Business Analytics',
      university: 'Amity University, Noida',
      date: '02 May 2024',
      appId: 'ADX12343',
      status: 'Offer Received',
      statusColor: '#00CC66',
      statusBg: '#EBFDF3',
      logo: 'https://images.unsplash.com/photo-1605902811132-2d473517f9ab?w=100&q=80',
      logoTxt: 'AMITY\nUNIVERSITY'
    },
    {
      id: '4',
      course: 'B.A. (Hons.) Economics',
      university: 'Jamia Millia Islamia, New Delhi',
      date: '25 Apr 2024',
      appId: 'ADX12342',
      status: 'Rejected',
      statusColor: '#EF4444',
      statusBg: '#FFF5F5',
      logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=100&q=80',
      logoTxt: 'JMI\nNEW DELHI'
    }
  ];

  // Load user applications from SecureStore on mount
  useEffect(() => {
    const loadApplications = async () => {
      try {
        const stored = await SecureStore.getItemAsync('adx_applications');
        const customApps = stored ? JSON.parse(stored) : [];
        setApplications([...customApps, ...staticApplications]);
      } catch (err) {
        console.error('Failed to load applications:', err);
        setApplications(staticApplications);
      }
    };
    loadApplications();
  }, []);

  // Compute dynamic stats based on all active applications
  const totalCount = applications.length;
  const inProgressCount = applications.filter(a => a.status === 'In Progress').length;
  const underReviewCount = applications.filter(a => a.status === 'Under Review').length;
  const offerReceivedCount = applications.filter(a => a.status === 'Offer Received' || a.status === 'Submitted').length;

  const stats = [
    { label: 'Total\nApplications', count: totalCount, icon: Folder, color: '#D30000', bg: '#FFF2F2' },
    { label: 'In Progress', count: inProgressCount, icon: Clock, color: '#FF9500', bg: '#FFF9F0' },
    { label: 'Under Review', count: underReviewCount, icon: FileText, color: '#0066FF', bg: '#EBF3FF' },
    { label: 'Offer Received', count: offerReceivedCount, icon: CheckCircle, color: '#00CC66', bg: '#EBFDF3' }
  ];

  const filteredApplications = applications.filter(app => {
    if (selectedFilter === 'All') return true;
    return app.status === selectedFilter;
  });

  const sortedApplications = [...filteredApplications].sort((a, b) => {
    if (sortOrder === 'latest') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    } else if (sortOrder === 'oldest') {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    } else {
      return a.university.localeCompare(b.university);
    }
  });

  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* Navigation Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ChevronLeft size={24} color="#1c1c1e" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>My Applications</Text>
          <Text style={styles.headerSubtitle}>Track and manage your applications</Text>
        </View>
      </View>

      {/* Categories Tabs Row */}
      <View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContainer}
        >
          {filterTabs.map((tab) => {
            const isActive = selectedFilter === tab;
            return (
              <TouchableOpacity 
                key={tab} 
                style={styles.tabBtn}
                onPress={() => setSelectedFilter(tab)}
              >
                <Text style={[styles.tabBtnText, isActive && styles.tabBtnTextActive]}>
                  {tab}
                </Text>
                {isActive && <View style={styles.tabIndicator} />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView 
        style={styles.content}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Application Overview Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Application Overview</Text>
            <TouchableOpacity style={styles.dropdownBtn} onPress={() => Alert.alert('Filter', 'Select Date Range')}>
              <Text style={styles.dropdownBtnText}>This Year</Text>
              <ChevronRight size={10} color="#8E8E93" style={{ transform: [{ rotate: '90deg' }] }} />
            </TouchableOpacity>
          </View>

          {/* 4 Stats Cards */}
          <View style={styles.statsRow}>
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <View key={index} style={styles.statCard}>
                  <View style={[styles.statIconCircle, { backgroundColor: stat.bg }]}>
                    <Icon size={16} color={stat.color} />
                  </View>
                  <Text style={styles.statCount}>{stat.count}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Your Applications Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Applications</Text>
            <TouchableOpacity style={styles.sortBtn} onPress={() => setIsSortOpen(true)}>
              <SlidersHorizontal size={12} color="#8E8E93" style={{ marginRight: 6 }} />
              <Text style={styles.sortBtnText}>Sort by: {sortOrder.charAt(0).toUpperCase() + sortOrder.slice(1)}</Text>
              <ChevronRight size={10} color="#8E8E93" style={{ transform: [{ rotate: '90deg' }], marginLeft: 2 }} />
            </TouchableOpacity>
          </View>

          {/* List of applications */}
          <View style={styles.applicationsList}>
            {sortedApplications.length > 0 ? (
              sortedApplications.map((app) => (
                <TouchableOpacity 
                  key={app.id} 
                  style={styles.appCard}
                  activeOpacity={0.95}
                  onPress={() => router.push({ pathname: '/status', params: { id: app.id } })}
                >
                  {/* Left College Logo Container */}
                  <View style={styles.logoSquare}>
                    <Image source={{ uri: app.logo }} style={styles.logoImg} />
                    <Text style={styles.logoText}>{app.logoTxt}</Text>
                  </View>

                  {/* Center Details */}
                  <View style={styles.appDetails}>
                    <Text style={styles.courseNameText} numberOfLines={1}>{app.course}</Text>
                    <Text style={styles.univNameText} numberOfLines={1}>{app.university}</Text>
                    
                    <View style={styles.dateIdRow}>
                      <Calendar size={9} color="#8E8E93" style={{ marginRight: 3 }} />
                      <Text style={styles.dateIdText}>Applied: {app.date} • ID: {app.appId}</Text>
                    </View>

                    {/* Status badge pill */}
                    <View style={[styles.statusBadge, { backgroundColor: app.statusBg }]}>
                      <Text style={[styles.statusBadgeText, { color: app.statusColor }]}>{app.status}</Text>
                    </View>
                  </View>

                  {/* Right Chevron */}
                  <ChevronRight size={16} color="#C7C7CC" />
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.emptyContainer}>
                <FileText size={48} color="#E2E8F0" style={{ marginBottom: 12 }} />
                <Text style={styles.emptyTitle}>No Applications</Text>
                <Text style={styles.emptySubtitle}>There are no applications listed under this filter.</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Sort Bottom Sheet Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isSortOpen}
        onRequestClose={() => setIsSortOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setIsSortOpen(false)} 
          />
          <View style={styles.modalContent}>
            <View style={styles.sheetHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Sort Applications</Text>
              <TouchableOpacity onPress={() => setIsSortOpen(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <View style={{ padding: 24, gap: 16 }}>
              {[
                { label: 'Latest Applied', value: 'latest' },
                { label: 'Oldest Applied', value: 'oldest' },
                { label: 'University (A-Z)', value: 'alphabetical' }
              ].map(opt => (
                <TouchableOpacity 
                  key={opt.value} 
                  style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#f1f5f9', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                  onPress={() => {
                    setSortOrder(opt.value as any);
                    setIsSortOpen(false);
                  }}
                >
                  <Text style={{ fontSize: 14, color: sortOrder === opt.value ? '#D30000' : '#334155', fontWeight: sortOrder === opt.value ? 'bold' : 'normal' }}>{opt.label}</Text>
                  {sortOrder === opt.value && <Check size={16} color="#D30000" />}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  backBtn: {
    padding: 6,
    marginRight: 10,
  },
  headerTitleContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1c1c1e',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
    marginTop: 2,
  },
  tabsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  tabBtn: {
    alignItems: 'center',
    position: 'relative',
    paddingBottom: 4,
  },
  tabBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8E8E93',
  },
  tabBtnTextActive: {
    color: '#D30000',
    fontWeight: '800',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: -14,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#D30000',
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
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
    fontSize: 15,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  dropdownBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    gap: 4,
  },
  dropdownBtnText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    paddingVertical: 12,
    paddingHorizontal: 4,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.01,
    shadowRadius: 4,
    elevation: 2,
  },
  statIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statCount: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  statLabel: {
    fontSize: 8.5,
    color: '#8E8E93',
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
    lineHeight: 11,
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: '#ffffff',
  },
  sortBtnText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
  },
  applicationsList: {
    gap: 12,
  },
  appCard: {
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
  logoSquare: {
    width: 64,
    height: 64,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
  logoImg: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  logoText: {
    fontSize: 7,
    fontWeight: '800',
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 9,
  },
  appDetails: {
    flex: 1,
    marginLeft: 14,
  },
  courseNameText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  univNameText: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '600',
    marginTop: 2,
  },
  dateIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  dateIdText: {
    fontSize: 9.5,
    color: '#8E8E93',
    fontWeight: '500',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 6,
    marginTop: 6,
  },
  statusBadgeText: {
    fontSize: 9,
    fontWeight: '800',
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1c1c1e',
  },
  emptySubtitle: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '500',
    marginTop: 4,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    paddingBottom: 24,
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
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
  },
});
