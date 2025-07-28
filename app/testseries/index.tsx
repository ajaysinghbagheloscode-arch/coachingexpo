import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import TestSeriesCard from '@/components/TestSeriesCard';
import { testSeriesAPI, TestSeries } from '../../services/api';

export default function TestSeriesScreen() {
  const router = useRouter();
  const [testSeries, setTestSeries] = useState<TestSeries[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    testSeriesAPI
      .getAll()
      .then((data) => {
        setTestSeries(data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message || 'Failed to fetch test series');
        setTestSeries([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerRow}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#18181B" />
        </Pressable>
        <Text style={styles.headerTitle}>Test Series</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.searchRow}>
        <Ionicons name="search" size={20} color="#6B7280" style={styles.searchIcon} />
        <TextInput
          placeholder="Search test series"
          placeholderTextColor="#9CA3AF"
          style={styles.searchInput}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {loading ? (
          <View style={{ gap: 16 }}>
            {[...Array(3)].map((_, idx) => (
              <View key={idx} style={styles.loaderCard}>
                <View style={styles.loaderLine1} />
                <View style={styles.loaderLine2} />
                <View style={styles.loaderLine3} />
                <ActivityIndicator size="small" color="#2563EB" style={{ marginTop: 8 }} />
              </View>
            ))}
          </View>
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : (
          <>
            <Text style={styles.countText}>{testSeries.length} test series available</Text>
            <View style={{ gap: 16 }}>
              {testSeries.map((item, idx) => (
                <Pressable
                  key={item._id || idx}
                  onPress={() => router.push({ pathname: '/testseries/[id]', params: { id: item._id } })}
                >
                  <TestSeriesCard {...item} />
                </Pressable>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerRow: {
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '900',
    color: '#18181B',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    backgroundColor: 'transparent',
    borderColor: '#E5E7EB',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
    fontSize: 14,
    color: '#111827',
  },
  searchIcon: {
    position: 'absolute',
    left: 28,
    zIndex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  loaderCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F3F4F6',
    padding: 16,
    marginBottom: 8,
    opacity: 0.7,
  },
  loaderLine1: {
    width: '60%',
    height: 22,
    backgroundColor: '#E5E7EB',
    borderRadius: 6,
    marginBottom: 10,
  },
  loaderLine2: {
    width: '40%',
    height: 16,
    backgroundColor: '#E5E7EB',
    borderRadius: 6,
    marginBottom: 10,
  },
  loaderLine3: {
    width: '80%',
    height: 16,
    backgroundColor: '#E5E7EB',
    borderRadius: 6,
    marginBottom: 10,
  },
  errorText: {
    color: 'red',
    fontSize: 16,
    marginTop: 12,
  },
  countText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 16,
  },
});
