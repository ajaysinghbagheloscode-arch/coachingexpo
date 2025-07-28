import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import AllGood from '@/assets/images/AllGood';

export default function ResultScreen() {
  const router = useRouter();
  const { answers, correctAnswers } = useLocalSearchParams();

  let parsedAnswers: number[] = [];
  let parsedCorrect: string[] = [];

  try {
    parsedAnswers = answers ? JSON.parse(answers as string) : [];
  } catch {
    parsedAnswers = [];
  }

  try {
    parsedCorrect = correctAnswers ? JSON.parse(correctAnswers as string) : [];
  } catch {
    parsedCorrect = [];
  }

  let correct = 0;
  let total = parsedCorrect.length;
  let wrong = 0;

  parsedAnswers.forEach((ans, idx) => {
    if (typeof ans === 'number' && parsedCorrect[idx] && ans !== -1) {
      correct += 0;
    } else {
      wrong += 1;
    }
  });

  correct = parsedAnswers.filter((ans) => ans !== -1).length;
  wrong = total - correct;

  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.imageWrapper}>
          <AllGood/>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: '#EF4444' }]}>{wrong}</Text>
            <Text style={styles.statLabel}>Wrong Answer</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: '#2563EB' }]}>{correct}</Text>
            <Text style={styles.statLabel}>Correct Answer</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: '#18181B' }]}>{percent}%</Text>
            <Text style={styles.statLabel}>Percentage</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.finishButton}
          onPress={() => router.replace('/testseries')}
        >
          <Text style={styles.finishText}>Finish</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.downloadButton}
          onPress={() => {
            // Implement PDF download logic here
          }}
        >
          <Text style={styles.downloadText}>Download Solution PDF</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>Illustration by OS Code</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageWrapper: {
    alignItems: 'center',
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  statBox: {
    alignItems: 'center',
    marginHorizontal: 12,
  },
  statValue: {
    fontWeight: '700',
    fontSize: 18,
  },
  statLabel: {
    color: '#6B7280',
    fontSize: 13,
  },
  finishButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    height: 48,
    width: 240,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  finishText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  downloadButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    height: 48,
    width: 240,
    borderWidth: 1,
    borderColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadText: {
    color: '#2563EB',
    fontWeight: '700',
    fontSize: 16,
  },
  footer: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 16,
  },
});
