import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Image,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { batches } from '../../constants/data';

function QuickActionCard({ title, subtitle, bg, iconName }) {
  return (
    <View style={[styles.quickCard, { backgroundColor: bg }]}>
      <View style={styles.quickCardContent}>
        <View style={styles.quickCardIcon}>
          <Ionicons name={iconName} size={22} color="#2563EB" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.quickCardTitle} numberOfLines={1}>{title}</Text>
          <Text style={styles.quickCardSubtitle} numberOfLines={2}>{subtitle}</Text>
        </View>
      </View>
    </View>
  );
}

function ClassCard({ batch }) {
  return (
    <View style={styles.classCard}>
      <View style={styles.classImageWrapper}>
        <Image
          source={{ uri: batch.image }}
          style={styles.classImage}
          resizeMode="cover"
        />
      </View>
      <View style={styles.classCardContent}>
        <View style={styles.classStatusRow}>
          <View style={[styles.classStatusBox, {
            backgroundColor: batch.isLive ? '#FEF2F2' : '#F0F9FF'
          }]}>
            <Text style={{
              color: batch.isLive ? '#EF4444' : '#0EA5E9',
              fontWeight: '600',
              fontSize: 12
            }}>
              {batch.isLive ? 'LIVE' : 'UPCOMING'}
            </Text>
          </View>
          {batch.isLive && <View style={styles.classLiveDot} />}
        </View>

        <Text style={styles.classTitle} numberOfLines={2}>{batch.name}</Text>
        <View>
          <Text style={styles.classTeacher}>By {batch.teacher}</Text>
          <Text style={styles.classStart}>{batch.start}</Text>
        </View>
      </View>
    </View>
  );
}

export default function TabOneScreen() {
  const insets = useSafeAreaInsets();

  const quickActions = [
    { title: 'Make your Planner', subtitle: 'Make a Planner and complete courses', bg: '#F5F6FF', iconName: 'book-outline' },
    { title: 'Virtual Library and DPP', subtitle: 'Learning without the hustle', bg: '#ECFFF5', iconName: 'tablet-portrait-outline' },
    { title: 'Clear Doubts with Advance AI', subtitle: 'Talk to specialist', bg: '#FFF6ED', iconName: 'chatbubble-ellipses-outline' },
    { title: 'Locate Nearest Coaching Center', subtitle: 'Study Offline!!', bg: '#FFF1F0', iconName: 'location-outline' },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <View style={[styles.searchRowWrapper, { paddingTop: insets.top + 10 }]}>
        <View style={styles.searchRow}>
          <View style={styles.searchInputWrapper}>
            <TextInput
              placeholder="Search something"
              style={styles.searchInput}
              placeholderTextColor="#9CA3AF"
            />
            <View style={styles.searchIcon}>
              <Ionicons name="search-outline" size={18} color="#9CA3AF" />
            </View>
          </View>
          <View style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={20} color="#64748B" />
          </View>
          <View style={styles.iconButton}>
            <Ionicons name="bar-chart-outline" size={20} color="#64748B" />
          </View>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 50, paddingBottom: 30, paddingHorizontal: 18 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Quick Actions */}
        <View style={styles.quickActionsGrid}>
          <View style={styles.quickActionsRow}>
            <QuickActionCard {...quickActions[0]} />
            <QuickActionCard {...quickActions[1]} />
          </View>
          <View style={styles.quickActionsRow}>
            <QuickActionCard {...quickActions[2]} />
            <QuickActionCard {...quickActions[3]} />
          </View>
        </View>

        {/* Banner */}
        <View style={styles.bannerCard}>
          <Text style={styles.bannerTitle}>Learn about Human Anatomy and get 100 on 100</Text>
          <Text style={styles.bannerSubtitle}>Find out now →</Text>
        </View>

        {/* Upcoming Class */}
        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Live Classes</Text>
            <Text style={styles.sectionLink}>See All</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.horizontalCardContainer}>
              {batches.slice(0, 2).map((batch, idx) => (
                <ClassCard key={idx} batch={batch} />
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Micro-Learning */}
        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Micro-Learning</Text>
            <Text style={styles.sectionLink}>Watch All</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.horizontalCardContainer}>
              {batches.slice(2, 4).map((batch, idx) => (
                <ClassCard key={idx} batch={batch} />
              ))}
            </View>
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchRowWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F9FAFB',
    zIndex: 1000,
    paddingHorizontal: 18,
  },
  container: {
    paddingHorizontal: 18,
    paddingBottom: 30,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  searchInputWrapper: {
    flex: 1,
    position: 'relative',
  },
  searchInput: {
    backgroundColor: '#F3F4F6',
    borderRadius: 14,
    paddingLeft: 40,
    height: 48,
    fontSize: 14,
    color: '#111827',
  },
  searchIcon: {
    position: 'absolute',
    left: 12,
    top: '50%',
    marginTop: -9,
  },
  iconButton: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 8,
    elevation: 1,
  },
  quickActionsGrid: {
    marginTop: 24,
    gap: 14,
  },
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 14,
  },
  quickCard: {
    width: '48%',
    height: 100,
    borderRadius: 18,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  quickCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quickCardIcon: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 1,
  },
  quickCardTitle: {
    fontWeight: '700',
    fontSize: 14,
    color: '#111827',
  },
  quickCardSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  bannerCard: {
    backgroundColor: '#2563EB',
    borderRadius: 18,
    padding: 24,
    marginTop: 24,
    elevation: 2,
  },
  bannerTitle: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 20,
    marginBottom: 6,
  },
  bannerSubtitle: {
    color: '#fff',
    fontSize: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 18,
    color: '#111827',
  },
  sectionLink: {
    color: '#2563EB',
    fontWeight: '600',
    fontSize: 15,
  },
  horizontalCardContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  classCard: {
    backgroundColor: '#e5e4e2',
    width: 360,
    borderRadius: 16,
    overflow: 'hidden',
  },
  classImageWrapper: {
    height: 120,
    backgroundColor: '#F3F4F6',
    overflow: 'hidden',
  },
  classImage: {
    width: '100%',
    height: '100%',
  },
  classCardContent: {
    padding: 16,
  },
  classStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 8,
  },
  classStatusBox: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  classLiveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  classTitle: {
    fontWeight: '700',
    fontSize: 16,
    color: '#1F2937',
    lineHeight: 20,
  },
  classTeacher: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  classStart: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 4,
  },
});
