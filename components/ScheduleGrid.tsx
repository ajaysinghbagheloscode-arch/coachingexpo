import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { scheduleData } from '@/constants/data';

const screenWidth = Dimensions.get('window').width;

export default function YourSchedule() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Your Schedule</Text>
        <TouchableOpacity>
          <Text style={styles.link}>See All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {scheduleData.map((item, index) => (
          <View
            key={index}
            style={[
              styles.card,
              {
                backgroundColor: item.backgroundColor,
                borderColor: item.border ? '#e5e7eb' : 'transparent',
                borderWidth: item.border ? 1 : 0,
              },
            ]}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  heading: {
    fontWeight: '700',
    fontSize: 20,
  },
  link: {
    color: '#2563EB',
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    height: 100,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  cardTitle: {
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
});
