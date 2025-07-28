import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  Pressable,
  Alert,
  StyleSheet,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { useRouter } from 'expo-router';
import { userAPI } from '../../services/api';
import * as ImagePicker from 'expo-image-picker';

export default function EditProfileScreen() {
  const { user, refreshUserProfile } = useAuth();
  const router = useRouter();
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [editingField, setEditingField] = useState(null);
  const [tempValue, setTempValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(
    user?.avatarUrl ||
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  );

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || '');
      setLastName(user.lastName || '');
      setEmail(user.email || '');
      setAvatarUrl(
        user.avatarUrl ||
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      );
    }
  }, [user]);

  useEffect(() => {
    refreshUserProfile();
  }, []);

  const startEdit = (field:any, value:any) => {
    setEditingField(field);
    setTempValue(value);
  };

  const cancelEdit = () => {
    setEditingField(null);
    setTempValue('');
  };

  const saveEdit = () => {
    if (editingField === 'firstName') setFirstName(tempValue);
    if (editingField === 'lastName') setLastName(tempValue);
    if (editingField === 'email') setEmail(tempValue);
    setEditingField(null);
    setTempValue('');
  };

  const handleSave = async () => {
    if (!user || !user._id) return;
    setLoading(true);
    try {
      await userAPI.updateUserProfile(user._id, { firstName, lastName, email });
      await refreshUserProfile();
      Alert.alert('Profile Saved', 'Your changes have been saved.');
      router.back();
    } catch (e) {
      Alert.alert('Error', 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Permission to access media library is required!');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled && result.assets?.length > 0) {
      setAvatarUrl(result.assets[0].uri);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={24} color="#374151" />
          </Pressable>
          <Pressable
            onPress={() => router.navigate('/account/accountsettings')}
            style={styles.iconButton}
          >
            <Ionicons name="settings-outline" size={24} color="#374151" />
          </Pressable>
        </View>

        <View style={styles.avatarSection}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: avatarUrl.toString() }} style={styles.avatar} />
            <Pressable onPress={handlePickImage} style={styles.editAvatarBtn}>
              <Ionicons name="pencil" size={16} color="#fff" />
            </Pressable>
          </View>
          <Text style={styles.name}>{firstName} {lastName}</Text>
          <Text style={styles.email}>{email}</Text>
        </View>

        <Text style={styles.sectionTitle}>Personal Information</Text>

        {['firstName', 'lastName', 'email'].map((field) => (
          <View key={field} style={styles.card}>
            <Text style={styles.label}>{field.replace(/([A-Z])/, ' $1')}</Text>
            <View style={styles.fieldRow}>
              {editingField === field ? (
                <>
                  <TextInput
                    value={tempValue}
                    onChangeText={setTempValue}
                    style={styles.input}
                  />
                  <Pressable onPress={saveEdit}>
                    <Ionicons name="checkmark" size={20} color="#22C55E" />
                  </Pressable>
                  <Pressable onPress={cancelEdit}>
                    <Ionicons name="close" size={20} color="#EF4444" />
                  </Pressable>
                </>
              ) : (
                <>
                  <Text style={styles.fieldValue}>{
                    field === 'firstName' ? firstName : field === 'lastName' ? lastName : email
                  }</Text>
                  <Pressable onPress={() => startEdit(field, field === 'firstName' ? firstName : field === 'lastName' ? lastName : email)}>
                    <Ionicons name="pencil" size={18} color="#2563EB" />
                  </Pressable>
                </>
              )}
            </View>
          </View>
        ))}

        <Pressable onPress={handleSave} disabled={loading} style={styles.saveButton}>
          <Text style={styles.saveButtonText}>{loading ? 'Saving...' : 'Save Changes'}</Text>
        </Pressable>

        <Text style={styles.footer}>Copyright © VS Code Coaching 2024 v.s.1.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  iconButton: { backgroundColor: '#F3F4F6', borderRadius: 20, padding: 12 },
  avatarSection: { alignItems: 'center', marginBottom: 24 },
  avatarWrapper: { position: 'relative' },
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#E5E7EB' },
  editAvatarBtn: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    backgroundColor: '#2563EB',
    borderRadius: 16,
    padding: 4,
  },
  name: { fontSize: 24, fontWeight: '700', color: '#1F2937', marginTop: 12 },
  email: { fontSize: 16, color: '#6B7280' },
  sectionTitle: { fontWeight: '700', fontSize: 16, color: '#1F2937', marginBottom: 8 },
  card: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  label: { fontSize: 13, color: '#6B7280' },
  fieldRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  input: {
    flex: 1,
    backgroundColor: 'transparent',
    color: '#1F2937',
    fontWeight: '700',
    fontSize: 16,
    padding: 0,
  },
  fieldValue: { flex: 1, fontSize: 16, color: '#1F2937', fontWeight: '700' },
  saveButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  saveButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  footer: { textAlign: 'center', color: '#9CA3AF', marginTop: 24, fontSize: 12 },
});