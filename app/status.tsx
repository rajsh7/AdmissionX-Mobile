import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, CheckCircle2, Circle, AlertCircle } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface TimelineStep {
  title: string;
  date: string;
  status: 'completed' | 'active' | 'pending';
}

export default function StatusScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  const timelineSteps: TimelineStep[] = [
    { title: 'Application Submitted', date: '12 May 2024', status: 'completed' },
    { title: 'Document Verification', date: '15 May 2024', status: 'completed' },
    { title: 'Application Under Review', date: '20 May 2024', status: 'active' },
    { title: 'Interview', date: 'Pending', status: 'pending' },
    { title: 'Final Decision', date: 'Pending', status: 'pending' },
  ];

  return (
    <View style={styles.outerContainer}>
      {/* Header (White text on Red background header) */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ChevronLeft size={22} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Application Status</Text>
        <View style={{ width: 34 }} />
      </View>

      {/* Crimson Banner Card */}
      <View style={styles.banner}>
        <View style={styles.logoBadge}>
          <Text style={styles.logoBadgeText}>HU</Text>
        </View>
        <View style={styles.bannerDetails}>
          <Text style={styles.univName}>Harvard University</Text>
          <Text style={styles.courseName}>MSc in Computer Science</Text>
        </View>
      </View>

      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.timelineTitle}>Milestones</Text>

        {/* Timeline representation */}
        <View style={styles.timelineContainer}>
          {timelineSteps.map((step, idx) => {
            const isLast = idx === timelineSteps.length - 1;
            return (
              <View key={idx} style={styles.timelineRow}>
                <View style={styles.timelineIndicatorColumn}>
                  {step.status === 'completed' && (
                    <CheckCircle2 size={22} color="#16a34a" fill="#ffffff" />
                  )}
                  {step.status === 'active' && (
                    <AlertCircle size={22} color="#E50914" fill="#ffffff" />
                  )}
                  {step.status === 'pending' && (
                    <Circle size={22} color="#cbd5e1" fill="#ffffff" />
                  )}
                  {!isLast && (
                    <View 
                      style={[
                        styles.timelineLine, 
                        step.status === 'completed' && styles.completedLine
                      ]} 
                    />
                  )}
                </View>

                <View style={styles.timelineContent}>
                  <Text 
                    style={[
                      styles.stepTitle, 
                      step.status === 'active' && styles.activeStepTitle,
                      step.status === 'pending' && styles.pendingStepTitle
                    ]}
                  >
                    {step.title}
                  </Text>
                  <Text style={styles.stepDate}>{step.date}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Bottom Current Status Box */}
        <View style={styles.statusBox}>
          <Text style={styles.statusBoxLabel}>Current Status</Text>
          <Text style={styles.statusBoxText}>
            Your application is under review by the admissions committee.
          </Text>
        </View>
      </ScrollView>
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
    backgroundColor: '#E50914',
    paddingHorizontal: 16,
    height: 54,
  },
  backBtn: {
    padding: 6,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  banner: {
    backgroundColor: '#E50914',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#7f1d1d',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoBadgeText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  bannerDetails: {
    marginLeft: 16,
    flex: 1,
  },
  univName: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  courseName: {
    color: '#fee2e2',
    fontSize: 13,
    marginTop: 2,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  timelineTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 20,
  },
  timelineContainer: {
    paddingLeft: 8,
    marginBottom: 32,
  },
  timelineRow: {
    flexDirection: 'row',
    minHeight: 64,
  },
  timelineIndicatorColumn: {
    alignItems: 'center',
    width: 24,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#cbd5e1',
    marginVertical: 4,
  },
  completedLine: {
    backgroundColor: '#16a34a',
  },
  timelineContent: {
    marginLeft: 16,
    flex: 1,
    paddingTop: 2,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 2,
  },
  activeStepTitle: {
    color: '#E50914',
  },
  pendingStepTitle: {
    color: '#64748b',
  },
  stepDate: {
    fontSize: 12,
    color: '#64748b',
  },
  statusBox: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fee2e2',
    borderRadius: 16,
    padding: 16,
  },
  statusBoxLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#E50914',
    textTransform: 'uppercase',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  statusBoxText: {
    fontSize: 13,
    color: '#7f1d1d',
    lineHeight: 18,
    fontWeight: '600',
  },
});
