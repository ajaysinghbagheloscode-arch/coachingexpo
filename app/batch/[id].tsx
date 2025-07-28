import { useLocalSearchParams } from 'expo-router';
import { View, Text, ScrollView, StyleSheet, Image, Pressable, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { FontAwesome, Feather, MaterialIcons } from '@expo/vector-icons';

import ScheduleGrid from '@/components/ScheduleGrid';
import Instructor from '@/components/Instructor';
import WhatYouGet from '@/components/WhatYouGet';
import FAQAccordion from '@/components/FAQAccordion';
import CurriculumScreen from '@/components/Curriculum';
import { fetchBatches, Batch, fetchCourseCurriculum } from '../../services/api';

const { width } = Dimensions.get('window');
const ABOUT_PREVIEW_LENGTH = 400;

export default function BatchDetails() {
  const { id } = useLocalSearchParams();
  const [batch, setBatch] = useState<Batch | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState('about');
  const [showFullAbout, setShowFullAbout] = useState(false);
  const insets = useSafeAreaInsets();

  const [curriculumData, setCurriculumData] = useState<any>(null);
  const [curriculumLoading, setCurriculumLoading] = useState(false);
  const [curriculumError, setCurriculumError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchBatches()
      .then((data) => {
        const found = data.find((b: Batch) => b._id === id);
        setBatch(found || null);
        setError(null);
      })
      .catch((err) => {
        setError(err.message || 'Failed to fetch batch');
        setBatch(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (tab === 'curriculum' && id) {
      setCurriculumLoading(true);
      setCurriculumError(null);
      fetchCourseCurriculum(id as string)
        .then((data) => {
          setCurriculumData(data);
        })
        .catch((err) => {
          setCurriculumError(err.message || 'Failed to fetch curriculum');
        })
        .finally(() => setCurriculumLoading(false));
    }
  }, [tab, id]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.loadingCard}>
          <View style={styles.loadingBlockLarge} />
          <View style={styles.loadingBlockSmall} />
          <View style={styles.loadingBlockSmallHalf} />
          <ActivityIndicator size="large" color="#2563EB" style={{ marginTop: 16 }} />
        </View>
      </View>
    );
  }

  if (error) {
    return <View style={styles.center}><Text style={{ color: 'red' }}>{error}</Text></View>;
  }

  if (!batch) {
    return <View style={styles.center}><Text>Batch not found.</Text></View>;
  }

  const aboutText = batch.courseDescription ?? 'No about info.';
  const isLongAbout = aboutText.length > ABOUT_PREVIEW_LENGTH;
  const aboutPreview = isLongAbout && !showFullAbout ? aboutText.slice(0, ABOUT_PREVIEW_LENGTH) + '...' : aboutText;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {batch.courseThumbnail && (
          <Image
            source={{ uri: batch.courseThumbnail }}
            style={[styles.image, { paddingTop: insets.top }]}
            resizeMode="cover"
          />
        )}
        <View style={styles.cardWrapper}>
          <Pressable style={styles.playButton}>
            <Feather name="play" size={24} color="#fff" />
          </Pressable>
          <View style={styles.card}>
            <View style={styles.cardContent}>
              <View style={styles.headerRow}>
                <Text style={styles.subTitle}>{batch.title}</Text>
                <View style={styles.rating}>
                  <FontAwesome name="star" size={18} color="#FFC107" />
                  <Text style={styles.ratingText}>N/A</Text>
                </View>
              </View>

              <Text style={styles.title}>{batch.title || "N/A"}</Text>

              <View style={styles.detailsRow}>
                <View style={styles.rowItem}>
                  <Feather name="video" size={18} />
                  <Text style={styles.detailText}>{batch.schedule?.length ?? 'N/A'} Class</Text>
                  <Text style={styles.separator}>|</Text>
                  <MaterialIcons name="schedule" size={18} />
                  <Text style={styles.detailText}>{batch.courseDurations ?? 'N/A'} Hours</Text>
                </View>
                <Text style={styles.priceText}>
                  {batch.discountedPrice ? `₹${batch.discountedPrice}` : batch.actualPrice ? `₹${batch.actualPrice}` : 'N/A'}
                </Text>
              </View>
            </View>

            {/* Tab Navigation */}
            <View style={styles.tabBar}>
              <TouchableOpacity style={[styles.tab, tab === 'about' && styles.activeTab]} onPress={() => setTab('about')}>
                <Text style={[styles.tabText, tab === 'about' && styles.activeTabText]}>About</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.tab, tab === 'curriculum' && styles.activeTab]} onPress={() => setTab('curriculum')}>
                <Text style={[styles.tabText, tab === 'curriculum' && styles.activeTabText]}>Curriculum</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.tabContent}>
              {tab === 'about' ? (
                <Text style={styles.aboutText}>
                  {aboutPreview}
                  {isLongAbout && (
                    <Text style={styles.readMore} onPress={() => setShowFullAbout(v => !v)}>
                      {showFullAbout ? ' Show Less' : ' Read More'}
                    </Text>
                  )}
                </Text>
              ) : (
                <View>
                  {curriculumLoading ? (
                    <View style={styles.loadingCard}>
                      <View style={styles.loadingBlockSmall} />
                      <View style={styles.loadingBlockSmallHalf} />
                      <ActivityIndicator size="small" color="#2563EB" />
                    </View>
                  ) : curriculumError ? (
                    <Text style={{ color: 'red' }}>{curriculumError}</Text>
                  ) : curriculumData ? (
                    <CurriculumScreen curriculumData={curriculumData} />
                  ) : (
                    <Text>No curriculum data found.</Text>
                  )}
                </View>
              )}
            </View>
          </View>
        </View>

        {tab === 'about' && (
          <View style={{ paddingBottom: 110 }}>
            <ScheduleGrid />
            {curriculumData && (
              <>
                <Instructor instructors={curriculumData.instructors} />
                <WhatYouGet features={curriculumData.whatYouWillGet} />
                <FAQAccordion faq={curriculumData.faq} />
              </>
            )}
          </View>
        )}
      </ScrollView>

      {/* Buy Button Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Buy Course</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8fa' },
  image: { width: '100%', height: 220 },
  cardWrapper: { alignItems: 'center', marginTop: -110, zIndex: 2 },
  card: {
    width: width - 32,
    backgroundColor: 'white',
    borderRadius: 24,
    elevation: 10,
    padding: 0,
    marginTop: 24,
  },
  cardContent: { padding: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  subTitle: { fontSize: 14, color: '#FF7A00', fontWeight: '700', marginBottom: 4 },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingText: { fontSize: 16, fontWeight: '700' },
  title: { fontSize: 22, fontWeight: '700', marginVertical: 4 },
  detailsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, marginBottom: 8 },
  rowItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  detailText: { fontSize: 15, fontWeight: '600' },
  separator: { fontSize: 18, marginHorizontal: 4 },
  priceText: { fontSize: 15, color: 'red', fontWeight: '900' },
  tabBar: { flexDirection: 'row', borderTopWidth: 1, borderColor: '#F1F5F9', backgroundColor: '#F8FAFC' },
  tab: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  activeTab: { borderBottomWidth: 3, borderColor: '#2563EB', backgroundColor: '#fff' },
  tabText: { fontSize: 16, fontWeight: '700', color: '#64748B' },
  activeTabText: { color: '#2563EB' },
  tabContent: { padding: 18 },
  aboutText: { fontSize: 15, color: '#64748B', fontWeight: '700', marginBottom: 8 },
  readMore: { color: 'blue', textDecorationLine: 'underline' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 24 },
  loadingCard: { width: '100%', maxWidth: 400, borderRadius: 24, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#F3F4F6', padding: 20, opacity: 0.7 },
  loadingBlockLarge: { width: '100%', height: 180, backgroundColor: '#E5E7EB', borderRadius: 16, marginBottom: 20 },
  loadingBlockSmall: { width: '60%', height: 28, backgroundColor: '#E5E7EB', borderRadius: 8, marginBottom: 12 },
  loadingBlockSmallHalf: { width: '40%', height: 18, backgroundColor: '#E5E7EB', borderRadius: 8, marginBottom: 12 },
  playButton: { position: 'absolute', top: 0, right: 30, zIndex: 2, backgroundColor: '#2563EB', borderRadius: 32, padding: 12, elevation: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  footer: {
    backgroundColor: '#fff',
    padding: 16,
    paddingBottom: 32,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 8,
  },
  buyButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buyButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
