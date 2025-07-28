import React from 'react';
import { View, Text, Pressable, StyleSheet, SafeAreaView, Button } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AllGood from '@/assets/images/AllGood';

export default function AttemptChallengeScreen() {
  const { attemptId, title, test: testParam } = useLocalSearchParams();
  const router = useRouter();

  if (!testParam) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Text style={{ color: 'red' }}>No test data found. Please start the quiz from the test series page.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.wrapper}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#18181B" />
          </Pressable>
          <View style={styles.headerTitleWrapper}>
            <Text style={styles.title}>{title || 'Trigonometry made easy'}</Text>
            <Text style={styles.subtitle}>ADVANCED LEVEL</Text>
          </View>
          <View style={{ width: 32 }} />
        </View>

        <View style={styles.illustrationWrapper}>
          <AllGood />
        </View>

        <View style={styles.questionTypesWrapper}>
          <View style={styles.questionCard}>
            <View>
              <Text style={styles.cardTitle}>Multiple choice</Text>
              <Text style={styles.cardSubtitle}>Total 10 soals</Text>
            </View>
            <View style={styles.playIconWrapper}>
            <Ionicons name="play" size={22} color="#fff" />
            </View>
          </View>

          <View style={styles.questionCard}>
            <View>
              <Text style={styles.cardTitle}>Short answer</Text>
              <Text style={styles.cardSubtitle}>Total 5 soals</Text>
            </View>
            <View style={styles.playIconWrapper}>
            <Ionicons name="play" size={22} color="#fff" />
            </View>
          </View>
        </View>

        <View style={{ flex: 1 }} />

        <View style={styles.startButtonWrapper}>
          <Pressable
            onPress={() => router.push({ pathname: '/testseries/attempt/TestScreen' as any, params: { attemptId, title, test: testParam } })}
            style={styles.startButton}
          >
            <Text style={styles.startButtonText}>Start Challenge</Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>Illustration by OScode</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  wrapper: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerTitleWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontWeight: '700',
    fontSize: 18,
    color: '#18181B',
    textAlign: 'center',
  },
  subtitle: {
    fontWeight: '600',
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 2,
  },
  illustrationWrapper: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 24,
  },
  questionTypesWrapper: {
    gap: 16,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  questionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontWeight: '700',
    fontSize: 16,
    color: '#18181B',
  },
  cardSubtitle: {
    color: '#6B7280',
    fontSize: 14,
    marginTop: 2,
  },
  playIconWrapper: {
    backgroundColor: '#2563EB',
    borderRadius: 999,
    padding: 8,
  },
  startButtonWrapper: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  startButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  startButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  footer: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 12,
    marginBottom: 8,
  },
});
