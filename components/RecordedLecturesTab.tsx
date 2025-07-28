import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { lecturevideos } from '@/constants/data';
import { Ionicons, Feather } from '@expo/vector-icons';

export default function RecordedLecturesTab({
  chapter,
  subject,
}: {
  chapter: string;
  subject: string;
}) {
  const router = useRouter();

  const handleVideoPress = (video: any) => {
    router.push(`/video-player?title=${encodeURIComponent(video.title)}`);
  };

  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <Text style={styles.heading}>
          {chapter} - {subject}
        </Text>

        <View style={styles.videoList}>
          {lecturevideos.map((video) => (
            <Pressable key={video.id} onPress={() => handleVideoPress(video)}>
              <View style={styles.card}>
                <View style={styles.thumbnailWrapper}>
                  <Image
                    source={{ uri: video.thumbnail }}
                    style={styles.thumbnail}
                  />
                  <Pressable
                    style={styles.playButton}
                    onPress={() => handleVideoPress(video)}
                  >
                    <Ionicons name="play" size={20} color="#fff" />
                  </Pressable>
                </View>

                <View style={styles.videoInfo}>
                  <Text style={styles.videoTitle}>{video.title}</Text>
                  <View style={styles.metaRow}>
                    <View style={styles.metaItem}>
                      <Feather name="clock" size={14} color="#6B7280" />
                      <Text style={styles.metaText}>{video.duration}</Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Feather name="eye" size={14} color="#6B7280" />
                      <Text style={styles.metaText}>
                        {video.views} views
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    padding: 16,
  },
  heading: {
    fontWeight: '700',
    fontSize: 20,
    color: '#111827',
    marginBottom: 16,
  },
  videoList: {
    gap: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  thumbnailWrapper: {
    position: 'relative',
  },
  thumbnail: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -20 }, { translateY: -20 }],
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoInfo: {
    padding: 12,
  },
  videoTitle: {
    fontWeight: '600',
    fontSize: 16,
    color: '#111827',
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
  },
});
