import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

type InstructorType = {
  fullName: string;
  photo?: string;
};

export default function Instructor({ instructors }: { instructors?: InstructorType[] }) {
  const data = instructors && instructors.length > 0
    ? instructors
    : [{ fullName: 'Robert jr', photo: 'https://randomuser.me/api/portraits/men/32.jpg' }];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Instructor{data.length > 1 ? 's' : ''}
      </Text>

      {data.map((inst, idx) => (
        <View key={inst.fullName + idx} style={styles.card}>
          <View style={styles.infoRow}>
            <Image
              source={{ uri: inst.photo || 'https://randomuser.me/api/portraits/men/32.jpg' }}
              style={styles.avatar}
            />
            <View>
              <Text style={styles.name}>{inst.fullName}</Text>
              {/* Add more instructor info here if needed */}
            </View>
          </View>
          <Pressable style={styles.iconButton} onPress={() => {}}>
            <Feather name="message-circle" size={24} color="#64748B" />
          </Pressable>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#F9FAFB',
  },
  heading: {
    fontWeight: '700',
    fontSize: 20,
    color: '#2D3142',
    marginBottom: 10,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#22223B',
  },
  iconButton: {
    padding: 6,
  },
});
