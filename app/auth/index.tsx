import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  Alert
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useAuth } from '../../contexts/AuthContext'

export default function LoginScreen() {
  const router = useRouter()
  const { login, isLoading, error, clearError } = useAuth()

  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    clearError()
  }, [clearError])

  const handleGetStarted = () => {
    router.navigate('/auth/signup')
  }

  const handleSignIn = async () => {
    router.navigate('/(tabs)/Batches')
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields')
      return
    }

    try {
      await login({ email, password }, true)
    //   router.navigate('/(tabs)/Batches')
    } catch (error: any) {
      Alert.alert('Login Failed', error.message || 'Something went wrong')
    }
  }

  const handleForgotPassword = () => {
    Alert.alert('Forgot Password', 'This feature will be implemented soon')
  }

  const handleGoogleLogin = () => {
    Alert.alert('Google Login', 'This feature will be implemented soon')
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back !!</Text>
        <Text style={styles.subtitle}>Login to continue</Text>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordWrapper}>
          <TextInput
            style={[styles.input, { paddingRight: 40 }]}
            placeholder="Enter your password"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <Pressable
            onPress={() => setShowPassword((prev) => !prev)}
            style={styles.eyeIcon}
          >
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="gray"
            />
          </Pressable>
        </View>
      </View>

      <View style={styles.rememberForgot}>
        <TouchableOpacity
          style={styles.checkboxRow}
          onPress={() => setRememberMe(!rememberMe)}
        >
          <View
            style={[
              styles.checkbox,
              {
                backgroundColor: rememberMe ? 'blue' : 'white',
                borderColor: rememberMe ? 'blue' : '#ccc'
              }
            ]}
          >
            {rememberMe && (
              <Ionicons name="checkmark" size={16} color="white" />
            )}
          </View>
          <Text style={styles.rememberText}>Remember Me</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleForgotPassword}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: isLoading ? '#ccc' : 'blue' }]}
        onPress={handleSignIn}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          {isLoading ? 'Signing In...' : 'Sign In'}
        </Text>
      </TouchableOpacity>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.dividerText}>Or login with</Text>
        <View style={styles.line} />
      </View>

      <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin}>
        <View style={styles.googleContent}>
          <Ionicons name="logo-google" size={20} color="#4285F4" />
          <Text style={styles.googleText}>Continue with Google</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.footer}>
        <View style={styles.signupRow}>
          <Text style={styles.rememberText}>Don't have an account? </Text>
          <Text style={styles.signupText} onPress={handleGetStarted}>
            Sign Up
          </Text>
        </View>

        <Text style={styles.termsText}>
          By signing up or logging in, I accept the app's{'\n'}
          <Text style={styles.linkText}>Terms of Services</Text> and{' '}
          <Text style={styles.linkText}>Privacy Policy</Text>
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
    backgroundColor: 'white'
  },
  header: {
    marginTop: 32,
    marginBottom: 24
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'Poppins'
  },
  subtitle: {
    fontSize: 16,
    color: 'blue',
    marginBottom: 24
  },
  inputGroup: {
    marginBottom: 16
  },
  label: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 8
  },
  input: {
    height: 50,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16
  },
  passwordWrapper: {
    position: 'relative'
  },
  eyeIcon: {
    position: 'absolute',
    right: 12,
    top: 15
  },
  rememberForgot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8
  },
  rememberText: {
    fontSize: 14,
    color: 'gray'
  },
  forgotText: {
    fontSize: 14,
    color: 'blue'
  },
  button: {
    height: 50,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600'
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: 'gray'
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#e0e0e0'
  },
  googleButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32
  },
  googleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  googleText: {
    fontSize: 16,
    color: 'black'
  },
  footer: {
    flex: 1,
    justifyContent: 'flex-end'
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16
  },
  signupText: {
    fontSize: 14,
    color: 'blue'
  },
  termsText: {
    textAlign: 'center',
    fontSize: 12,
    color: 'gray'
  },
  linkText: {
    color: 'blue'
  }
})
