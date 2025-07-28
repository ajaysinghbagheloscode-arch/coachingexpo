import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TestSeries } from '../services/api';

interface TestSeriesCardProps extends TestSeries {}

export default function TestSeriesCard({
  title,
  actualPrice,
  discountedPrice,
  numberOfTests,
  whatYoullGet,
  description,
}: TestSeriesCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.testsBadge}>
          <Text style={styles.testsBadgeText}>
            {numberOfTests ? `${numberOfTests} Tests` : 'Test Series'}
          </Text>
        </View>
        <View style={styles.clockIconWrapper}>
          <Ionicons name="time-outline" size={18} color="#9CA3AF" />
        </View>
      </View>

      <Text style={styles.title}>{title}</Text>

      <View style={styles.priceRow}>
        <Text style={styles.priceText}>
          {actualPrice && discountedPrice ? (
            <>
              <Text style={styles.strikeThrough}>₹{actualPrice}</Text> - ₹{discountedPrice}
            </>
          ) : actualPrice ? (
            <>₹{actualPrice}</>
          ) : discountedPrice ? (
            <>₹{discountedPrice}</>
          ) : 'Free'}
        </Text>
      </View>

      <View style={styles.detailsWrapper}>
        {whatYoullGet && whatYoullGet.map((feature, idx) => (
          <Text key={idx} style={styles.featureText}>{feature}</Text>
        ))}
        {description && (
          <Text style={styles.description}>{description}</Text>
        )}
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
    minWidth: 320,
    maxWidth: 360,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  testsBadge: {
    backgroundColor: '#EF4444',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  testsBadgeText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  clockIconWrapper: {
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
  detailsWrapper: {
    gap: 2,
    marginTop: 4,
  },
  featureText: {
    fontSize: 15,
    fontWeight: '500',
  },
  description: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 2,
  },
});