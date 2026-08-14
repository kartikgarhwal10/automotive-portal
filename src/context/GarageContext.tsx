import React, { createContext, useContext, useState, useEffect } from 'react';
import { vehiclesData } from '../data/vehicles';

interface GarageContextType {
  wishlist: string[]; // vehicle IDs
  compareList: string[]; // vehicle IDs
  recentlyViewed: string[]; // vehicle IDs
  addToWishlist: (id: string) => void;
  removeFromWishlist: (id: string) => void;
  toggleWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  addToCompare: (id: string) => { success: boolean; message: string };
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  isInCompare: (id: string) => boolean;
  addToRecentlyViewed: (id: string) => void;
}

const GarageContext = createContext<GarageContextType | undefined>(undefined);

export const GarageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem('garage-wishlist') || '[]');
  });

  const [compareList, setCompareList] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem('garage-compare') || '[]');
  });

  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem('garage-recent') || '[]');
  });

  useEffect(() => {
    localStorage.setItem('garage-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('garage-compare', JSON.stringify(compareList));
  }, [compareList]);

  useEffect(() => {
    localStorage.setItem('garage-recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const addToWishlist = (id: string) => {
    if (!wishlist.includes(id)) {
      setWishlist((prev) => [...prev, id]);
    }
  };

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) => prev.filter((item) => item !== id));
  };

  const toggleWishlist = (id: string) => {
    if (wishlist.includes(id)) {
      removeFromWishlist(id);
    } else {
      addToWishlist(id);
    }
  };

  const isInWishlist = (id: string) => wishlist.includes(id);

  const addToCompare = (id: string): { success: boolean; message: string } => {
    const vehicleToAdd = vehiclesData.find((v) => v.id === id);
    if (!vehicleToAdd) return { success: false, message: 'Vehicle not found' };

    // Prevent comparing more than 2 vehicles
    if (compareList.length >= 2) {
      return { success: false, message: 'You can compare a maximum of 2 vehicles' };
    }

    // Check category mismatch
    if (compareList.length > 0) {
      const firstCompareId = compareList[0];
      const firstVehicle = vehiclesData.find((v) => v.id === firstCompareId);
      if (firstVehicle && firstVehicle.category !== vehicleToAdd.category) {
        return {
          success: false,
          message: `Cannot compare a ${firstVehicle.category} with a ${vehicleToAdd.category}`
        };
      }
    }

    if (!compareList.includes(id)) {
      setCompareList((prev) => [...prev, id]);
      return { success: true, message: 'Added to comparison list' };
    }

    return { success: true, message: 'Already in comparison list' };
  };

  const removeFromCompare = (id: string) => {
    setCompareList((prev) => prev.filter((item) => item !== id));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const isInCompare = (id: string) => compareList.includes(id);

  const addToRecentlyViewed = (id: string) => {
    setRecentlyViewed((prev) => {
      // Remove duplicates and put the new ID at the beginning
      const filtered = prev.filter((item) => item !== id);
      const updated = [id, ...filtered];
      // Keep only the 10 most recent vehicles
      return updated.slice(0, 10);
    });
  };

  return (
    <GarageContext.Provider
      value={{
        wishlist,
        compareList,
        recentlyViewed,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        addToRecentlyViewed
      }}
    >
      {children}
    </GarageContext.Provider>
  );
};

export const useGarage = () => {
  const context = useContext(GarageContext);
  if (!context) {
    throw new Error('useGarage must be used within a GarageProvider');
  }
  return context;
};
