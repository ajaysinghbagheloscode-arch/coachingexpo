import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface VideoCardProps {
  video: {
    image: string;
    name: string;
    teacher: string;
  };
}

export default function VideoCard({ video }: VideoCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: video.image }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.videoName}>{video.name}</Text>
        <Text style={styles.teacherName}>{video.teacher}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 1, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginRight: 12,
    width: 200,
  },
  imageContainer: {
    height: 140,
    width: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  textContainer: {
    padding: 12,
  },
  videoName: {
    fontSize: 18,
    fontWeight: '900',
    color: '#111827',
  },
  teacherName: {
    fontSize: 12,
    fontWeight: '300',
    color: '#6B7280',
  },
});
