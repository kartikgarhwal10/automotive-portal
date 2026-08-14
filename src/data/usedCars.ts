export interface UsedCar {
  id: string;
  brand: string;
  model: string;
  variant: string;
  price: number; // In Lakhs, e.g. 14.25
  year: number; // e.g. 2023
  kmDriven: number; // e.g. 32000
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'CNG' | 'Hybrid';
  transmission: 'Manual' | 'Automatic' | 'CVT' | 'DCT';
  ownerType: 'First' | 'Second' | 'Third';
  city: 'Delhi' | 'Mumbai' | 'Jaipur' | 'Bangalore' | 'Ahmedabad';
  image: string;
  isCertified: boolean;
  isInspected: boolean;
  hasWarranty: boolean;
  noAccident: boolean;
  verifiedDealer: boolean;
  dealerName: string;
  shortHighlight: string;
}

export const usedCarsData: UsedCar[] = [
  {
    id: 'used-1',
    brand: 'Hyundai',
    model: 'Creta',
    variant: '1.5 SX (O) Automatic',
    price: 14.25,
    year: 2023,
    kmDriven: 32000,
    fuel: 'Petrol',
    transmission: 'Automatic',
    ownerType: 'First',
    city: 'Jaipur',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    isCertified: true,
    isInspected: true,
    hasWarranty: true,
    noAccident: true,
    verifiedDealer: true,
    dealerName: 'Apex Wheels Jaipur',
    shortHighlight: 'Single owner, pristine paint, verified service record'
  },
  {
    id: 'used-2',
    brand: 'Tata',
    model: 'Nexon',
    variant: '1.2 Creative+ Petrol MT',
    price: 8.45,
    year: 2022,
    kmDriven: 24000,
    fuel: 'Petrol',
    transmission: 'Manual',
    ownerType: 'First',
    city: 'Delhi',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    isCertified: true,
    isInspected: true,
    hasWarranty: false,
    noAccident: true,
    verifiedDealer: true,
    dealerName: 'Capital Automotive',
    shortHighlight: 'Scratchless condition, bumper-to-bumper insurance active'
  },
  {
    id: 'used-3',
    brand: 'Mahindra',
    model: 'Scorpio-N',
    variant: '2.2 Z8L Diesel AT 4WD',
    price: 21.50,
    year: 2023,
    kmDriven: 18500,
    fuel: 'Diesel',
    transmission: 'Automatic',
    ownerType: 'First',
    city: 'Mumbai',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    isCertified: true,
    isInspected: true,
    hasWarranty: true,
    noAccident: true,
    verifiedDealer: true,
    dealerName: 'Mumbai Prime SUV Centre',
    shortHighlight: 'Fully loaded, off-road package, dealer warranty'
  },
  {
    id: 'used-4',
    brand: 'Maruti Suzuki',
    model: 'Swift',
    variant: '1.2 VXi Petrol MT',
    price: 5.60,
    year: 2021,
    kmDriven: 41000,
    fuel: 'Petrol',
    transmission: 'Manual',
    ownerType: 'Second',
    city: 'Ahmedabad',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80',
    isCertified: false,
    isInspected: true,
    hasWarranty: false,
    noAccident: true,
    verifiedDealer: false,
    dealerName: 'Direct Seller',
    shortHighlight: 'Very high mileage return, direct individual sale'
  },
  {
    id: 'used-5',
    brand: 'Hyundai',
    model: 'Creta',
    variant: '1.5 S Diesel Manual',
    price: 11.20,
    year: 2022,
    kmDriven: 48000,
    fuel: 'Diesel',
    transmission: 'Manual',
    ownerType: 'First',
    city: 'Bangalore',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    isCertified: true,
    isInspected: true,
    hasWarranty: true,
    noAccident: false,
    verifiedDealer: true,
    dealerName: 'Southern Star Cars',
    shortHighlight: 'Minor bumper replacement, engine certified'
  },
  {
    id: 'used-6',
    brand: 'Maruti Suzuki',
    model: 'Swift',
    variant: '1.2 ZXi AMT Petrol',
    price: 6.95,
    year: 2023,
    kmDriven: 12000,
    fuel: 'Petrol',
    transmission: 'Automatic',
    ownerType: 'First',
    city: 'Jaipur',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80',
    isCertified: true,
    isInspected: true,
    hasWarranty: true,
    noAccident: true,
    verifiedDealer: true,
    dealerName: 'Apex Wheels Jaipur',
    shortHighlight: 'Like new condition, extremely low mileage run'
  }
];
