import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
  Image,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';

export default function AccountSettings() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
              router.replace('/auth');
            } catch (error) {
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ]
    );
  };

  const settings = [
    {
      icon: 'notifications-outline',
      title: 'Notification',
      subtitle: 'Choose the type of notifications you get',
      onPress: () => {},
    },
    {
      icon: 'options-outline',
      title: 'App Settings',
      subtitle: 'Set up your OS Code Coaching application',
      onPress: () => {},
    },
    {
      icon: 'time-outline',
      title: 'Search History',
      subtitle: 'Your search history',
      onPress: () => {},
    },
    {
      icon: 'megaphone-outline',
      title: 'Send Feedback',
      subtitle: 'Send your Feedback now',
      onPress: () => {},
    },
    {
      icon: 'person-outline',
      title: 'Change Account',
      subtitle: 'Switch to another account',
      onPress: handleLogout,
    },
  ];

  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.wrapper}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image
            source={{
                uri: (user?.photo || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face').toString(),
            }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.name}>
              {user ? `${user.firstName} ${user.lastName}` : ''}
            </Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>
        </View>

        {/* Settings List */}
        <View style={styles.settingsList}>
          {settings.map((item, index) => (
            <View key={index} style={styles.card}>
              <Pressable onPress={item.onPress} style={styles.cardContent}>
                <Ionicons
                  name={item.icon as any}
                  size={22}
                  color="#374151"
                  style={styles.icon}
                />
                <View>
                  <Text style={styles.settingTitle}>{item.title}</Text>
                  <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                </View>
              </Pressable>
            </View>
          ))}
        </View>

        <Text style={styles.footerText}>
          Copyright © OS Code Coaching 2024 v.s.1.0
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  wrapper: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 16,
    backgroundColor: '#E5E7EB',
  },
  name: {
    fontWeight: '700',
    fontSize: 20,
    color: '#1F2937',
  },
  email: {
    fontSize: 14,
    color: '#6B7280',
  },
  settingsList: {
    marginBottom: 40,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 8,
    paddingVertical: 0,
    paddingHorizontal: 0,
    borderWidth: 0,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 8,
  },
  icon: {
    marginRight: 16,
  },
  settingTitle: {
    fontWeight: '700',
    fontSize: 16,
    color: '#1F2937',
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  footerText: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 40,
  },
});
