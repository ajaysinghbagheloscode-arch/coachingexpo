import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { faqs as staticFaqs } from '@/constants/data';

export default function FAQAccordion({ faq }: { faq?: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = faq && faq.length > 0 ? faq : staticFaqs;

  return (
    <View style={styles.container}>
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <View key={idx} style={styles.card}>
            <View style={styles.questionRow}>
              <View style={styles.numberAndQuestion}>
                <Text style={styles.indexNumber}>
                  {String(idx + 1).padStart(2, '0')}
                </Text>
                <Text style={styles.questionText}>{faq.question}</Text>
              </View>
              <Pressable
                onPress={() => setOpenIndex(isOpen ? null : idx)}
                style={{ marginLeft: 8 }}
              >
                <Feather name={isOpen ? 'x' : 'plus'} size={22} color="#22223B" />
              </Pressable>
            </View>
            {isOpen && (
              <Text style={styles.answerText}>{faq.answer}</Text>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  questionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  numberAndQuestion: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    flex: 1,
  },
  indexNumber: {
    fontWeight: '700',
    fontSize: 22,
    color: '#B0B0B0',
    minWidth: 32,
  },
  questionText: {
    fontWeight: '700',
    fontSize: 16,
    color: '#22223B',
    flexShrink: 1,
  },
  answerText: {
    color: '#6B7280',
    fontSize: 15,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});
