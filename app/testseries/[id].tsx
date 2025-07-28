import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { testSeriesAPI, TestSeries, TestSeriesTest } from '../../services/api';

const TAGS = [
  { label: 'Mathematics', color: '#3B82F6', bg: '#EFF6FF' },
  { label: 'Advanced', color: '#22C55E', bg: '#ECFDF5' },
  { label: 'Grade 11', color: '#F59E42', bg: '#FFFBEB' },
];

export default function TestSeriesDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [testSeries, setTestSeries] = useState<TestSeries | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    testSeriesAPI
      .getById(String(id))
      .then((data) => {
        setTestSeries(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load test series');
        setLoading(false);
      });
  }, [id]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {loading ? (
          <View style={styles.loadingCard}>
            <View style={styles.loadingBarShort} />
            <View style={styles.loadingBarMedium} />
            <View style={styles.loadingBarLong} />
            <ActivityIndicator size="large" color="#2563EB" style={{ marginTop: 16 }} />
          </View>
        ) : error ? (
          <Text style={{ color: 'red' }}>{error}</Text>
        ) : testSeries ? (
          <>
            <Text style={styles.title}>{testSeries.title}</Text>
            <View style={styles.tagRow}>
              {TAGS.map((tag) => (
                <View key={tag.label} style={[styles.tag, { backgroundColor: tag.bg }]}> 
                  <Text style={[styles.tagText, { color: tag.color }]}>{tag.label}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.description}>{testSeries.description}</Text>
            <Text style={styles.sectionTitle}>Tests</Text>
            {testSeries.tests && testSeries.tests.length > 0 ? (
              testSeries.tests.map((test: TestSeriesTest, idx: number) => (
                <View key={test._id || idx} style={styles.testCard}>
                  <View style={styles.testHeader}>
                    <View>
                      <Text style={styles.testTitle}>{test.testTitle}</Text>
                      <Text style={styles.testDesc}>{test.testDescription}</Text>
                    </View>
                    <Pressable
                      onPress={() =>
                        router.push({
                          pathname: '/testseries/attempt/[attemptId]' as any,
                          params: {
                            attemptId: test._id,
                            title: test.testTitle,
                            test: JSON.stringify(test),
                          },
                        })
                      }
                      style={styles.attemptButton}
                    >
                      <Text style={styles.attemptButtonText}>Attempt Quiz</Text>
                    </Pressable>
                  </View>
                  <View style={styles.testMetaRow}>
                    <Text style={[styles.testMeta, { color: '#2563EB' }]}>Questions: {test.noOfQuestions}</Text>
                    <Text style={[styles.testMeta, { color: '#EF4444' }]}>Marks: {test.totalMarks}</Text>
                    <Text style={[styles.testMeta, { color: '#22C55E' }]}>Duration: {test.totalDuration} min</Text>
                  </View>
                </View>
              ))
            ) : (
              <Text style={{ color: '#6B7280' }}>No tests available for this series.</Text>
            )}
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 16 },
  loadingCard: {
    width: '100%',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F3F4F6',
    padding: 20,
    opacity: 0.7,
  },
  loadingBarShort: {
    width: '60%',
    height: 28,
    backgroundColor: '#E5E7EB',
    borderRadius: 8,
    marginBottom: 12,
  },
  loadingBarMedium: {
    width: '40%',
    height: 18,
    backgroundColor: '#E5E7EB',
    borderRadius: 8,
    marginBottom: 12,
  },
  loadingBarLong: {
    width: '80%',
    height: 18,
    backgroundColor: '#E5E7EB',
    borderRadius: 8,
    marginBottom: 12,
  },
  title: {
    fontWeight: '700',
    fontSize: 24,
    marginBottom: 12,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  tag: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    fontWeight: '700',
    fontSize: 13,
  },
  description: {
    color: '#6B7280',
    fontSize: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#18181B',
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 8,
  },
  testCard: {
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    backgroundColor: '#fff',
    padding: 12,
  },
  testHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  testTitle: {
    fontWeight: '700',
    fontSize: 16,
  },
  testDesc: {
    color: '#6B7280',
    fontSize: 13,
  },
  attemptButton: {
    backgroundColor: '#2563EB',
    borderRadius: 8,
    paddingHorizontal: 18,
    height: 40,
    justifyContent: 'center',
  },
  attemptButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  testMetaRow: {
    flexDirection: 'row',
    gap: 12,
  },
  testMeta: {
    fontWeight: '700',
  },
});
