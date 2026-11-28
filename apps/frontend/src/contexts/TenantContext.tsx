import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import * as api from '../api';
import type { Feature, Tenant } from 'shared';

interface TenantContextType {
  currentTenant: Tenant | null;
  features: Feature[];
  hasFeature: (featureKey: string) => boolean;
  refetchFeatures: () => Promise<void>;
  isLoadingFeatures: boolean;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export function TenantProvider({ children }: { children: ReactNode }) {
  const { user, isSuperAdmin } = useAuth();
  const [currentTenant, setCurrentTenant] = useState<Tenant | null>(null);
  const [features, setFeatures] = useState<Feature[]>([]);
  const [isLoadingFeatures, setIsLoadingFeatures] = useState(false);

  const fetchFeatures = async () => {
    if (!isSuperAdmin && user) {
      setIsLoadingFeatures(true);
      try {
        const featureData = await api.getTenantFeatures();
        setFeatures(featureData);
      } catch (error) {
        console.error('Failed to fetch features:', error);
        setFeatures([]);
      } finally {
        setIsLoadingFeatures(false);
      }
    }
  };

  useEffect(() => {
    // Set current tenant from user data
    if (user && user.tenant) {
      setCurrentTenant(user.tenant);
    }
  }, [user]);

  const hasFeature = (featureKey: string) => {
    return features.some((f) => f.key === featureKey && f.isActive);
  };

  useEffect(() => {
    if (user && !isSuperAdmin) {
      fetchFeatures();
    }
  }, [user, isSuperAdmin]);

  return (
    <TenantContext.Provider
      value={{
        currentTenant,
        features,
        hasFeature,
        refetchFeatures: fetchFeatures,
        isLoadingFeatures,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
}

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error('useTenant must be used within TenantProvider');
  }
  return context;
};
