import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface ReviewCardProps {
  review: {
    name: string;
    comment: string;
    rating: number;
  };
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{review.name}</Text>
      <Text style={styles.comment}>{review.comment}</Text>
      <View style={styles.stars}>
        {[...Array(review.rating)].map((_, i) => (
          <Ionicons key={i} name="star" size={20} color="#FFC107" />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    width: width - 32,
    maxWidth: 600,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    marginBottom: 8,
  },
  name: {
    fontWeight: '900',
    fontSize: 16,
    color: '#18181B',
    marginBottom: 8,
  },
  comment: {
    fontSize: 16,
    color: '#18181B',
    marginBottom: 16,
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
  },
});
