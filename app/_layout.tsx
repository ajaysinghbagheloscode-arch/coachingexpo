import { useEffect, useState } from 'react'
import { useColorScheme } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native'
import { useFonts } from 'expo-font'
import { SplashScreen, Stack } from 'expo-router'
import { useAuth, AuthProvider } from '@/contexts/AuthContext'

function AppNavigator() {
  const colorScheme = useColorScheme()
  const { isAuthenticated, isLoading } = useAuth()

  // Determine initial route based on authentication status
  const getInitialRoute = () => {
    if (isLoading) {
      return 'index' // Show loading screen
    }
    if (isAuthenticated) {
      return '(tabs)' // Go to main app
    }
    return 'auth/index' // Go to login
  }
  
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack initialRouteName={getInitialRoute()}>
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="auth/index"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="auth/signup"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="batch/[id]"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="chapters/[chapter]"
          options={{
            headerShown:true,
            title: 'All Content',
          }}
        />
        <Stack.Screen
          name="video-player"
          options={{
            headerShown:false,
          }}
        />
        <Stack.Screen
          name="testseries/index"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="testseries/[id]"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="testseries/attempt/[attemptId]"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="testseries/attempt/TestScreen"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="testseries/attempt/ResultScreen"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="account/index"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="account/accountsettings"
          options={{
            headerTitle:"App Settings"
          }}
        />
        <Stack.Screen
          name="lecture-detail"
          options={{
            headerShown: true,
            title: 'Lecture Detail',
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}