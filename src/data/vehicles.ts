export interface Variant {
  name: string;
  priceExShowroom: number; // In Lakhs, e.g., 11.11
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'CNG' | 'Hybrid';
  transmission: 'Manual' | 'Automatic' | 'CVT' | 'DCT' | 'Single Speed';
  mileage: string; // e.g. "18 kmpl" or "150 km/charge"
}

export interface SpecificationGroup {
  engine?: {
    type: string;
    displacement: string; // e.g. "1497 cc"
    power: string; // e.g. "113 bhp @ 6300 rpm"
    torque: string; // e.g. "144 Nm @ 4500 rpm"
  };
  dimensions?: {
    length: string; // e.g. "4300 mm"
    width: string; // e.g. "1790 mm"
    height: string; // e.g. "1635 mm"
    wheelbase: string; // e.g. "2610 mm"
    groundClearance: string; // e.g. "190 mm"
    bootSpace: string; // e.g. "433 litres"
  };
  performance?: {
    mileage: string;
    topSpeed: string; // e.g. "170 km/h"
    zeroToHundred: string; // e.g. "10.5 sec"
  };
  safety?: {
    airbags: string; // e.g. "6 Airbags"
    abs: boolean;
    esc: boolean;
    adas: boolean;
    ncapRating: string; // e.g. "5 Star (GNCAP)"
  };
}

export interface Vehicle {
  id: string;
  category: 'car' | 'bike';
  brand: string;
  model: string;
  slug: string;
  priceMin: number; // In Lakhs, e.g. 11.11
  priceMax: number; // In Lakhs, e.g. 20.30
  rating: number; // e.g. 4.5
  ratingBreakdown: {
    design: number;
    performance: number;
    comfort: number;
    features: number;
    safety: number;
    value: number;
  };
  fuelTypes: ('Petrol' | 'Diesel' | 'Electric' | 'CNG' | 'Hybrid')[];
  transmissions: ('Manual' | 'Automatic' | 'CVT' | 'DCT' | 'Single Speed')[];
  bodyType: string; // e.g. "SUV", "Sedan", "Sports", "Cruiser"
  seating: number; // e.g. 5, 7, 2
  mileageRange: string; // e.g. "17 - 21 kmpl"
  image: string; // High-res image URL
  images: string[]; // Thumbnail strip
  variants: Variant[];
  features: string[];
  specifications: SpecificationGroup;
  pros: string[];
  cons: string[];
  launchDate?: string; // For upcoming vehicles, e.g. "Dec 2026"
  isUpcoming?: boolean;
  isElectric?: boolean;
  isPopular?: boolean;
  shortDescription: string;
}

export const vehiclesData: Vehicle[] = [
  // --- CARS ---
  {
    id: 'car-1',
    category: 'car',
    brand: 'Hyundai',
    model: 'Creta',
    slug: 'hyundai-creta',
    priceMin: 11.11,
    priceMax: 20.30,
    rating: 4.6,
    ratingBreakdown: { design: 4.5, performance: 4.4, comfort: 4.7, features: 4.8, safety: 4.5, value: 4.6 },
    fuelTypes: ['Petrol', 'Diesel'],
    transmissions: ['Manual', 'Automatic', 'CVT'],
    bodyType: 'SUV',
    seating: 5,
    mileageRange: '17.4 - 21.8 kmpl',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80'
    ],
    isPopular: true,
    shortDescription: 'The segment leader in compact SUVs, offering cutting-edge technology, premium interiors, and versatile engine options.',
    features: ['Panoramic Sunroof', '10.25-inch Touchscreen', 'ADAS Level 2', 'Ventilated Front Seats', '360 Degree Camera', 'Bose Premium Audio'],
    pros: ['Premium dashboard layout & comfort', 'Highly refined diesel engine', 'Advanced ADAS & safety features'],
    cons: ['Firm ride over deep potholes', 'No AWD variant available', 'Top-end trims are relatively expensive'],
    variants: [
      { name: 'E 1.5 Petrol MT', priceExShowroom: 11.11, fuel: 'Petrol', transmission: 'Manual', mileage: '17.4 kmpl' },
      { name: 'EX 1.5 Petrol MT', priceExShowroom: 12.35, fuel: 'Petrol', transmission: 'Manual', mileage: '17.4 kmpl' },
      { name: 'SX Tech 1.5 CVT', priceExShowroom: 16.95, fuel: 'Petrol', transmission: 'CVT', mileage: '17.7 kmpl' },
      { name: 'SX (O) 1.5 Diesel AT', priceExShowroom: 20.30, fuel: 'Diesel', transmission: 'Automatic', mileage: '21.8 kmpl' }
    ],
    specifications: {
      engine: {
        type: '1.5L CRDi Diesel / 1.5L MPi Petrol',
        displacement: '1493 cc / 1497 cc',
        power: '113 bhp @ 4000 rpm / 113 bhp @ 6300 rpm',
        torque: '250 Nm @ 1500 rpm / 143.8 Nm @ 4500 rpm'
      },
      dimensions: {
        length: '4330 mm',
        width: '1790 mm',
        height: '1635 mm',
        wheelbase: '2610 mm',
        groundClearance: '190 mm',
        bootSpace: '433 litres'
      },
      performance: {
        mileage: '17.4 - 21.8 kmpl',
        topSpeed: '170 km/h',
        zeroToHundred: '10.8 sec'
      },
      safety: {
        airbags: '6 Airbags (Standard)',
        abs: true,
        esc: true,
        adas: true,
        ncapRating: '5 Star (Asean NCAP)'
      }
    }
  },
  {
    id: 'car-2',
    category: 'car',
    brand: 'Tata',
    model: 'Nexon',
    slug: 'tata-nexon',
    priceMin: 8.15,
    priceMax: 15.60,
    rating: 4.5,
    ratingBreakdown: { design: 4.6, performance: 4.2, comfort: 4.4, features: 4.6, safety: 4.9, value: 4.6 },
    fuelTypes: ['Petrol', 'Diesel', 'CNG'],
    transmissions: ['Manual', 'Automatic', 'DCT'],
    bodyType: 'SUV',
    seating: 5,
    mileageRange: '17.0 - 24.1 kmpl',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80'
    ],
    isPopular: true,
    shortDescription: 'India\'s safest compact SUV, offering a futuristic cabin, 5-star GNCAP rating, and multiple powertrain options.',
    features: ['Full Digital Cluster', 'Wireless Apple CarPlay/Android Auto', 'Sequential LED Indicators', 'Voice-Assisted Sunroof', 'Ventilated Seats'],
    pros: ['Top-tier 5-star structural safety', 'Comfortable ride over broken roads', 'Twin-cylinder CNG option with boot space'],
    cons: ['Rear seat space is tight for three adults', 'Infotainment system has minor lag', 'AMT gearbox is a bit jerky'],
    variants: [
      { name: 'Smart 1.2 Petrol MT', priceExShowroom: 8.15, fuel: 'Petrol', transmission: 'Manual', mileage: '17.4 kmpl' },
      { name: 'Pure 1.2 Petrol DCA', priceExShowroom: 11.50, fuel: 'Petrol', transmission: 'DCT', mileage: '17.0 kmpl' },
      { name: 'Creative 1.5 Diesel MT', priceExShowroom: 13.20, fuel: 'Diesel', transmission: 'Manual', mileage: '23.2 kmpl' },
      { name: 'Fearless+ S 1.5 Diesel AMT', priceExShowroom: 15.60, fuel: 'Diesel', transmission: 'Automatic', mileage: '23.2 kmpl' }
    ],
    specifications: {
      engine: {
        type: '1.2L Turbocharged Revotron / 1.5L Revotorq Diesel',
        displacement: '1199 cc / 1497 cc',
        power: '118 bhp @ 5500 rpm / 113 bhp @ 3750 rpm',
        torque: '170 Nm @ 1750 rpm / 260 Nm @ 1500 rpm'
      },
      dimensions: {
        length: '3995 mm',
        width: '1804 mm',
        height: '1620 mm',
        wheelbase: '2498 mm',
        groundClearance: '208 mm',
        bootSpace: '382 litres'
      },
      performance: {
        mileage: '17.0 - 23.2 kmpl',
        topSpeed: '165 km/h',
        zeroToHundred: '11.6 sec'
      },
      safety: {
        airbags: '6 Airbags (Standard)',
        abs: true,
        esc: true,
        adas: false,
        ncapRating: '5 Star (GNCAP - New Protocol)'
      }
    }
  },
  {
    id: 'car-3',
    category: 'car',
    brand: 'Mahindra',
    model: 'Scorpio-N',
    slug: 'mahindra-scorpio-n',
    priceMin: 13.85,
    priceMax: 24.54,
    rating: 4.7,
    ratingBreakdown: { design: 4.8, performance: 4.8, comfort: 4.6, features: 4.4, safety: 4.8, value: 4.7 },
    fuelTypes: ['Petrol', 'Diesel'],
    transmissions: ['Manual', 'Automatic'],
    bodyType: 'SUV',
    seating: 7,
    mileageRange: '12.5 - 16.2 kmpl',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80'
    ],
    isPopular: true,
    shortDescription: 'The "Big Daddy of SUVs" features body-on-frame toughness, mighty engines, 4WD capability, and modern road presence.',
    features: ['4XPLOR 4WD Terrain System', 'Sony 12-Speaker Sound System', 'Alexa Built-in', 'Dual-zone Climate Control', 'Electric Sunroof'],
    pros: ['Commands massive road presence', 'Powerful mStallion and mHawk engines', 'Exceptional highway stability'],
    cons: ['Inconvenient third-row seating', 'Body roll in sharp corners', 'Lacks features like ventilated seats'],
    variants: [
      { name: 'Z2 Petrol MT 7 STR', priceExShowroom: 13.85, fuel: 'Petrol', transmission: 'Manual', mileage: '12.5 kmpl' },
      { name: 'Z6 Diesel MT 7 STR', priceExShowroom: 16.89, fuel: 'Diesel', transmission: 'Manual', mileage: '14.0 kmpl' },
      { name: 'Z8 L Diesel AT 4WD', priceExShowroom: 24.54, fuel: 'Diesel', transmission: 'Automatic', mileage: '13.5 kmpl' }
    ],
    specifications: {
      engine: {
        type: '2.0L mStallion Turbo Petrol / 2.2L mHawk Diesel',
        displacement: '1997 cc / 2184 cc',
        power: '200 bhp @ 5000 rpm / 172 bhp @ 3500 rpm',
        torque: '380 Nm @ 1750 rpm / 400 Nm @ 1750 rpm'
      },
      dimensions: {
        length: '4662 mm',
        width: '1917 mm',
        height: '1857 mm',
        wheelbase: '2750 mm',
        groundClearance: '187 mm',
        bootSpace: '463 litres (folded)'
      },
      performance: {
        mileage: '12.5 - 15.4 kmpl',
        topSpeed: '180 km/h',
        zeroToHundred: '9.8 sec'
      },
      safety: {
        airbags: '6 Airbags',
        abs: true,
        esc: true,
        adas: false,
        ncapRating: '5 Star (GNCAP)'
      }
    }
  },
  {
    id: 'car-4',
    category: 'car',
    brand: 'Tata',
    model: 'Curvv EV',
    slug: 'tata-curvv-ev',
    priceMin: 17.49,
    priceMax: 21.99,
    rating: 4.8,
    ratingBreakdown: { design: 4.9, performance: 4.7, comfort: 4.5, features: 4.9, safety: 4.8, value: 4.6 },
    fuelTypes: ['Electric'],
    transmissions: ['Single Speed'],
    bodyType: 'Coupe',
    seating: 5,
    mileageRange: '502 - 585 km/charge',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80'],
    isPopular: true,
    isElectric: true,
    shortDescription: 'India\'s first mass-market SUV-Coupe EV offering a striking design, high-voltage architecture, and a long driving range.',
    features: ['55 kWh Battery Pack', 'Powered Tailgate with Gesture Control', '12.3-inch Cinematic Touchscreen', 'V2L & V2M Charging technology', 'Level 2 ADAS'],
    pros: ['Stunning SUV-Coupe styling', 'Excellent real-world range (>400 km)', 'Packed with tech features'],
    cons: ['Slightly limited rear headroom due to coupe line', 'Suspension setup is on the firmer side', 'Relatively new platform'],
    variants: [
      { name: 'Creative 45', priceExShowroom: 17.49, fuel: 'Electric', transmission: 'Single Speed', mileage: '502 km' },
      { name: 'Accomplished 55', priceExShowroom: 19.25, fuel: 'Electric', transmission: 'Single Speed', mileage: '585 km' },
      { name: 'Empowered+ A 55', priceExShowroom: 21.99, fuel: 'Electric', transmission: 'Single Speed', mileage: '585 km' }
    ],
    specifications: {
      engine: {
        type: 'Permanent Magnet Synchronous Motor',
        displacement: 'Electric (55 kWh battery)',
        power: '165 bhp',
        torque: '215 Nm'
      },
      dimensions: {
        length: '4308 mm',
        width: '1810 mm',
        height: '1630 mm',
        wheelbase: '2560 mm',
        groundClearance: '190 mm',
        bootSpace: '500 litres'
      },
      performance: {
        mileage: '585 km/charge',
        topSpeed: '160 km/h',
        zeroToHundred: '8.6 sec'
      },
      safety: {
        airbags: '6 Airbags',
        abs: true,
        esc: true,
        adas: true,
        ncapRating: '5 Star (Bharat NCAP Expected)'
      }
    }
  },
  {
    id: 'car-5',
    category: 'car',
    brand: 'Maruti Suzuki',
    model: 'Swift',
    slug: 'maruti-suzuki-swift',
    priceMin: 6.49,
    priceMax: 9.64,
    rating: 4.3,
    ratingBreakdown: { design: 4.4, performance: 4.1, comfort: 4.2, features: 4.3, safety: 3.8, value: 4.7 },
    fuelTypes: ['Petrol', 'CNG'],
    transmissions: ['Manual', 'Automatic'],
    bodyType: 'Hatchback',
    seating: 5,
    mileageRange: '24.8 - 25.7 kmpl',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80'],
    isPopular: false,
    shortDescription: 'The legendary hatchback returns in a fresh avatar, featuring a new Z-Series engine, higher efficiency, and modern design.',
    features: ['9-inch SmartPlay Pro+ Screen', 'Wireless Phone Charger', 'Suzuki Connect', 'LED Projector Headlamps', '6 Airbags standard'],
    pros: ['Outstanding fuel economy', 'Light and nimble city handling', 'Strong resale value and service network'],
    cons: ['3-cylinder engine has slight vibration', 'Build quality feels lightweight', 'Missing a proper automatic transmission (AMT instead)'],
    variants: [
      { name: 'LXi 1.2 Petrol', priceExShowroom: 6.49, fuel: 'Petrol', transmission: 'Manual', mileage: '24.8 kmpl' },
      { name: 'VXi 1.2 Petrol', priceExShowroom: 7.29, fuel: 'Petrol', transmission: 'Manual', mileage: '24.8 kmpl' },
      { name: 'ZXi+ 1.2 AMT', priceExShowroom: 9.64, fuel: 'Petrol', transmission: 'Automatic', mileage: '25.7 kmpl' }
    ],
    specifications: {
      engine: {
        type: '1.2L Z-Series 3-Cylinder Petrol',
        displacement: '1197 cc',
        power: '80 bhp @ 5700 rpm',
        torque: '112 Nm @ 4300 rpm'
      },
      dimensions: {
        length: '3860 mm',
        width: '1735 mm',
        height: '1520 mm',
        wheelbase: '2450 mm',
        groundClearance: '163 mm',
        bootSpace: '265 litres'
      },
      performance: {
        mileage: '24.8 - 25.7 kmpl',
        topSpeed: '160 km/h',
        zeroToHundred: '12.5 sec'
      },
      safety: {
        airbags: '6 Airbags (Standard)',
        abs: true,
        esc: true,
        adas: false,
        ncapRating: '3 Star (Euro NCAP)'
      }
    }
  },
  {
    id: 'car-upcoming-1',
    category: 'car',
    brand: 'Mahindra',
    model: 'XUV.e8',
    slug: 'mahindra-xuv-e8',
    priceMin: 25.00,
    priceMax: 30.00,
    rating: 4.8,
    ratingBreakdown: { design: 4.9, performance: 4.7, comfort: 4.8, features: 4.9, safety: 4.9, value: 4.5 },
    fuelTypes: ['Electric'],
    transmissions: ['Single Speed'],
    bodyType: 'SUV',
    seating: 7,
    mileageRange: '450 - 500 km/charge',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80'],
    isPopular: false,
    isUpcoming: true,
    isElectric: true,
    launchDate: 'Dec 2026',
    shortDescription: 'The electric successor of the famous XUV700, featuring a triple screen layout, advanced aerodynamic bodywork, and high power output.',
    features: ['Triple Screen Panoramic Dashboard', '80 kWh Battery Pack', 'All-Wheel Drive Option', 'ADAS Level 2+', 'Premium sound by Harman Kardon'],
    pros: ['Futuristic triple screen setup', 'Spacious 7-seater configuration', 'Advanced Born Electric platform (INGLO)'],
    cons: ['Expected high entry price', 'Will require premium charging infrastructure', 'Big vehicle weight affects city driving'],
    variants: [
      { name: 'XUV.e8 e40 RWD', priceExShowroom: 25.00, fuel: 'Electric', transmission: 'Single Speed', mileage: '400 km' },
      { name: 'XUV.e8 e80 AWD', priceExShowroom: 30.00, fuel: 'Electric', transmission: 'Single Speed', mileage: '500 km' }
    ],
    specifications: {
      engine: {
        type: 'Dual Electric Motors (AWD model)',
        displacement: 'Electric (80 kWh battery)',
        power: '280 bhp',
        torque: '450 Nm'
      },
      dimensions: {
        length: '4740 mm',
        width: '1900 mm',
        height: '1760 mm',
        wheelbase: '2762 mm',
        groundClearance: '200 mm',
        bootSpace: '480 litres'
      },
      performance: {
        mileage: '500 km/charge',
        topSpeed: '180 km/h',
        zeroToHundred: '6.9 sec'
      },
      safety: {
        airbags: '8 Airbags',
        abs: true,
        esc: true,
        adas: true,
        ncapRating: '5 Star (Targeted)'
      }
    }
  },
  {
    id: 'car-upcoming-2',
    category: 'car',
    brand: 'Hyundai',
    model: 'Creta EV',
    slug: 'hyundai-creta-ev',
    priceMin: 20.00,
    priceMax: 25.00,
    rating: 4.6,
    ratingBreakdown: { design: 4.6, performance: 4.5, comfort: 4.6, features: 4.7, safety: 4.6, value: 4.5 },
    fuelTypes: ['Electric'],
    transmissions: ['Single Speed'],
    bodyType: 'SUV',
    seating: 5,
    mileageRange: '450 km/charge',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80'],
    isPopular: false,
    isUpcoming: true,
    isElectric: true,
    launchDate: 'Mar 2026',
    shortDescription: 'The highly anticipated electric version of India\'s favorite compact SUV. Built to take on the Curvv EV and eVX.',
    features: ['45 kWh Battery Pack', 'Dual Screens (10.25-inch)', 'Aero Alloy Wheels', 'V2L Capability', 'New EV Brand UI'],
    pros: ['Established Creta styling and comfort', 'Proven platform', 'Excellent battery efficiency'],
    cons: ['Conversion EV platform (not dedicated)', 'Boot space could be smaller than Petrol version', 'No AWD expected'],
    variants: [
      { name: 'S EV Base', priceExShowroom: 20.00, fuel: 'Electric', transmission: 'Single Speed', mileage: '400 km' },
      { name: 'SX (O) EV', priceExShowroom: 25.00, fuel: 'Electric', transmission: 'Single Speed', mileage: '450 km' }
    ],
    specifications: {
      engine: {
        type: 'Single Front PMS Motor',
        displacement: 'Electric (45 kWh)',
        power: '138 bhp',
        torque: '255 Nm'
      },
      dimensions: {
        length: '4330 mm',
        width: '1790 mm',
        height: '1635 mm',
        wheelbase: '2610 mm',
        groundClearance: '180 mm',
        bootSpace: '400 litres'
      },
      performance: {
        mileage: '450 km/charge',
        topSpeed: '150 km/h',
        zeroToHundred: '9.2 sec'
      },
      safety: {
        airbags: '6 Airbags',
        abs: true,
        esc: true,
        adas: true,
        ncapRating: '5 Star (Targeted)'
      }
    }
  },

  // --- BIKES ---
  {
    id: 'bike-1',
    category: 'bike',
    brand: 'Royal Enfield',
    model: 'Classic 350',
    slug: 'royal-enfield-classic-350',
    priceMin: 1.93,
    priceMax: 2.25,
    rating: 4.7,
    ratingBreakdown: { design: 4.8, performance: 4.2, comfort: 4.8, features: 4.0, safety: 4.5, value: 4.6 },
    fuelTypes: ['Petrol'],
    transmissions: ['Manual'],
    bodyType: 'Cruiser',
    seating: 2,
    mileageRange: '35 - 37 kmpl',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80'],
    isPopular: true,
    shortDescription: 'The timeless retro cruiser powered by the modern J-Series engine, delivering the signature thump and supreme highway comfort.',
    features: ['Retro Analogue Dashboard', 'Tripper Navigation (optional)', 'Dual Channel ABS', 'J-Series Smooth Engine', 'Plush Split Seats'],
    pros: ['Iconic styling and thump sound', 'Superb ride quality and posture', 'Extremely refined J-series engine'],
    cons: ['Heavy weight (195 kg)', 'Basic instrument console lacks tech features', 'High-speed vibration beyond 100 km/h'],
    variants: [
      { name: 'Heritage Single Channel', priceExShowroom: 1.93, fuel: 'Petrol', transmission: 'Manual', mileage: '36 kmpl' },
      { name: 'Halcyon Dual Channel', priceExShowroom: 2.02, fuel: 'Petrol', transmission: 'Manual', mileage: '36 kmpl' },
      { name: 'Chrome Bronze Dual Channel', priceExShowroom: 2.25, fuel: 'Petrol', transmission: 'Manual', mileage: '36 kmpl' }
    ],
    specifications: {
      engine: {
        type: 'Single cylinder, 4-stroke, Air-Oil Cooled',
        displacement: '349 cc',
        power: '20.2 bhp @ 6100 rpm',
        torque: '27 Nm @ 4000 rpm'
      },
      dimensions: {
        length: '2145 mm',
        width: '785 mm',
        height: '1090 mm',
        wheelbase: '1390 mm',
        groundClearance: '170 mm',
        bootSpace: 'N/A'
      },
      performance: {
        mileage: '36 kmpl',
        topSpeed: '114 km/h',
        zeroToHundred: '15.0 sec'
      },
      safety: {
        airbags: 'N/A',
        abs: true,
        esc: false,
        adas: false,
        ncapRating: 'N/A'
      }
    }
  },
  {
    id: 'bike-2',
    category: 'bike',
    brand: 'KTM',
    model: '390 Duke',
    slug: 'ktm-390-duke',
    priceMin: 3.11,
    priceMax: 3.11,
    rating: 4.8,
    ratingBreakdown: { design: 4.9, performance: 4.9, comfort: 4.2, features: 4.8, safety: 4.6, value: 4.5 },
    fuelTypes: ['Petrol'],
    transmissions: ['Manual'],
    bodyType: 'Sports',
    seating: 2,
    mileageRange: '28 - 30 kmpl',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80'],
    isPopular: true,
    shortDescription: 'The absolute pocket-rocket standard bike, featuring adjustable suspension, launch control, cornering ABS, and sharp streetfighter looks.',
    features: ['5-inch TFT Dashboard', 'Launch Control & Quickshifter+', 'Cornering ABS & Supermoto Mode', 'Adjustable Front & Rear WP Suspension', 'Ride-by-Wire'],
    pros: ['Unmatched class performance', 'Full electronic rider aids', 'Adjustable WP suspension setup'],
    cons: ['Aggressive riding posture can tire beginners', 'Engine heats up in tight city bumper traffic', 'Small fuel tank capacity (15L)'],
    variants: [
      { name: '390 Duke Standard', priceExShowroom: 3.11, fuel: 'Petrol', transmission: 'Manual', mileage: '28.5 kmpl' }
    ],
    specifications: {
      engine: {
        type: 'Single cylinder, 4-stroke, Liquid Cooled, DOHC',
        displacement: '399 cc',
        power: '45.3 bhp @ 8500 rpm',
        torque: '39 Nm @ 6500 rpm'
      },
      dimensions: {
        length: '2075 mm',
        width: '830 mm',
        height: '1110 mm',
        wheelbase: '1357 mm',
        groundClearance: '183 mm',
        bootSpace: 'N/A'
      },
      performance: {
        mileage: '28.5 kmpl',
        topSpeed: '160 km/h',
        zeroToHundred: '5.6 sec'
      },
      safety: {
        airbags: 'N/A',
        abs: true,
        esc: false,
        adas: false,
        ncapRating: 'N/A'
      }
    }
  },
  {
    id: 'bike-3',
    category: 'bike',
    brand: 'Ola Electric',
    model: 'S1 Pro Gen 2',
    slug: 'ola-s1-pro-gen-2',
    priceMin: 1.34,
    priceMax: 1.47,
    rating: 4.4,
    ratingBreakdown: { design: 4.6, performance: 4.8, comfort: 4.3, features: 4.9, safety: 4.2, value: 4.5 },
    fuelTypes: ['Electric'],
    transmissions: ['Single Speed'],
    bodyType: 'Scooter',
    seating: 2,
    mileageRange: '143 - 195 km/charge',
    image: 'https://images.unsplash.com/photo-1620980486043-4e4cbf8a6e8e?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1620980486043-4e4cbf8a6e8e?auto=format&fit=crop&w=800&q=80'],
    isPopular: true,
    isElectric: true,
    shortDescription: 'India\'s fastest and most feature-rich electric scooter, with a gen-2 hub motor, massive under-seat space, and customizable themes.',
    features: ['7-inch Touchscreen Navigation', 'Hyper Mode (0-40 in 2.6s)', 'Proximity Unlock', '34 Litre Boot Space', 'Cruise Control & Party Mode'],
    pros: ['Blistering acceleration (Hyper mode)', 'Extensive technology features', 'Large flat floorboard and boot space'],
    cons: ['Software has occasional bugs', 'Suspension gets bouncy at high speeds', 'Charging takes ~6.5 hours on home charger'],
    variants: [
      { name: 'S1 Pro Standard Gen 2', priceExShowroom: 1.34, fuel: 'Electric', transmission: 'Single Speed', mileage: '195 km' }
    ],
    specifications: {
      engine: {
        type: 'Mid-drive IPM Motor',
        displacement: 'Electric (4.0 kWh battery)',
        power: '14.7 bhp (11 kW Peak)',
        torque: '58 Nm (Peak)'
      },
      dimensions: {
        length: '1860 mm',
        width: '710 mm',
        height: '1155 mm',
        wheelbase: '1359 mm',
        groundClearance: '160 mm',
        bootSpace: '34 litres'
      },
      performance: {
        mileage: '195 km/charge',
        topSpeed: '120 km/h',
        zeroToHundred: '7.4 sec (0-60)'
      },
      safety: {
        airbags: 'N/A',
        abs: false,
        esc: false,
        adas: false,
        ncapRating: 'N/A'
      }
    }
  },
  {
    id: 'bike-upcoming-1',
    category: 'bike',
    brand: 'Royal Enfield',
    model: 'Himalayan Electric',
    slug: 'royal-enfield-himalayan-electric',
    priceMin: 3.50,
    priceMax: 4.00,
    rating: 4.8,
    ratingBreakdown: { design: 4.9, performance: 4.6, comfort: 4.8, features: 4.7, safety: 4.6, value: 4.3 },
    fuelTypes: ['Electric'],
    transmissions: ['Single Speed'],
    bodyType: 'Sports',
    seating: 2,
    mileageRange: '200 - 250 km/charge',
    image: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=800&q=80'],
    isPopular: false,
    isUpcoming: true,
    isElectric: true,
    launchDate: 'Dec 2026',
    shortDescription: 'Royal Enfield\'s first electric vehicle prototype entering production, combining rugged off-road Himalayan lineage with modern electric efficiency.',
    features: ['High Torque Electric Motor', 'Adventure TFT console', 'Off-road switchable ABS', 'Spoked tubeless tyres', 'Fast Charging Support'],
    pros: ['Silent, high-torque trail riding', 'Robust, proven frame geometry', 'Premium modern adventure tech'],
    cons: ['Expected high price tag', 'Heavy battery pack might affect sand handling', 'Range limited during steep hill climbs'],
    variants: [
      { name: 'Himalayan.e Explorer', priceExShowroom: 3.50, fuel: 'Electric', transmission: 'Single Speed', mileage: '220 km' }
    ],
    specifications: {
      engine: {
        type: 'High-torque Liquid Cooled Motor',
        displacement: 'Electric (~12 kWh battery)',
        power: '40 bhp',
        torque: '90 Nm'
      },
      dimensions: {
        length: '2250 mm',
        width: '852 mm',
        height: '1316 mm',
        wheelbase: '1510 mm',
        groundClearance: '230 mm',
        bootSpace: 'N/A'
      },
      performance: {
        mileage: '220 km/charge',
        topSpeed: '140 km/h',
        zeroToHundred: '6.2 sec'
      },
      safety: {
        airbags: 'N/A',
        abs: true,
        esc: false,
        adas: false,
        ncapRating: 'N/A'
      }
    }
  }
];
