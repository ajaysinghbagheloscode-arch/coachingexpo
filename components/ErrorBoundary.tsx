import React, { Component, ErrorInfo, ReactNode } from 'react';
import { View, Alert, Text, TouchableOpacity, ScrollView, Platform } from 'react-native';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined });
  };

  handleReportError = () => {
    Alert.alert(
      'Report Error',
      'This feature will be implemented soon. For now, please try restarting the app.',
      [{ text: 'OK' }]
    );
  };

  render() {
    if (this.state.hasError) {
      return (
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'white',
            padding: 24,
          }}
        >
          <View style={{ alignItems: 'center', maxWidth: 300 }}>
            <Text style={{ fontSize: 24, fontWeight: '600', color: '#1F2937', textAlign: 'center' }}>
              Oops! Something went wrong
            </Text>

            <Text style={{ fontSize: 16, color: '#6B7280', textAlign: 'center', lineHeight: 24, marginTop: 12 }}>
              We're sorry, but something unexpected happened. Please try again or contact support if the problem persists.
            </Text>

            {__DEV__ && this.state.error && (
              <View style={{ backgroundColor: '#F3F4F6', padding: 16, borderRadius: 8, marginTop: 16, width: '100%' }}>
                <Text
                  style={{
                    fontSize: 12,
                    color: '#374151',
                    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
                  }}
                >
                  {this.state.error.message}
                </Text>
              </View>
            )}

            <View style={{ width: '100%', marginTop: 24 }}>
              <TouchableOpacity
                onPress={this.handleRetry}
                style={{
                  backgroundColor: '#3B82F6',
                  height: 48,
                  borderRadius: 8,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: 12,
                }}
              >
                <Text style={{ color: 'white', fontSize: 16, fontWeight: '500' }}>Try Again</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={this.handleReportError}
                style={{
                  backgroundColor: 'transparent',
                  borderColor: '#D1D5DB',
                  borderWidth: 1,
                  height: 48,
                  borderRadius: 8,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: '#374151', fontSize: 16 }}>Report Issue</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      );
    }

    return this.props.children;
  }
}
