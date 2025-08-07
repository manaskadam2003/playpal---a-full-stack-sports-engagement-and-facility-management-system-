export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  favoriteSports: string[];
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Professional';
  bio?: string;
  location?: string;
  role?: 'user' | 'facility_owner' | 'admin';
  phone?: string;
}

export interface Venue {
  id: string;
  name: string;
  image: string;
  sports: string[];
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  price: number;
  rating: number;
  reviews: Review[];
  availableTimes: string[];
  map_link?: string;
}

export interface Gear {
  id: string;
  name: string;
  sport: string;
  image: string;
  price: number;
  description: string;
  rating: number;
  available: boolean;
  stock?: number;
}

export interface Event {
  id: string;
  name: string;
  sport: string;
  image: string;
  date: string;
  time: string;
  location: {
    name: string;
    address: string;
    lat: number;
    lng: number;
  };
  maxParticipants: number;
  participants: string[];
  description: string;
  organizer: string;
  rating: number;
  reviews: Review[];
  status: 'upcoming' | 'cancelled' | 'completed' | 'in-progress';
  currentParticipants: number;
  skillLevel: string;
  price: number;
  venueId: string;
}

export interface Booking {
  id: string;
  userId: string;
  venueId: string;
  date: string;
  timeSlot: string;
  sport: string;
  price: number;
  status: 'confirmed' | 'cancelled' | 'pending' | 'completed';
  paymentId?: string;
  paymentMethod?: string;
}

export interface Rental {
  id: string;
  userId: string;
  gearId: string;
  gearName?: string;
  gearImage?: string;
  quantity: number;
  startDate: string;
  endDate: string;
  deliveryOption: 'pickup' | 'delivery';
  price: number;
  status: 'confirmed' | 'cancelled' | 'pending' | 'returned';
  paymentId?: string;
  paymentMethod?: string;
}

export interface Review {
  userId: string;
  rating: number;
  comment: string;
  date?: string;
}

export interface ForumPost {
  id: string;
  userId: string;
  title: string;
  content: string;
  category: string;
  date: string;
  likes: number;
  comments: {
    userId: string;
    content: string;
    date: string;
  }[];
}

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'facility_owner';
  facilities?: string[];
}