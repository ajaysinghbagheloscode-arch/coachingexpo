import React from 'react';
import { View, Text, ScrollView, StyleSheet, Linking } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { VideoView, useVideoPlayer } from 'expo-video';
import YoutubePlayer from 'react-native-youtube-iframe';

function isYouTubeUrl(url: string) {
  return /(?:youtu.be\/|youtube.com\/(?:watch\?v=|embed\/|v\/))([\w-]{11})/.test(url);
}

function getYouTubeId(url: string) {
  const match = url.match(/(?:youtu.be\/|youtube.com\/(?:watch\?v=|embed\/|v\/))([\w-]{11})/);
  return match ? match[1] : null;
}

export default function LectureDetailScreen() {
  const { title, video, notes, description, assignment, test } = useLocalSearchParams();
  const router = useRouter();

  const videoUrl = typeof video === 'string' ? video : '';
  const isYouTube = isYouTubeUrl(videoUrl);
  const youTubeId = isYouTube ? getYouTubeId(videoUrl) : null;

  const player = !isYouTube && videoUrl ? useVideoPlayer(videoUrl, player => { player.loop = false; }) : null;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.videoContainer}>
        {isYouTube && youTubeId ? (
          <YoutubePlayer height={220} play={false} videoId={youTubeId} />
        ) : player ? (
          <VideoView style={styles.video} player={player} allowsFullscreen allowsPictureInPicture />
        ) : (
          <Text style={styles.noVideo}>No video available</Text>
        )}
      </View>
      {description ? <Text style={styles.sectionTitle}>Description</Text> : null}
      {description ? <Text style={styles.text}>{description}</Text> : null}
      {notes ? <Text style={styles.sectionTitle}>Notes</Text> : null}
      {notes ? <Text style={styles.text}>{notes}</Text> : null}
      {assignment ? <Text style={styles.sectionTitle}>Assignment</Text> : null}
      {assignment ? <Text style={styles.text}>{assignment}</Text> : null}
      {test ? <Text style={styles.sectionTitle}>Test</Text> : null}
      {test ? <Text style={styles.text}>{test}</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    color: '#222',
  },
  videoContainer: {
    width: '100%',
    height: 220,
    marginBottom: 16,
    backgroundColor: '#000',
    borderRadius: 10,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: '100%',
    height: 220,
  },
  noVideo: {
    color: '#fff',
    textAlign: 'center',
    marginTop: 80,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 18,
    marginBottom: 4,
    color: '#7C3AED',
  },
  text: {
    fontSize: 15,
    color: '#333',
    marginBottom: 8,
  },
}); 