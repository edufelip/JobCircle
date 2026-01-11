import React, { createContext, useContext, useEffect, useState } from 'react';
import Purchases, { PurchasesEntitlementInfo } from 'react-native-purchases';
import { Platform } from 'react-native';
import { useAuth } from './AuthContext';

interface SubscriptionContextType {
  isPremium: boolean;
  loading: boolean;
  purchasePackage: (packageType: string) => Promise<void>;
  restorePurchases: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

// Placeholder API Keys - User needs to replace these
const API_KEYS = {
  apple: 'goog_PLACEHOLDER_APPLE',
  google: 'goog_PLACEHOLDER_GOOGLE'
};

export const SubscriptionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [isPremium, setIsPremium] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const setup = async () => {
      if (Platform.OS === 'web') {
        setLoading(false);
        return; // RevenueCat native SDK doesn't work on web
      }

      if (Platform.OS === 'ios') {
      if (Platform.OS === 'ios') {
        await Purchases.configure({ apiKey: API_KEYS.apple, appUserID: user?.id });
      } else if (Platform.OS === 'android') {
        await Purchases.configure({ apiKey: API_KEYS.google, appUserID: user?.id });
      }

      try {
        const purchaserInfo = await Purchases.getCustomerInfo();
        setIsPremium(purchaserInfo.entitlements.active['premium'] !== undefined);
      } catch (e) {
        console.error('Error fetching purchaser info', e);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      setup();
    }
  }, [user]);

  const purchasePackage = async (packageType: string) => {
    try {
      const offerings = await Purchases.getOfferings();
      if (offerings.current !== null && offerings.current.availablePackages.length > 0) {
        const pkg = offerings.current.availablePackages.find(p => p.packageType === packageType);
        if (pkg) {
          const { customerInfo } = await Purchases.purchasePackage(pkg);
          setIsPremium(customerInfo.entitlements.active['premium'] !== undefined);
        }
      }
    } catch (e: any) {
      if (!e.userCancelled) {
        console.error('Purchase failed', e);
      }
    }
  };

  const restorePurchases = async () => {
    try {
      const customerInfo = await Purchases.restorePurchases();
      setIsPremium(customerInfo.entitlements.active['premium'] !== undefined);
    } catch (e) {
      console.error('Restore failed', e);
    }
  };

  return (
    <SubscriptionContext.Provider value={{ isPremium, loading, purchasePackage, restorePurchases }}>
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};
