import React from 'react';
import { View, Text, Pressable } from 'react-native';

export default function SubjectCard({ subject, onPress, expanded, children }) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Pressable onPress={onPress}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: expanded ? '#E0E7FF' : '#F5F9FF',
            borderRadius: 12,
            borderWidth: 1,
            borderColor: expanded ? '#6366F1' : '#E3E8EF',
            padding: 12,
            minHeight: 56,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: '#E9D8FD',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              }}
            >
              <Text style={{ fontWeight: '700', color: '#7C3AED' }}>
                {subject.letter || subject.name[0]}
              </Text>
            </View>
            <View>
              <Text style={{ fontWeight: '700', fontSize: 16 }}>{subject.name}</Text>
              <Text style={{ fontSize: 13, color: '#6B7280' }}>
                {subject.chapters && subject.chapters.length > 0
                  ? `${subject.chapters.length} Chapters`
                  : 'All Video | Exercise'}
              </Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <View style={{ width: 20, height: 20, backgroundColor: '#D1D5DB', borderRadius: 4 }} />
            <View style={{ width: 20, height: 20, backgroundColor: '#D1D5DB', borderRadius: 0 }} />
            <View style={{ width: 20, height: 20, backgroundColor: '#D1D5DB', borderRadius: 10 }} />
          </View>
        </View>
      </Pressable>
      {expanded && <View style={{ marginTop: 8 }}>{children}</View>}
    </View>
  );
}
