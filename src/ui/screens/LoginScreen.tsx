import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';

export const LoginScreen = () => {
  const { signInWithGoogle } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Job Circle</Text>
      <Text style={styles.subtitle}>Private, cloud-synced work timeline</Text>
      <TouchableOpacity 
        onPress={signInWithGoogle} 
        testID="googleSignInButton"
        style={{ backgroundColor: '#007AFF', padding: 15, borderRadius: 10 }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Sign in with Google</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
});
