import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Platform,
} from 'react-native';
import Swiper from 'react-native-swiper';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

import BatchCard from '@/components/BatchCard';
import RecommendationCard from '@/components/RecommedationCard';
import VideoCard from '@/components/Videocard';
import ReviewCard from '@/components/ReviewCard';
import { videos, reviews, slides } from '../../constants/data';
import { fetchBatches, Batch, testSeriesAPI, TestSeries } from '../../services/api';

export default function MorningDashboard() {
  const router = useRouter();
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [testSeries, setTestSeries] = useState<TestSeries[]>([]);
  const [tsLoading, setTSLoading] = useState<boolean>(true);
  const [tsError, setTSError] = useState<string | null>(null);

  useEffect(() => {
    fetchBatches()
      .then(setBatches)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    testSeriesAPI.getAll()
      .then(setTestSeries)
      .catch(err => setTSError(err.message))
      .finally(() => setTSLoading(false));
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color="#6B7280" />
          <TextInput
            placeholder="Search something"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
          />
        </View>
        <TouchableOpacity style={styles.bellButton}>
          <Ionicons name="notifications-outline" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView>
        {/* Swiper */}
        <View style={styles.swiperWrapper}>
          <Swiper autoplay loop showsPagination dotColor="#D1D5DB" activeDotColor="#2563EB">
            {slides.map(({ greeting, name, subtitle, Svg, emoji }, i) => (
              <LinearGradient
                key={i}
                colors={['#DEF1FF', '#FFFEE2']}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 0 }}
                style={styles.slide}
              >
                <View style={styles.slideContent}>
                  <View>
                    <Text style={styles.slideTitle}>{greeting} <Text>{emoji}</Text></Text>
                    <Text style={styles.slideTitle}>{name}</Text>
                    <Text style={styles.slideSubtitle}>{subtitle}</Text>
                  </View>
                 <Svg/>
                </View>
              </LinearGradient>
            ))}
          </Swiper>
        </View>

        {/* Explore Batches */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Explore Batches</Text>
            <TouchableOpacity>
              <Text style={styles.sectionLink}>See All</Text>
            </TouchableOpacity>
          </View>
          {loading ? (
            <ActivityIndicator />
          ) : error ? (
            <Text style={styles.error}>{error}</Text>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.horizontalList}>
                {batches.map(batch => (
                  <Pressable key={batch._id}>
                    <BatchCard batch={batch} />
                  </Pressable>
                ))}
              </View>
            </ScrollView>
          )}
        </View>

        {/* Test Series */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended Test Series</Text>
            <TouchableOpacity onPress={() => router.navigate('/testseries' as any)}>
              <Text style={styles.sectionLink}>See All</Text>
            </TouchableOpacity>
          </View>
          {tsLoading ? (
            <ActivityIndicator />
          ) : tsError ? (
            <Text style={styles.error}>{tsError}</Text>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.horizontalList}>
                {testSeries.map(series => (
                  <RecommendationCard key={series._id} series={series} />
                ))}
              </View>
            </ScrollView>
          )}
        </View>

        {/* Video Lectures */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Video Lectures</Text>
            <TouchableOpacity>
              <Text style={styles.sectionLink}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.horizontalList}>
              {videos.map((video, idx) => (
                <VideoCard key={video.name + idx} video={video} />
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Review Swiper */}
        <View style={styles.reviewSection}>
          <Text style={styles.reviewTitle}>
            Why Customers Love{'\n'}OS Code Coaching™
          </Text>
          <View style={{ height: 220 }}>
            <Swiper autoplay loop showsPagination={false}>
              {reviews.map((review, idx) => (
                <ReviewCard key={review.name + idx} review={review} />
              ))}
            </Swiper>
          </View>
          <TouchableOpacity style={styles.reviewButton}>
            <Text style={{ color: '#18181B' }}>READ ALL REVIEWS</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 12,
    flex: 1,
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 40,
    paddingHorizontal: 8,
    fontSize: 16,
    color: '#111827',
  },
  bellButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#60A5FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  swiperWrapper: {
    height: 200,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  slide: {
    flex: 1,
    borderRadius: 30,
    padding: 20,
    marginHorizontal: 4,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  slideContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  slideTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#18181B',
  },
  slideSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 8,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#18181B',
  },
  sectionLink: {
    fontSize: 14,
    color: '#2563EB',
  },
  horizontalList: {
    flexDirection: 'row',
    gap: 12,
  },
  error: {
    color: 'red',
  },
  reviewSection: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    alignItems: 'center',
    backgroundColor: '#F5F7FF',
  },
  reviewTitle: {
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 16,
    color: '#18181B',
  },
  reviewButton: {
    marginTop: 24,
    borderColor: '#2563EB',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 24,
    backgroundColor: '#fff',
  },
});
