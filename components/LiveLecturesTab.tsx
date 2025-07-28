import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

const batchInfo = {
  name: 'Aagni Batch',
  count: 142,
  avatar: 'A',
  image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=200&fit=crop',
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
};

export default function LiveLecturesTab({
  chapter,
  subject,
}: {
  chapter: string;
  subject: string;
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{batchInfo.avatar}</Text>
        </View>
        <View>
          <Text style={styles.batchName}>{batchInfo.name}</Text>
          <Text style={styles.batchCount}>{batchInfo.count}</Text>
        </View>
      </View>

      <Image
        source={{ uri: batchInfo.image }}
        style={styles.banner}
        resizeMode="cover"
      />

      <Text style={styles.chapter}>{chapter}</Text>
      <Text style={styles.subject}>{subject}</Text>
      <Text style={styles.description}>{batchInfo.description}</Text>

      <Pressable style={styles.joinButton}>
        <Text style={styles.joinButtonText}>Join Class</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E9D8FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontWeight: '700',
    color: '#7C3AED',
  },
  batchName: {
    fontWeight: '700',
    fontSize: 16,
  },
  batchCount: {
    fontSize: 13,
    color: '#6B7280',
  },
  banner: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    marginBottom: 16,
  },
  chapter: {
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 2,
  },
  subject: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 8,
  },
  description: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 16,
  },
  joinButton: {
    backgroundColor: '#7C3AED',
    borderRadius: 20,
    alignSelf: 'flex-end',
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  joinButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
