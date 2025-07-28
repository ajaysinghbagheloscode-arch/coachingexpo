import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function CurriculumScreen({ curriculumData }: { curriculumData: any }) {
  const [activeTab, setActiveTab] = useState('All Classes');
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);
  const router = useRouter();

  if (!curriculumData || !curriculumData.subjects || curriculumData.subjects.length === 0) {
    return <Text style={styles.emptyText}>No curriculum available for this course.</Text>;
  }

  const subjects = curriculumData.subjects;

  if (expandedSubject !== null) {
    const subject = subjects.find((s: any) => s.subjectTitle === expandedSubject);
    return (
      <ScrollView contentContainerStyle={styles.section}>
        <Text style={styles.sectionTitle}>{expandedSubject} - Lectures</Text>
        {subject?.lectures.map((lecture: any) => (
          <Pressable
            key={lecture.id}
            onPress={() => {}}
            style={styles.card}
          >
            <View style={styles.cardContent}>
              <View style={styles.icon}>
                <Text style={styles.iconText}>{expandedSubject[0]}</Text>
              </View>
              <View>
                <Text style={styles.lectureTitle}>{lecture.lectureTitle}</Text>
                <Text style={styles.lectureDetails}>
                  {lecture.notes ? 'Notes | ' : ''}
                  {lecture.video ? 'Video | ' : ''}
                  {lecture.assignment ? 'Assignment | ' : ''}
                  {lecture.test ? 'Test' : ''}
                </Text>
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.tabRow}>
        {['All Classes', 'Tests'].map(tab => (
          <Pressable
            key={tab}
            style={[styles.tabButton, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>

      {activeTab === 'All Classes' && (
        <ScrollView contentContainerStyle={styles.section}>
          <Text style={styles.sectionTitle}>Subjects</Text>
          <Text style={styles.sectionSubtitle}>Select your subject and start learning</Text>
          {subjects.map((subject: any) => (
            <Pressable
              key={subject.id}
              onPress={() => setExpandedSubject(subject.subjectTitle)}
              style={styles.card}
            >
              <View style={styles.cardContent}>
                <View style={styles.icon}>
                  <Text style={styles.iconText}>{subject.subjectTitle[0]}</Text>
                </View>
                <View>
                  <Text style={styles.lectureTitle}>{subject.subjectTitle}</Text>
                  <Text style={styles.lectureDetails}>{subject.lectures.length} Lectures</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      )}

      {activeTab === 'Tests' && (
        <View style={styles.testsSection}>
          <Text style={styles.testsTitle}>Tests Coming Soon!</Text>
          <Text style={styles.lectureDetails}>Stay tuned for upcoming tests and assessments.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: '#F1F5F9',
    backgroundColor: '#F8FAFC',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#64748B',
  },
  activeTab: {
    borderBottomWidth: 3,
    borderColor: '#2563EB',
    backgroundColor: '#fff',
  },
  activeTabText: {
    color: '#2563EB',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#F5F9FF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E3E8EF',
    padding: 12,
    marginBottom: 12,
    minHeight: 56,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E9D8FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconText: {
    fontWeight: '700',
    color: '#7C3AED',
  },
  lectureTitle: {
    fontWeight: '700',
    fontSize: 16,
  },
  lectureDetails: {
    fontSize: 13,
    color: '#6B7280',
  },
  testsSection: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  testsTitle: {
    fontWeight: '700',
    fontSize: 18,
    color: '#7C3AED',
    marginBottom: 12,
  },
  emptyText: {
    padding: 16,
    fontSize: 16,
    textAlign: 'center',
    color: '#6B7280',
  },
});
