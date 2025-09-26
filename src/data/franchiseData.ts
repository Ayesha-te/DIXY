export interface Franchise {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: {
    weekdays: string;
    weekends: string;
  };
  deliveryAreas: string[];
  features: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  deliveryFee: number;
  minimumOrder: number;
  estimatedDeliveryTime: string;
  isOpen: boolean;
}

export const franchises: Franchise[] = [
  {
    id: 'westmorland',
    name: 'Dixy Chicken - Westmorland Rd',
    address: '123 Westmorland Road, Newcastle Upon Tyne, NE4 7YH',
    phone: '+44 191 123 4567',
    email: 'westmorland@dixychicken.co.uk',
    hours: {
      weekdays: '11:00 AM - 11:00 PM',
      weekends: '11:00 AM - 12:00 AM'
    },
    deliveryAreas: ['NE1', 'NE2', 'NE4', 'NE5', 'NE6', 'NE7'],
    features: ['Dine-in', 'Takeaway', 'Delivery', 'Card Payments'],
    coordinates: { lat: 54.9738, lng: -1.6131 },
    deliveryFee: 2.99,
    minimumOrder: 15.00,
    estimatedDeliveryTime: '25-35 mins',
    isOpen: true
  },
  {
    id: 'city-center',
    name: 'Dixy Chicken - City Center',
    address: '45 Grainger Street, Newcastle Upon Tyne, NE1 5JE',
    phone: '+44 191 234 5678',
    email: 'citycenter@dixychicken.co.uk',
    hours: {
      weekdays: '10:00 AM - 11:30 PM',
      weekends: '10:00 AM - 12:30 AM'
    },
    deliveryAreas: ['NE1', 'NE2', 'NE8', 'NE15'],
    features: ['Dine-in', 'Takeaway', 'Delivery', 'Late Night', 'Student Discount'],
    coordinates: { lat: 54.9733, lng: -1.6103 },
    deliveryFee: 3.49,
    minimumOrder: 12.00,
    estimatedDeliveryTime: '20-30 mins',
    isOpen: true
  },
  {
    id: 'riverside',
    name: 'Dixy Chicken - Riverside',
    address: '78 Riverside Drive, Newcastle Upon Tyne, NE8 2DJ',
    phone: '+44 191 345 6789',
    email: 'riverside@dixychicken.co.uk',
    hours: {
      weekdays: '11:30 AM - 10:30 PM',
      weekends: '11:30 AM - 11:30 PM'
    },
    deliveryAreas: ['NE8', 'NE9', 'NE16', 'NE21'],
    features: ['Dine-in', 'Takeaway', 'Delivery', 'Family Deals', 'Party Orders'],
    coordinates: { lat: 54.9695, lng: -1.6003 },
    deliveryFee: 2.49,
    minimumOrder: 18.00,
    estimatedDeliveryTime: '30-40 mins',
    isOpen: true
  }
];

export const postcodeToFranchise = (postcode: string): Franchise | null => {
  const area = postcode.replace(/\s+/g, '').toUpperCase().match(/^([A-Z]{1,2}\d{1,2})/)?.[1];
  
  if (!area) return null;

  for (const franchise of franchises) {
    if (franchise.deliveryAreas.includes(area)) {
      return franchise;
    }
  }
  
  return null;
};

export const isPostcodeInDeliveryArea = (postcode: string): boolean => {
  return postcodeToFranchise(postcode) !== null;
};