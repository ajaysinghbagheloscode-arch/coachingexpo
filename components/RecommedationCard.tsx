import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { TestSeries } from '../services/api';

interface RecommendationCardProps {
  series: TestSeries;
}

export default function RecommendationCard({ series }: RecommendationCardProps) {
  const router = useRouter();

  const handleExplore = () => {
    if (series._id) {
      router.push({ pathname: '/testseries/[id]', params: { id: series._id } } as const);
    }
  };

  const handleBuyNow = () => {
    if (series._id) {
      router.push({ pathname: '/testseries/[id]', params: { id: series._id } } as const);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.testLabel}>
          <Text style={styles.testLabelText}>
            {series.numberOfTests ? `${series.numberOfTests} Tests` : 'Test Series'}
          </Text>
        </View>
        <View style={styles.iconCircle}>
          <Ionicons name="time-outline" size={18} color="#9CA3AF" />
        </View>
      </View>

      <Text style={styles.title}>{series.title}</Text>

      <View style={styles.priceRow}>
        <Text style={styles.priceText}>
          {series.actualPrice && series.discountedPrice ? (
            <>
              <Text style={styles.strikeThrough}>₹{series.actualPrice}</Text> - ₹{series.discountedPrice}
            </>
          ) : series.actualPrice ? (
            <>₹{series.actualPrice}</>
          ) : series.discountedPrice ? (
            <>₹{series.discountedPrice}</>
          ) : (
            'Free'
          )}
        </Text>
      </View>

      {series.numberOfTests && (
        <Text style={styles.testCount}>{series.numberOfTests} Total Tests</Text>
      )}

      <View style={styles.featureList}>
        {series.whatYoullGet?.map((feature, idx) => (
          <Text key={idx} style={styles.featureText}>
            {feature}
          </Text>
        ))}
        {series.description && (
          <Text style={styles.descriptionText}>{series.description}</Text>
        )}
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.exploreBtn} onPress={handleExplore}>
          <Text style={styles.exploreText}>Explore</Text>
        </Pressable>
        <Pressable style={styles.buyBtn} onPress={handleBuyNow}>
          <Text style={styles.buyText}>Buy Now</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    gap: 16,
    minWidth: 360,
    maxWidth: 360,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  testLabel: {
    backgroundColor: '#EF4444',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  testLabelText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  iconCircle: {
    backgroundColor: '#F3F4F6',
    borderRadius: 999,
    padding: 6,
  },
  title: {
    fontWeight: '700',
    fontSize: 20,
    color: '#18181B',
    marginTop: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  priceText: {
    fontWeight: '700',
    fontSize: 16,
    color: '#18181B',
  },
  strikeThrough: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },
  testCount: {
    fontWeight: '700',
    fontSize: 15,
    color: '#18181B',
    marginTop: 2,
  },
  featureList: {
    marginTop: 4,
    gap: 2,
  },
  featureText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#6B7280',
  },
  descriptionText: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  exploreBtn: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#2563EB',
    backgroundColor: 'transparent',
    paddingVertical: 10,
    borderRadius: 8,
  },
  exploreText: {
    color: '#2563EB',
    fontWeight: '700',
    textAlign: 'center',
  },
  buyBtn: {
    flex: 1,
    backgroundColor: '#2563EB',
    paddingVertical: 10,
    borderRadius: 8,
  },
  buyText: {
    color: 'white',
    fontWeight: '700',
    textAlign: 'center',
  },
});
