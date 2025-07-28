import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  TextInput,
  Pressable,
  TouchableOpacity,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  Alert,
  StyleSheet,
  KeyboardTypeOptions
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useAuth } from '../../contexts/AuthContext'

export default function SignupScreen() {
  const router = useRouter()
  const { signup, isLoading, error, clearError } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [selectedGender, setSelectedGender] = useState('')
  const [showGenderDropdown, setShowGenderDropdown] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [password, setPassword] = useState('')

  const genderOptions = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other', value: 'other' },
    { label: 'Prefer not to say', value: 'prefer-not-to-say' }
  ]

  useEffect(() => {
    clearError()
  }, [clearError])

  const handleGenderSelect = (gender : any) => {
    setSelectedGender(gender.value)
    setShowGenderDropdown(false)
  }

  const handleLogin = () => router.push('/auth' as any)

  const handleSignup = async () => {
    if (!firstName || !lastName || !email || !phoneNumber || !password || !selectedGender) {
      Alert.alert('Error', 'Please fill in all fields')
      return
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long')
      return
    }

    try {
      const userData = {
        firstName,
        lastName,
        email,
        password,
        phoneNumber: parseInt(phoneNumber),
        gender: selectedGender.charAt(0).toUpperCase() + selectedGender.slice(1).toLowerCase()
      }

      await signup(userData, true)
    //   router.navigate('/(tabs)/Batches')
    } catch (error: any) {
      Alert.alert('Signup Failed', error.message || 'Something went wrong')
    }
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          <Text style={styles.title}>Create Your Account</Text>
          <Text style={styles.subtitle}>Sign up to get started</Text>

          {[
            { label: 'First Name', value: firstName, setValue: setFirstName, placeholder: 'Enter your first name' },
            { label: 'Last Name', value: lastName, setValue: setLastName, placeholder: 'Enter your last name' },
            { label: 'Email', value: email, setValue: setEmail, placeholder: 'Enter your Email', keyboardType: 'email-address' as KeyboardTypeOptions },
            { label: 'Phone Number', value: phoneNumber, setValue: setPhoneNumber, placeholder: 'Enter your phone number', keyboardType: 'phone-pad' as KeyboardTypeOptions }
          ].map(({ label, value, setValue, placeholder, keyboardType = 'default' }, index) => (
            <View key={index} style={styles.inputGroup}>
              <Text style={styles.label}>{label}</Text>
              <TextInput
                placeholder={placeholder}
                value={value}
                onChangeText={setValue}
                style={styles.input}
                keyboardType={keyboardType}
              />
            </View>
          ))}

          {/* Gender Dropdown */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Gender</Text>
            <Pressable onPress={() => setShowGenderDropdown(!showGenderDropdown)} style={styles.dropdown}>
              <View style={styles.dropdownContent}>
                <Text style={selectedGender ? styles.dropdownText : styles.placeholderText}>
                  {selectedGender
                    ? genderOptions.find(g => g.value === selectedGender)?.label
                    : 'Select gender'}
                </Text>
                <Ionicons name={showGenderDropdown ? 'chevron-up' : 'chevron-down'} size={20} color="#9CA3AF" />
              </View>
            </Pressable>
            {showGenderDropdown && (
              <View style={styles.dropdownList}>
                {genderOptions.map((option, i) => (
                  <Pressable
                    key={option.value}
                    onPress={() => handleGenderSelect(option)}
                    style={styles.dropdownItem}
                  >
                    <Text style={styles.dropdownText}>{option.label}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </View>

          {/* Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordWrapper}>
              <TextInput
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                style={styles.input}
              />
              <Pressable style={styles.eyeIcon} onPress={() => setShowPassword(prev => !prev)}>
                <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color="#9CA3AF" />
              </Pressable>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: isLoading ? '#9CA3AF' : '#3B82F6' }]}
            onPress={handleSignup}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>{isLoading ? 'Signing up...' : 'Sign up'}</Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <View style={styles.footerRow}>
              <Text style={styles.footerText}>I have an account? </Text>
              <Text style={styles.footerLink} onPress={handleLogin}>Login</Text>
            </View>
            <Text style={styles.terms}>
              By signing up or logging in I accept the app's{'\n'}
              <Text style={styles.link}>Terms of Services</Text> and <Text style={styles.link}>Privacy Policy</Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContainer: { flexGrow: 1 },
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 24,
    paddingVertical: 32
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'Poppins'
  },
  subtitle: {
    fontSize: 16,
    color: '#3B82F6',
    marginBottom: 24
  },
  inputGroup: {
    marginBottom: 16
  },
  label: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8
  },
  input: {
    height: 50,
    borderRadius: 8,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    color: '#111827'
  },
  passwordWrapper: {
    position: 'relative',
    justifyContent: 'center'
  },
  eyeIcon: {
    position: 'absolute',
    right: 12,
    top: 15
  },
  dropdown: {
    height: 50,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    paddingHorizontal: 16
  },
  dropdownContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  dropdownText: {
    fontSize: 16,
    color: '#374151'
  },
  placeholderText: {
    fontSize: 16,
    color: '#9CA3AF'
  },
  dropdownList: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    marginTop: 4,
    elevation: 4,
    zIndex: 10
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6'
  },
  button: {
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24
  },
  buttonText: {
    color: 'white',
    fontSize: 16
  },
  footer: {
    justifyContent: 'flex-end',
    paddingBottom: 20
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16
  },
  footerText: {
    fontSize: 14,
    color: '#6B7280'
  },
  footerLink: {
    fontSize: 14,
    color: '#3B82F6'
  },
  terms: {
    textAlign: 'center',
    fontSize: 12,
    color: '#6B7280'
  },
  link: {
    color: '#3B82F6'
  }
})
