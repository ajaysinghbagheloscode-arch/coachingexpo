import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DPPTab({ chapter, subject }: { chapter: string; subject: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>DPP Coming Soon!</Text>
      <Text style={styles.subtitle}>
        Daily Practice Problems will be available here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  title: {
    fontWeight: '700',
    fontSize: 18,
    color: '#7C3AED',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});
