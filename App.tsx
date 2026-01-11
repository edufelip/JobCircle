import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/ui/context/AuthContext';
import { EnvironmentProvider } from './src/ui/context/EnvironmentContext';
import { SubscriptionProvider } from './src/ui/context/SubscriptionContext';
import { DependencyProvider } from './src/ui/context/DependencyContext';
import { RootNavigator } from './src/ui/navigation/RootNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { OfflineIndicator } from './src/ui/components/OfflineIndicator';
import Toast from 'react-native-toast-message';

export default function App() {
  return (
    <SafeAreaProvider>
      <OfflineIndicator />
      <DependencyProvider>
...
        <AuthProvider>
          <SubscriptionProvider>
            <EnvironmentProvider>
              <RootNavigator />
              <StatusBar style="auto" />
            </EnvironmentProvider>
          </SubscriptionProvider>
        </AuthProvider>
      </DependencyProvider>
      <Toast />
    </SafeAreaProvider>
  );
}