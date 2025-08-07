import React, { createContext, useContext, useState } from 'react';
import { toast } from 'react-hot-toast';
import { venues, events, gear } from '../data/mockData';
import { User, Venue, Gear, Event, Booking, Rental } from '../types';

interface AppContextType {
  user: User | null;
  venues: Venue[];
  events: Event[];
  gear: Gear[];
  bookings: Booking[];
  rentals: Rental[];
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  addBooking: (booking: Booking) => void;
  addRental: (rental: Rental) => void;
  addEvent: (event: Event) => void;
  joinEvent: (eventId: string) => Promise<void>;
  leaveEvent: (eventId: string) => void;
  deleteEvent: (eventId: string) => void;
  addVenue: (venue: Venue) => void;
  addGear: (gear: Gear) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>({
    id: '1',
    name: 'Test User',
    email: 'test@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    favoriteSports: [],
    skillLevel: 'Beginner'
  });
  const [venuesList, setVenues] = useState<Venue[]>(venues);
  const [eventsList, setEvents] = useState<Event[]>(events);
  const [gearList, setGear] = useState<Gear[]>(gear);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [rentals, setRentals] = useState<Rental[]>([]);

  const login = async (email: string, password: string) => {
    // Mock login
    if (email === 'test@example.com' && password === 'password') {
      const mockUser: User = {
        id: '1',
        name: 'Test User',
        email: 'test@example.com',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        favoriteSports: [],
        skillLevel: 'Beginner'
      };
      setUser(mockUser);
      toast.success('Successfully logged in!');
    } else {
      toast.error('Invalid credentials');
      throw new Error('Invalid credentials');
    }
  };

  const logout = () => {
    setUser(null);
    toast.success('Successfully logged out!');
  };

  const addBooking = (booking: Booking) => {
    setBookings(prev => [...prev, booking]);
    toast.success('Booking added successfully!');
  };

  const addRental = (rental: Rental) => {
    setRentals(prev => [...prev, rental]);
    toast.success('Rental added successfully!');
  };

  const addEvent = (event: Event) => {
    setEvents(prev => [...prev, event]);
    toast.success('Event added successfully!');
  };

  const joinEvent = async (eventId: string) => {
    if (!user) {
      toast.error('You must be logged in to join an event');
      throw new Error('You must be logged in to join an event');
    }

    const event = events.find(e => e.id === eventId);
    if (!event) {
      toast.error('Event not found');
      throw new Error('Event not found');
    }

    if (event.participants.includes(user.id)) {
      toast.error('You are already a participant in this event');
      throw new Error('You are already a participant in this event');
    }

    if (event.participants.length >= event.maxParticipants) {
      toast.error('Event is full');
      throw new Error('Event is full');
    }

    setEvents(prev => prev.map(e => {
      if (e.id === eventId) {
            return {
          ...e,
          participants: [...e.participants, user.id]
            };
          }
      return e;
        }));
  };

  const leaveEvent = (eventId: string) => {
    if (!user) {
      toast.error('You must be logged in to leave an event');
      return;
    }

    setEvents(prev => prev.map(event => {
      if (event.id === eventId) {
            return {
              ...event,
          participants: event.participants.filter(p => p !== user.id)
            };
          }
          return event;
        }));
    toast.success('Successfully left the event');
  };

  const deleteEvent = (eventId: string) => {
    if (!user) {
      toast.error('You must be logged in to delete an event');
      return;
    }

    const event = events.find(e => e.id === eventId);
    if (!event) {
      toast.error('Event not found');
      return;
    }

    if (event.organizer !== user.id) {
      toast.error('Only the event organizer can delete the event');
      return;
    }

    setEvents(prev => prev.filter(e => e.id !== eventId));
    toast.success('Event deleted successfully');
  };

  const addVenue = (venue: Venue) => {
    setVenues(prev => [...prev, venue]);
    toast.success('Venue added successfully!');
  };

  const addGear = (gear: Gear) => {
    setGear(prev => [...prev, gear]);
    toast.success('Gear added successfully!');
  };

  const value = {
    user,
    venues: venuesList,
    events: eventsList,
    gear: gearList,
    bookings,
    rentals,
    login,
    logout,
    addBooking,
    addRental,
    addEvent,
    joinEvent,
    leaveEvent,
    deleteEvent,
    addVenue,
    addGear
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};