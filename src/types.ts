export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'workspace' | 'facilities' | 'terrace';
}

export interface CabinSeat {
  id: number;
  number: string;
  status: 'available' | 'occupied' | 'selected';
}

export interface BookingDetails {
  fullName: string;
  phoneNumber: string;
  email: string;
  preferredSeatNumber: string;
  membershipPlan: string;
  message: string;
}
