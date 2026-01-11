import React from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity, ActivityIndicator, Platform } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useSubscription } from '../context/SubscriptionContext';
import { Crown, LogOut } from 'lucide-react-native';

export const SettingsScreen = () => {
  const { signOut, user } = useAuth();
  const { isPremium, loading, purchasePackage, restorePurchases } = useSubscription();

  return (
    <View style={styles.container}>
      <View style={styles.profileSection}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>{user?.displayName?.charAt(0) || 'U'}</Text>
        </View>
        <Text style={styles.userName}>{user?.displayName || 'User'}</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
      </View>

      {Platform.OS !== 'web' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Subscription</Text>
          <View style={styles.subscriptionCard}>
            {isPremium ? (
              <View style={styles.premiumBadge}>
                <Crown size={20} color="#FFD700" />
                <Text style={styles.premiumText}>Premium Member</Text>
              </View>
            ) : (
              <>
                <Text style={styles.freeText}>You are currently on the Free Plan</Text>
                <TouchableOpacity 
                  style={styles.upgradeButton} 
                  onPress={() => purchasePackage('ANNUAL')}
                  disabled={loading}
                  testID="upgradePremiumButton"
                >
                  {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.upgradeButtonText}>Upgrade to Premium</Text>}
                </TouchableOpacity>
                <TouchableOpacity style={styles.restoreButton} onPress={restorePurchases}>
                  <Text style={styles.restoreText}>Restore Purchases</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      )}

      <TouchableOpacity 
        style={styles.signOutButton} 
        onPress={signOut}
        testID="signOutButton"
      >
        <LogOut size={20} color="#F44336" />
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  profileSection: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#6200EE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#888',
    textTransform: 'uppercase',
    marginBottom: 10,
    marginLeft: 5,
  },
  subscriptionCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  premiumText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#B8860B',
    marginLeft: 10,
  },
  freeText: {
    textAlign: 'center',
    fontSize: 15,
    color: '#444',
    marginBottom: 15,
  },
  upgradeButton: {
    backgroundColor: '#6200EE',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  upgradeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  restoreButton: {
    marginTop: 15,
    alignItems: 'center',
  },
  restoreText: {
    color: '#666',
    fontSize: 14,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
    marginBottom: 40,
    padding: 20,
  },
  signOutText: {
    color: '#F44336',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 10,
  }
});