import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Franchise, franchises } from '@/data/franchiseData';

interface FranchiseContextType {
  selectedFranchise: Franchise | null;
  setSelectedFranchise: (franchise: Franchise | null) => void;
  availableFranchises: Franchise[];
  getFranchiseByPostcode: (postcode: string) => Franchise | null;
  isPostcodeSupported: (postcode: string) => boolean;
}

const FranchiseContext = createContext<FranchiseContextType | undefined>(undefined);

interface FranchiseProviderProps {
  children: ReactNode;
}

export const FranchiseProvider: React.FC<FranchiseProviderProps> = ({ children }) => {
  const [selectedFranchise, setSelectedFranchiseState] = useState<Franchise | null>(null);

  // Load selected franchise from localStorage on mount
  useEffect(() => {
    const savedFranchiseId = localStorage.getItem('selectedFranchise');
    if (savedFranchiseId) {
      const franchise = franchises.find(f => f.id === savedFranchiseId);
      if (franchise) {
        setSelectedFranchiseState(franchise);
      }
    }
  }, []);

  // Save selected franchise to localStorage
  const setSelectedFranchise = (franchise: Franchise | null) => {
    setSelectedFranchiseState(franchise);
    if (franchise) {
      localStorage.setItem('selectedFranchise', franchise.id);
    } else {
      localStorage.removeItem('selectedFranchise');
      // Clear dismissal state when franchise is cleared, so popup can appear again
      localStorage.removeItem('franchiseSelectorDismissed');
    }
  };

  const getFranchiseByPostcode = (postcode: string): Franchise | null => {
    const area = postcode.replace(/\s+/g, '').toUpperCase().match(/^([A-Z]{1,2}\d{1,2})/)?.[1];
    
    if (!area) return null;

    for (const franchise of franchises) {
      if (franchise.deliveryAreas.includes(area)) {
        return franchise;
      }
    }
    
    return null;
  };

  const isPostcodeSupported = (postcode: string): boolean => {
    return getFranchiseByPostcode(postcode) !== null;
  };

  const value: FranchiseContextType = {
    selectedFranchise,
    setSelectedFranchise,
    availableFranchises: franchises,
    getFranchiseByPostcode,
    isPostcodeSupported
  };

  return (
    <FranchiseContext.Provider value={value}>
      {children}
    </FranchiseContext.Provider>
  );
};

export const useFranchise = (): FranchiseContextType => {
  const context = useContext(FranchiseContext);
  if (context === undefined) {
    throw new Error('useFranchise must be used within a FranchiseProvider');
  }
  return context;
};