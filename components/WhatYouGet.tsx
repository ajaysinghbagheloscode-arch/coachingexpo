import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { features as staticFeatures } from '@/constants/data';

export default function WhatYouGet({ features }: { features?: string[] }) {
  const feats: string[] = features && features.length > 0
    ? features.filter(f => typeof f === 'string')
    : staticFeatures.map(f => typeof f === 'string' ? f : f.label);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>What You’ll Get</Text>
      <View style={styles.list}>
        {feats.map((label, idx) => (
          <View key={String(label) + idx} style={styles.listItem}>
            <Feather name="award" size={22} color="#22223B" />
            <Text style={styles.itemText}>{label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  heading: {
    fontWeight: '700',
    fontSize: 20,
    color: '#2D3142',
    marginBottom: 14,
  },
  list: {
    gap: 16,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  itemText: {
    fontSize: 15,
    color: '#22223B',
  },
});
