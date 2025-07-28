import { useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet
} from 'react-native';
import LiveLecturesTab from '@/components/LiveLecturesTab';
import RecordedLecturesTab from '@/components/RecordedLecturesTab';
import DPPTab from '@/components/DPPTab';

export default function ChapterDetailScreen() {
  const { chapter, subject } = useLocalSearchParams();
  const [activeTab, setActiveTab] = useState('Live Lectures');

  return (
    <View style={styles.container}>
      <View style={styles.tabBarContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabScrollContainer}
        >
          <View style={styles.tabList}>
            {['Live Lectures', 'Recorded Lectures', 'DPP', 'PDF'].map(tab => (
              <Pressable
                key={tab}
                style={styles.tabPressable}
                onPress={() => setActiveTab(tab)}
              >
                <View
                  style={[
                    styles.tabItem,
                    activeTab === tab && styles.activeTabItem
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      activeTab === tab && styles.activeTabText
                    ]}
                  >
                    {tab}
                    {tab === 'Live Lectures' && (
                      <Text style={styles.liveDot}> •</Text>
                    )}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </View>

      {activeTab === 'Live Lectures' && (
        <LiveLecturesTab chapter={chapter as string} subject={subject as string} />
      )}
      {activeTab === 'Recorded Lectures' && (
        <RecordedLecturesTab chapter={chapter as string} subject={subject as string} />
      )}
      {activeTab === 'DPP' && (
        <DPPTab chapter={chapter as string} subject={subject as string} />
      )}
      {activeTab === 'PDF' && (
        <View style={styles.pdfContainer}>
          <Text style={styles.pdfHeading}>PDF Content</Text>
          <Text style={styles.pdfDescription}>
            PDF content for {chapter} - {subject}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 0,
  },
  tabBarContainer: {
    marginTop: 16,
    marginBottom: 12,
    marginHorizontal: 0,
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
  },
  tabScrollContainer: {
    paddingHorizontal: 0,
  },
  tabList: {
    paddingHorizontal: 16,
    flexDirection: 'row',
  },
  tabPressable: {
    width: 120,
    marginRight: 8,
  },
  tabItem: {
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 0,
    borderColor: 'transparent',
    backgroundColor: 'transparent',
  },
  activeTabItem: {
    borderBottomWidth: 3,
    borderColor: '#7C3AED',
    backgroundColor: '#F8F6FF',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#6B7280',
  },
  activeTabText: {
    color: '#7C3AED',
  },
  liveDot: {
    color: '#EF4444',
  },
  pdfContainer: {
    padding: 16,
  },
  pdfHeading: {
    fontSize: 16,
    fontWeight: '700',
  },
  pdfDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
  },
});
