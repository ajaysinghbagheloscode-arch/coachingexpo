import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TestSeriesTest, TestSeriesTestSection, TestSeriesTestSectionQuestion } from '../../../services/api';

export default function TestScreen() {
  const router = useRouter();
  const { attemptId, title, test: testParam } = useLocalSearchParams();
  const [questions, setQuestions] = useState<TestSeriesTestSectionQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [correctAnswers, setCorrectAnswers] = useState<string[]>([]);
  const [markedForReview, setMarkedForReview] = useState<number[]>([]);
  const [skipped, setSkipped] = useState<number[]>([]);
  const [showStatus, setShowStatus] = useState(false);

  useEffect(() => {
    if (!testParam) {
      setError('No test data found. Please start the quiz from the test series page.');
      setLoading(false);
      return;
    }
    let test: TestSeriesTest | null = null;
    try {
      test = typeof testParam === 'string' ? JSON.parse(testParam) : testParam;
    } catch {
      setError('Invalid test data.');
      setLoading(false);
      return;
    }
    if (!test || !test.testSections) {
      setError('No test sections found.');
      setLoading(false);
      return;
    }
    const allQuestions: TestSeriesTestSectionQuestion[] = [];
    const allCorrect: string[] = [];
    test.testSections.forEach((section: TestSeriesTestSection) => {
      section.questions.forEach((q: TestSeriesTestSectionQuestion) => {
        allQuestions.push(q);
        allCorrect.push(q.correctAns);
      });
    });
    setQuestions(allQuestions);
    setCorrectAnswers(allCorrect);
    setLoading(false);
  }, [testParam]);

  const handleNext = () => {
    const updated = [...answers];
    updated[current] = selected ?? -1;
    setAnswers(updated);
    setSelected(null);
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      router.push({
        pathname: '/testseries/attempt/ResultScreen' as any,
        params: {
          attemptId,
          title,
          answers: JSON.stringify([...answers.slice(0, current), selected ?? -1, ...answers.slice(current + 1)]),
          correctAnswers: JSON.stringify(correctAnswers),
        },
      });
    }
  };

  const handleMarkForReview = () => {
    setMarkedForReview((prev) => Array.from(new Set([...prev, current])));
    const updated = [...answers];
    updated[current] = -2;
    setAnswers(updated);
    setSelected(null);
    if (current < questions.length - 1) setCurrent(current + 1);
  };

  const handleSkip = () => {
    setSkipped((prev) => Array.from(new Set([...prev, current])));
    const updated = [...answers];
    updated[current] = -3;
    setAnswers(updated);
    setSelected(null);
    if (current < questions.length - 1) setCurrent(current + 1);
  };

  const getStatusColor = (idx: number) => {
    if (answers[idx] === -2) return '#2563EB';
    if (answers[idx] === -3) return '#EF4444';
    if (typeof answers[idx] === 'number' && answers[idx] >= 0) return '#22C55E';
    return '#9CA3AF';
  };

  if (loading || error || !questions.length) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Text>{loading ? 'Loading...' : error || 'No questions found for this test.'}</Text>
        </View>
      </SafeAreaView>
    );
  }

  const q = questions[current];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{title || 'Test Series'}</Text>
        <Text style={styles.subTitle}>Question {current + 1} of {questions.length}</Text>

        <View style={styles.questionBox}>
          <Text style={styles.questionText}>{q.question}</Text>
        </View>

        {q.options.map((opt, idx) => (
          <TouchableOpacity
            key={idx}
            style={[styles.optionButton, selected === idx && styles.optionButtonSelected]}
            onPress={() => setSelected(idx)}
          >
            <Text style={[styles.optionText, selected === idx && styles.optionTextSelected]}>{opt.name}</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionButton} onPress={() => setShowStatus(true)}>
            <Text style={styles.actionText}>View Question Status</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={handleMarkForReview}>
            <Text style={styles.actionText}>Mark for Review</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={handleSkip}>
            <Text style={styles.actionText}>Skip</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.nextButton, { backgroundColor: selected === null ? '#ccc' : '#2563EB' }]}
          onPress={handleNext}
          disabled={selected === null}
        >
          <Text style={styles.nextText}>{current === questions.length - 1 ? 'Finish' : 'Next'}</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={showStatus} animationType="slide" onRequestClose={() => setShowStatus(false)}>
        <SafeAreaView style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Question Status</Text>
          <View style={styles.statusGrid}>
            {questions.map((_, idx) => (
              <View key={idx} style={[styles.statusDot, { backgroundColor: getStatusColor(idx) }]}>
                <Text style={styles.statusNumber}>{idx + 1}</Text>
              </View>
            ))}
          </View>
          <View style={styles.legend}>
            <Text>Green: Attempted, Blue: Review, Red: Skipped, Grey: Not Visited</Text>
          </View>
          <TouchableOpacity onPress={() => setShowStatus(false)} style={styles.closeButton}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 16 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontWeight: '700', fontSize: 18, marginBottom: 8 },
  subTitle: { color: '#6B7280', fontSize: 14, marginBottom: 16 },
  questionBox: { backgroundColor: '#F3F4F6', borderRadius: 12, padding: 16, marginBottom: 24 },
  questionText: { fontWeight: '600', fontSize: 16 },
  optionButton: { borderWidth: 1, borderColor: '#2563EB', borderRadius: 8, padding: 12, marginBottom: 12 },
  optionButtonSelected: { backgroundColor: '#2563EB' },
  optionText: { color: '#2563EB', textAlign: 'center' },
  optionTextSelected: { color: '#fff' },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  actionButton: { flex: 1, marginHorizontal: 4, padding: 10, backgroundColor: '#2563EB', borderRadius: 8 },
  actionText: { color: '#fff', textAlign: 'center' },
  nextButton: { borderRadius: 12, height: 48, justifyContent: 'center', alignItems: 'center', marginTop: 16 },
  nextText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  modalContainer: { flex: 1, padding: 16 },
  modalTitle: { fontWeight: '700', fontSize: 18, marginBottom: 12 },
  statusGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  statusDot: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  statusNumber: { color: '#fff', fontWeight: '700' },
  legend: { marginTop: 16 },
  closeButton: { backgroundColor: '#2563EB', borderRadius: 8, padding: 12, marginTop: 16 },
  closeText: { color: '#fff', textAlign: 'center' },
});
