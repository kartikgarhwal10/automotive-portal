import React, { createContext, useContext, useState } from 'react';

export type City = 'Delhi' | 'Mumbai' | 'Jaipur' | 'Bangalore' | 'Ahmedabad';

interface LocationContextType {
  city: City;
  setCity: (city: City) => void;
  getOnRoadPriceBreakdown: (
    exShowroomLakh: number,
    category: 'car' | 'bike'
  ) => {
    exShowroom: number;
    roadTax: number;
    insurance: number;
    registration: number;
    handlingCharges: number;
    total: number;
  };
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [city, setCityState] = useState<City>(() => {
    const saved = localStorage.getItem('user-city');
    return (saved as City) || 'Delhi';
  });

  const setCity = (newCity: City) => {
    setCityState(newCity);
    localStorage.setItem('user-city', newCity);
  };

  const getOnRoadPriceBreakdown = (exShowroomLakh: number, category: 'car' | 'bike') => {
    // Standard multipliers based on Indian regional taxation rates
    let roadTaxRate = 0.10; // Delhi base
    let insuranceRate = 0.045; // Comprehensive + Third Party
    let registrationFee = 0.01; // Registration/Plate fee
    let handlingCharges = 0.15; // In Lakhs (dealer charges + fastag + logistics) e.g. 15,000

    if (category === 'bike') {
      roadTaxRate = 0.08;
      insuranceRate = 0.035;
      registrationFee = 0.005;
      handlingCharges = 0.04; // 4,000
    }

    switch (city) {
      case 'Mumbai':
        roadTaxRate = category === 'car' ? 0.12 : 0.09;
        insuranceRate = 0.048;
        handlingCharges = category === 'car' ? 0.18 : 0.05;
        break;
      case 'Bangalore':
        roadTaxRate = category === 'car' ? 0.15 : 0.12; // Karnataka is notoriously high
        insuranceRate = 0.05;
        handlingCharges = category === 'car' ? 0.22 : 0.06;
        break;
      case 'Jaipur':
        roadTaxRate = category === 'car' ? 0.095 : 0.075;
        insuranceRate = 0.042;
        handlingCharges = category === 'car' ? 0.12 : 0.035;
        break;
      case 'Ahmedabad':
        roadTaxRate = category === 'car' ? 0.085 : 0.065;
        insuranceRate = 0.040;
        handlingCharges = category === 'car' ? 0.10 : 0.030;
        break;
      case 'Delhi':
      default:
        // Already set
        break;
    }

    const roadTax = exShowroomLakh * roadTaxRate;
    const insurance = exShowroomLakh * insuranceRate;
    const registration = exShowroomLakh * registrationFee;
    const total = exShowroomLakh + roadTax + insurance + registration + handlingCharges;

    return {
      exShowroom: exShowroomLakh,
      roadTax: Math.round(roadTax * 100) / 100,
      insurance: Math.round(insurance * 100) / 100,
      registration: Math.round(registration * 100) / 100,
      handlingCharges: Math.round(handlingCharges * 100) / 100,
      total: Math.round(total * 100) / 100
    };
  };

  return (
    <LocationContext.Provider value={{ city, setCity, getOnRoadPriceBreakdown }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};
