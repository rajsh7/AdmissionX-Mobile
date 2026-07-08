import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert, ActivityIndicator, Share, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, Share2, Heart } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import api from '../services/api';

const getCourseFee = (courseName: string, overallFees: string) => {
  const name = courseName.toLowerCase();
  if (name.includes('b.tech') || name.includes('btech')) return '₹ 1.85L / yr';
  if (name.includes('m.tech') || name.includes('mtech')) return '₹ 1.40L / yr';
  if (name.includes('mba') || name.includes('pgdm')) return '₹ 2.80L / yr';
  if (name.includes('bba')) return '₹ 1.15L / yr';
  if (name.includes('bca')) return '₹ 95,000 / yr';
  if (name.includes('mca')) return '₹ 1.10L / yr';
  if (name.includes('b.sc') || name.includes('bsc')) return '₹ 80,000 / yr';
  if (name.includes('mbbs')) return '₹ 12.0L / yr';
  if (name.includes('phd') || name.includes('ph.d')) return '₹ 75,000 / yr';
  
  if (overallFees) {
    return `${overallFees.split('-')[0].trim()} / yr`;
  }
  return '₹ 1.25L / yr';
};

const getCourseDuration = (courseName: string) => {
  const name = courseName.toLowerCase();
  if (name.includes('b.tech') || name.includes('btech') || name.includes('b.e.')) return '4 Years';
  if (name.includes('mbbs')) return '5.5 Years';
  if (name.includes('bba') || name.includes('bca') || name.includes('b.sc') || name.includes('bsc') || name.includes('b.com') || name.includes('bcom') || name.includes('ba ')) return '3 Years';
  if (name.includes('mba') || name.includes('mca') || name.includes('m.tech') || name.includes('mtech') || name.includes('m.sc') || name.includes('msc') || name.includes('ma ')) return '2 Years';
  return '3 Years';
};

export default function DetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState<'Overview' | 'Courses' | 'Admissions' | 'Scholarships'>('Overview');

  const universities: Record<string, {
    name: string;
    initials: string;
    color: string;
    city: string;
    country: string;
    ranking: string;
    established: string;
    type: string;
    students: string;
    desc: string;
    image: string;
    courses: string[];
  }> = {
    '1': {
      name: 'IIT Delhi',
      initials: 'IITD',
      color: '#c2410c',
      city: 'New Delhi',
      country: 'India',
      ranking: '#2 NIRF Ranking',
      established: '1961',
      type: 'Public',
      students: '12,000+',
      desc: 'Indian Institute of Technology Delhi is a public technical and research university located in New Delhi, India. It is one of the oldest Indian Institutes of Technology, designated as an Institute of Eminence.',
      image: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=500&q=80',
      courses: ['B.Tech in Computer Science', 'B.Tech in Electrical Eng', 'M.Tech in VLSI', 'MBA in Management']
    },
    'rec-1': {
      name: 'IIT Delhi',
      initials: 'IITD',
      color: '#c2410c',
      city: 'New Delhi',
      country: 'India',
      ranking: '#2 NIRF Ranking',
      established: '1961',
      type: 'Public',
      students: '12,000+',
      desc: 'Indian Institute of Technology Delhi is a public technical and research university located in New Delhi, India. It is one of the oldest Indian Institutes of Technology, designated as an Institute of Eminence.',
      image: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=500&q=80',
      courses: ['B.Tech in Computer Science', 'B.Tech in Electrical Eng', 'M.Tech in VLSI', 'MBA in Management']
    },
    '2': {
      name: 'BITS Pilani',
      initials: 'BITS',
      color: '#0f766e',
      city: 'Pilani, Rajasthan',
      country: 'India',
      ranking: '#4 NIRF Ranking',
      established: '1964',
      type: 'Private',
      students: '16,000+',
      desc: 'Birla Institute of Technology & Science, Pilani is a private deemed university focused primarily on higher education and research in engineering and sciences, with multiple campuses across India.',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=500&q=80',
      courses: ['B.Tech in Computer Science', 'B.Tech in Mechanical Eng', 'M.Sc in Chemistry', 'MBA in Finance']
    },
    'rec-2': {
      name: 'BITS Pilani',
      initials: 'BITS',
      color: '#0f766e',
      city: 'Pilani, Rajasthan',
      country: 'India',
      ranking: '#4 NIRF Ranking',
      established: '1964',
      type: 'Private',
      students: '16,000+',
      desc: 'Birla Institute of Technology & Science, Pilani is a private deemed university focused primarily on higher education and research in engineering and sciences, with multiple campuses across India.',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=500&q=80',
      courses: ['B.Tech in Computer Science', 'B.Tech in Mechanical Eng', 'M.Sc in Chemistry', 'MBA in Finance']
    },
    '3': {
      name: 'VIT Vellore',
      initials: 'VIT',
      color: '#1d4ed8',
      city: 'Vellore, Tamil Nadu',
      country: 'India',
      ranking: '#11 NIRF Ranking',
      established: '1984',
      type: 'Private',
      students: '35,000+',
      desc: 'Vellore Institute of Technology is a private research university located in Vellore, Tamil Nadu, India. Founded in 1984, VIT has since emerged as one of the premier private engineering institutions.',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&q=80',
      courses: ['B.Tech in Computer Science', 'B.Tech in Information Tech', 'B.Tech in ECE', 'MCA in Software Engineering']
    },
    '4': {
      name: 'Amity University',
      initials: 'AMITY',
      color: '#b45309',
      city: 'Noida, Uttar Pradesh',
      country: 'India',
      ranking: '#35 NIRF Ranking',
      established: '2005',
      type: 'Private',
      students: '45,000+',
      desc: 'Amity University Noida is a private research university located in Noida, Uttar Pradesh, India. It was established in 2005 and is recognized by the UGC, NAAC accredited with A+ grade.',
      image: 'https://images.unsplash.com/photo-1605902811132-2d473517f9ab?w=500&q=80',
      courses: ['B.Tech in Computer Science', 'BBA General', 'MBA Business Analytics', 'BCA Mobile Applications']
    },
    '5': {
      name: 'Christ University',
      initials: 'CU',
      color: '#6d28d9',
      city: 'Bangalore, Karnataka',
      country: 'India',
      ranking: '#60 NIRF Ranking',
      established: '1969',
      type: 'Private (Deemed)',
      students: '25,000+',
      desc: 'Christ University is a private deemed university in Bangalore, Karnataka, India. Founded in 1969 as Christ College, it was the first college in Karnataka to be accredited by NAAC.',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=300&q=80',
      courses: ['BBA in Finance', 'B.Com Honours', 'MBA in HR Management', 'BCA Mobile Technology']
    }
  };

  const fallbackUniv = universities[id || '1'] || universities['1'];
  const [univ, setUniv] = useState<any>(fallbackUniv);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;

    // Sync the correct local fallback details to the state instantly so it renders with 0 latency
    const localFallback = universities[id] || universities['1'];
    setUniv(localFallback);

    const fetchUnivDetails = async () => {
      setLoading(true);
      try {
        // Remove 'rec-' prefix if navigating from home screen recommendations
        const queryId = id.startsWith('rec-') ? id.replace('rec-', '') : id;
        const res = await api.get(`/colleges/${queryId}`);
        if (res.data) {
          setUniv(res.data);
        }
      } catch (err) {
        console.warn('Failed to fetch college details from database, using offline fallback:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUnivDetails();
  }, [id]);

  const handleShare = async () => {
    try {
      await Share.share({
        title: univ?.name,
        message: `Check out ${univ?.name || 'this college'} on AdmissionX! Get detailed information on courses, placement packages, student reviews and fees structure: https://admissionx.com/colleges/${univ?.id || id}`,
      });
    } catch (error: any) {
      Alert.alert('Share Error', error.message);
    }
  };

  const handleApply = () => {
    router.push({
      pathname: '/payment',
      params: { 
        univId: univ.id || id,
        univName: univ.name,
        courseName: Array.isArray(univ.courses) && univ.courses.length > 0 ? univ.courses[0] : 'B.Tech in Computer Science'
      }
    });
  };

  const getBannerImage = () => {
    if (univ.image) {
      return univ.image.startsWith('http') ? univ.image : `https://admissionx.com${univ.image}`;
    }
    return 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&q=80';
  };

  return (
    <View style={styles.outerContainer}>
      <ScrollView 
        style={styles.container} 
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Banner Image representation */}
        <View style={styles.bannerVisual}>
          <Image 
            source={{ uri: getBannerImage() }} 
            style={styles.bannerImage}
            resizeMode="cover"
          />
          <View style={styles.bannerOverlay} />
          
          {/* Header Buttons inside banner */}
          <View style={[styles.floatingHeader, { paddingTop: insets.top + 10 }]}>
            <TouchableOpacity style={styles.headerBtn} onPress={() => router.back()}>
              <ChevronLeft size={22} color="#ffffff" />
            </TouchableOpacity>
            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.headerBtn} onPress={handleShare}>
                <Share2 size={20} color="#ffffff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerBtn} onPress={() => setLiked(!liked)}>
                <Heart size={20} color={liked ? '#E50914' : '#ffffff'} fill={liked ? '#E50914' : 'transparent'} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Details Details Details */}
        <View style={styles.detailsContent}>
          <Text style={styles.univName}>{univ.name}</Text>
          <Text style={styles.univLoc}>{univ.country} • {univ.city}</Text>
          <Text style={styles.univRank}>{univ.ranking}</Text>

          {/* Horizonal Tab buttons list */}
          <View style={styles.tabsRow}>
            {['Overview', 'Courses', 'Admissions', 'Scholarships'].map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <TouchableOpacity 
                  key={tab} 
                  style={[styles.tabBtn, isSelected && styles.selectedTabBtn]}
                  onPress={() => setActiveTab(tab as any)}
                >
                  <Text style={[styles.tabBtnText, isSelected && styles.selectedTabBtnText]}>
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Tab Content */}
          {activeTab === 'Overview' && (
            <View>
              <Text style={styles.descText}>{univ.desc}</Text>

              {/* Stats Grid */}
              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>Established</Text>
                  <Text style={styles.statVal}>{univ.established}</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>Type</Text>
                  <Text style={styles.statVal}>{univ.type}</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>Students</Text>
                  <Text style={styles.statVal}>{univ.students}</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>Location</Text>
                  <Text style={styles.statVal}>{univ.city}</Text>
                </View>
              </View>

              {/* Popular Courses */}
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Popular Courses</Text>
                <TouchableOpacity onPress={() => setActiveTab('Courses')}>
                  <Text style={styles.viewAllText}>View all</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.coursesGrid}>
                {(Array.isArray(univ.courses) ? univ.courses : []).map((course: string, idx: number) => (
                  <View key={idx} style={styles.courseTag}>
                    <Text style={styles.courseTagText}>📚 {course}</Text>
                    <Text style={styles.courseTagSub}>UG, PG Degrees</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {activeTab === 'Courses' && (
            <View>
              <Text style={[styles.descText, { marginBottom: 16, fontWeight: '600', color: '#1e293b' }]}>Offered Courses & Streams:</Text>
              {(Array.isArray(univ.courses) ? univ.courses : []).map((course: string, idx: number) => {
                const fee = getCourseFee(course, univ.fees);
                const duration = getCourseDuration(course);
                return (
                  <View key={idx} style={styles.courseItemCard}>
                    <View style={styles.courseItemHeader}>
                      <Text style={styles.courseItemTitle}>{course}</Text>
                      <Text style={styles.courseItemFee}>{fee}</Text>
                    </View>
                    <View style={styles.courseItemFooter}>
                      <Text style={styles.courseItemMeta}>⏳ Duration: {duration}</Text>
                      <Text style={styles.courseItemMeta}>🎓 Eligibility: 10+2 with 50%</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          )}

          {activeTab === 'Admissions' && (
            <View>
              <Text style={styles.descText}>Admissions for academic year 2026-2027 are currently open. Contact the Admissions helpline or register via email for counseling:</Text>
              
              <View style={styles.contactCard}>
                <View style={styles.contactRow}>
                  <Text style={styles.contactLabel}>📧 Email ID</Text>
                  <Text style={styles.contactValue}>{univ.email || 'admissions@university.edu.in'}</Text>
                </View>
                <View style={styles.contactRow}>
                  <Text style={styles.contactLabel}>📞 Phone No.</Text>
                  <Text style={styles.contactValue}>{univ.phone || '+91-11-49000000'}</Text>
                </View>
                <View style={styles.contactRow}>
                  <Text style={styles.contactLabel}>🟢 Status</Text>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusBadgeText}>Applications Open</Text>
                  </View>
                </View>
              </View>
            </View>
          )}

          {activeTab === 'Scholarships' && (
            <View>
              <Text style={styles.descText}>Deserving candidates from low-income groups or meritorious students with &gt;90% aggregate in national examinations are eligible for up to 100% tuition fee waivers.</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Footer Fixed Button */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
          <Text style={styles.applyButtonText}>Apply Now</Text>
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
  },
  bannerVisual: {
    height: 220,
    position: 'relative',
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  floatingHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    zIndex: 10,
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  bannerTextOverlay: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerInitials: {
    color: '#ffffff',
    fontSize: 56,
    fontWeight: 'bold',
    opacity: 0.9,
  },
  detailsContent: {
    padding: 20,
  },
  univName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 6,
  },
  univLoc: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
  },
  univRank: {
    fontSize: 13,
    color: '#E50914',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    marginBottom: 20,
    justifyContent: 'space-between',
  },
  tabBtn: {
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  selectedTabBtn: {
    borderBottomColor: '#E50914',
  },
  tabBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
  },
  selectedTabBtnText: {
    color: '#E50914',
  },
  descText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 22,
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statBox: {
    width: '47%',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 12,
  },
  statLabel: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '500',
    marginBottom: 4,
  },
  statVal: {
    fontSize: 14,
    color: '#0f172a',
    fontWeight: 'bold',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  viewAllText: {
    fontSize: 12,
    color: '#E50914',
    fontWeight: '600',
  },
  coursesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  courseTag: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 12,
  },
  courseTagText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 4,
  },
  courseTagSub: {
    fontSize: 10,
    color: '#64748b',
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
  applyButton: {
    backgroundColor: '#E50914',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  applyButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  courseListRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 8,
  },
  courseBullet: {
    fontSize: 16,
    color: '#E50914',
    marginRight: 8,
  },
  courseListText: {
    fontSize: 14,
    color: '#475569',
  },
  contactCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 16,
    marginTop: 16,
    gap: 12,
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  contactLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
    flexShrink: 0,
  },
  contactValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#334155',
    flexShrink: 1,
    textAlign: 'right',
  },
  statusBadge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusBadgeText: {
    color: '#16a34a',
    fontSize: 11,
    fontWeight: 'bold',
  },
  courseItemCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 16,
    marginBottom: 12,
  },
  courseItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  courseItemTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
    flex: 1,
  },
  courseItemFee: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#D30000',
  },
  courseItemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 8,
  },
  courseItemMeta: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '500',
  },
});
