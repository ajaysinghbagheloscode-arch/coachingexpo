import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
  Image
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'expo-router'
import { performanceCards } from '@/constants/data'

export default function ProfileScreen() {
  const { user, logout, isLoading } = useAuth()
  const router = useRouter()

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
              await logout()
              router.replace('/auth')
            } catch (error) {
              Alert.alert('Error', 'Failed to logout. Please try again.')
            }
          }
        }
      ]
    )
  }

  const handleEditProfile = () => router.navigate('/account' as any)
  const handleSettings = () => router.navigate('/account/accountsettings' as any)

  if (isLoading) {
    return (
      <View style={styles.centeredContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    )
  }

  if (!user) {
    return (
      <View style={styles.centeredContainer}>
        <Text style={styles.notLoggedInText}>You are not logged in.</Text>
        <TouchableOpacity onPress={() => router.replace('/auth')} style={styles.loginButton}>
          <Text style={styles.loginButtonText}>Go to Login</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.iconButton} onPress={handleSettings}>
          <Ionicons name="settings-outline" size={24} color="#374151" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={handleEditProfile}>
          <Ionicons name="create-outline" size={24} color="#374151" />
        </TouchableOpacity>
      </View>

      <View style={styles.avatarSection}>
        <View style={styles.avatarWrapper}>
          <Image
            source={{ uri: user.photo || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" }}
            style={styles.avatarImage}
          />
        </View>
        <Text style={styles.userName}>{user.firstName} {user.lastName}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.levelContainer}>
            <Text style={styles.levelText}>Lv. 12</Text>
            <View style={styles.dot} />
          </View>
          <Text style={styles.xpText}>130/200 XP</Text>
        </View>
        <View style={styles.progressBarBackground}>
          <View style={styles.progressBarFill} />
        </View>
      </View>

      <View style={styles.performanceHeader}>
        <Text style={styles.performanceTitle}>Your performance</Text>
        <View style={styles.infoIconWrapper}>
          <Ionicons name="information-circle-outline" size={20} color="#6B7280" />
        </View>
      </View>

      <View style={styles.performanceCardsContainer}>
        {performanceCards.map((card : any) => (
          <View key={card.label} style={styles.performanceCard}>
            <View style={styles.performanceCardTop}>
              <View style={[styles.cardIcon, { backgroundColor: card.color }]}>
                <Ionicons name={card.icon as any} size={16} color="#fff" />
              </View>
              <Text style={styles.cardValue}>{card.value}</Text>
            </View>
            <Text style={styles.cardLabel}>{card.label}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        onPress={handleLogout}
        disabled={isLoading}
        style={styles.logoutButton}
      >
        <View style={styles.logoutContent}>
          <Ionicons name="log-out-outline" size={20} color="#fff" />
          <Text style={styles.logoutText}>
            {isLoading ? 'Logging out...' : 'Logout'}
          </Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#fff',
    flexGrow: 1
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  loadingText: {
    marginTop: 16,
    color: '#2563EB'
  },
  notLoggedInText: {
    fontSize: 18,
    color: '#2563EB',
    marginBottom: 16
  },
  loginButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: '600'
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  iconButton: {
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    padding: 12
  },
  avatarSection: {
    alignItems: 'center',
    marginTop: 24
  },
  avatarWrapper: {
    backgroundColor: '#F3F4F6',
    borderRadius: 48,
    padding: 16
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 12
  },
  userEmail: {
    fontSize: 16,
    color: '#6B7280'
  },
  card: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 16,
    marginTop: 24
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  levelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  levelText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937'
  },
  dot: {
    backgroundColor: '#4F46E5',
    borderRadius: 4,
    width: 8,
    height: 8
  },
  xpText: {
    fontSize: 14,
    color: '#6B7280'
  },
  progressBarBackground: {
    backgroundColor: '#E5E7EB',
    height: 8,
    borderRadius: 4,
    marginTop: 8
  },
  progressBarFill: {
    backgroundColor: '#4F46E5',
    width: '65%',
    height: '100%',
    borderRadius: 4
  },
  performanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24
  },
  performanceTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937'
  },
  infoIconWrapper: {
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    padding: 8
  },
  performanceCardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 12
  },
  performanceCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexBasis: '48%',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4
  },
  performanceCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  cardIcon: {
    borderRadius: 20,
    padding: 8
  },
  cardValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937'
  },
  cardLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4
  },
  logoutButton: {
    backgroundColor: '#EF4444',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    alignSelf: 'stretch'
  },
  logoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },
  logoutText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600'
  }
})
