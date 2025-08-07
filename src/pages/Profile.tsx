import React, { useState, useEffect } from 'react';
import { Calendar, ShoppingBag, MapPin, Edit, User as UserIcon, Award, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import Rating from '../components/shared/Rating';
import { format, addDays } from 'date-fns';
import { User } from '../types';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import { bookingsAPI, rentalsAPI } from '../services/api';
import { Booking, Rental, Event } from '../types';
import ProfileEditModal from '../components/modals/ProfileEditModal';

type EditFormState = {
  name: string;
  email: string;
  bio: string;
  skillLevel: User['skillLevel'];
  favoriteSports: string[];
  location: string;
};

const Profile: React.FC = () => {
  const { user: authUser, gearList } = useAuth();
  const { bookings: contextBookings, rentals: contextRentals, events, leaveEvent, deleteEvent, gear } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'bookings' | 'rentals' | 'events'>('bookings');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState<EditFormState>({
    name: authUser?.name || '',
    email: authUser?.email || '',
    bio: authUser?.bio || '',
    skillLevel: authUser?.skillLevel || 'Beginner',
    favoriteSports: authUser?.favoriteSports || [],
    location: authUser?.location || ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [rentals, setLocalRentals] = useState<Rental[]>([]);
  
  useEffect(() => {
    // Fetch bookings and rentals on component mount
    fetchUserBookings();
    fetchUserRentals();
  }, []);

  const fetchUserBookings = async () => {
    setIsLoading(true);
    try {
      const response = await bookingsAPI.getMyBookings();
      
      // Transform booking data to match frontend types
      const transformedBookings = response.data.map((booking: any) => ({
        id: booking._id,
        userId: booking.user,
        venueId: booking.venue._id,
        date: booking.date,
        timeSlot: booking.timeSlot,
        sport: booking.sport,
        price: booking.price,
        status: booking.status
      }));
      
      setBookings(transformedBookings);
    } catch (error: any) {
      console.error('Failed to fetch bookings:', error);
      toast.error('Failed to load your bookings');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUserRentals = async () => {
    setIsLoading(true);
    try {
      console.log('Fetching user rentals...');
      const response = await rentalsAPI.getMyRentals();
      
      // Transform rental data to match frontend types and console log for debugging
      console.log('API rental data response:', response);
      
      if (!response.data) {
        console.error('Invalid response format - no data property:', response);
        toast.error('Failed to load your rentals - invalid response format');
        setIsLoading(false);
        return;
      }
      
      if (!Array.isArray(response.data)) {
        console.error('Invalid data format - not an array:', response.data);
        toast.error('Failed to load your rentals - invalid data format');
        setIsLoading(false);
        return;
      }
      
      console.log('API rental data items:', response.data);
      
      const transformedRentals = response.data.map((rental: any) => {
        // Safely access nested properties with optional chaining
        try {
          return {
            id: rental._id,
            userId: rental.user,
            gearId: rental.gear?._id,
            gearName: rental.gear?.name || 'Unknown Equipment',
            gearImage: rental.gear?.image || '',
            quantity: rental.quantity || 1,
            startDate: rental.startDate,
            endDate: rental.endDate,
            deliveryOption: rental.deliveryOption || 'pickup',
            price: rental.price || 0,
            status: rental.status || 'pending'
          };
        } catch (mapError) {
          console.error('Error mapping rental item:', mapError, 'Rental data:', rental);
          return null;
        }
      }).filter(Boolean); // Remove any null items
      
      console.log('Transformed rentals:', transformedRentals);
      setLocalRentals(transformedRentals);
    } catch (error: any) {
      console.error('Failed to fetch rentals:', error);
      console.error('Error details:', error.response?.data || error.message);
      toast.error(`Failed to load your rentals: ${error.response?.data?.message || error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  if (!authUser) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please log in to view your profile</h2>
          <button 
            onClick={() => navigate('/login')}
            className="btn btn-primary"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }
  
  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // In a real app, this would update the user's profile
      toast.success('Profile updated successfully!');
      setIsEditModalOpen(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    }
  };

  const handleSportToggle = (sport: string) => {
    setEditForm((prev: EditFormState) => ({
      ...prev,
      favoriteSports: prev.favoriteSports.includes(sport)
        ? prev.favoriteSports.filter((s: string) => s !== sport)
        : [...prev.favoriteSports, sport]
    }));
  };
  
  // Filter events the user is part of
  const userEvents = events.filter(event => 
    event.participants.includes(authUser.id) || event.organizer === authUser.id
  );

  const handleViewBookingDetails = (bookingId: string) => {
    // For View Details, show a toast with booking details since we don't have a separate page
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
      const venue = gearList?.find(v => v.id === booking.venueId);
      toast(
        <div>
          <h3 className="font-bold">{venue?.name || 'Venue'} Booking</h3>
          <p>Date: {format(new Date(booking.date), 'MMMM d, yyyy')}</p>
          <p>Time: {booking.timeSlot}</p>
          <p>Sport: {booking.sport}</p>
          <p>Price: ₹{booking.price.toFixed(2)}</p>
          <p>Status: {booking.status}</p>
        </div>,
        { duration: 5000 }
      );
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    try {
      await bookingsAPI.cancelBooking(bookingId);
      
      // Update the local state
      setBookings(prev => 
        prev.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: 'cancelled' } 
            : booking
        )
      );
      
      toast.success('Booking cancelled successfully');
    } catch (error: any) {
      console.error('Failed to cancel booking:', error);
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const handleViewRentalDetails = (rentalId: string) => {
    // For View Details, show a toast with rental details
    const rental = rentals.find(r => r.id === rentalId);
    if (rental) {
      toast(
        <div>
          <h3 className="font-bold">{rental.gearName || 'Equipment'} Rental</h3>
          <p>Quantity: {rental.quantity}</p>
          <p>Dates: {format(new Date(rental.startDate), 'MMM d, yyyy')} - {format(new Date(rental.endDate), 'MMM d, yyyy')}</p> 
          <p>Delivery: {rental.deliveryOption === 'pickup' ? 'Self Pickup' : 'Delivery'}</p>
          <p>Price: ₹{rental.price.toFixed(2)}</p>
          <p>Status: {rental.status}</p>
        </div>,
        { duration: 5000 }
      );
    }
  };

  const handleCancelRental = async (rentalId: string) => {
    try {
      await rentalsAPI.cancelRental(rentalId);
      
      // Update the local state
      setLocalRentals(prev => 
        prev.map(rental => 
          rental.id === rentalId 
            ? { ...rental, status: 'cancelled' } 
            : rental
        )
      );
      
      toast.success('Rental cancelled successfully');
    } catch (error: any) {
      console.error('Failed to cancel rental:', error);
      toast.error(error.response?.data?.message || 'Failed to cancel rental');
    }
  };

  const handleViewEventDetails = (eventId: string) => {
    // Navigate to event details page
    navigate(`/events/${eventId}`);
  };

  const handleLeaveEvent = async (eventId: string) => {
    try {
      await leaveEvent(eventId);
      toast.success('Successfully left the event');
    } catch (error) {
      toast.error('Failed to leave event');
    }
  };

  // Bookings Tab Content
  const renderBookingsTab = () => {
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">Your Venue Bookings</h2>
        
        {isLoading ? (
          <div className="flex justify-center py-8">
            <LoadingSpinner />
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">You don't have any venue bookings yet.</p>
            <button
              onClick={() => navigate('/venues')}
              className="btn btn-primary"
            >
              Browse Venues
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {bookings.map((booking) => {
              const venue = gearList?.find(v => v.id === booking.venueId);
              return (
                <div 
                  key={booking.id} 
                  className={`bg-white border rounded-lg shadow-sm overflow-hidden ${
                    booking.status === 'cancelled' ? 'border-red-200 opacity-75' : 'border-gray-200'
                  }`}
                >
                  {/* Receipt-style header */}
                  <div className="bg-gray-50 border-b border-gray-200 p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">Venue Booking</h3>
                        <p className="text-gray-500 text-sm">
                          {booking.status === 'confirmed' && <span className="text-green-600">✓ Confirmed</span>}
                          {booking.status === 'pending' && <span className="text-amber-600">⏱ Pending Payment</span>}
                          {booking.status === 'cancelled' && <span className="text-red-600">✕ Cancelled</span>}
                          {booking.status === 'completed' && <span className="text-blue-600">✓ Completed</span>}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Booking ID</p>
                        <p className="font-medium text-xs">{booking.id.substring(0, 8)}...</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Main content */}
                  <div className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="md:w-1/4">
                        {venue?.image ? (
                          <img 
                            src={venue.image} 
                            alt={venue.name} 
                            className="w-full h-24 object-cover rounded-lg" 
                          />
                        ) : (
                          <div className="w-full h-24 bg-gray-200 flex items-center justify-center rounded-lg">
                            <MapPin className="text-gray-400" size={32} />
                          </div>
                        )}
                      </div>
                      
                      <div className="md:w-3/4">
                        <h4 className="font-semibold text-lg">{venue?.name || 'Venue'}</h4>
                        <p className="text-gray-600 text-sm mb-2">{venue?.address || 'Location not available'}</p>
                        
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <p className="text-gray-500">Date</p>
                            <p className="font-medium">{format(new Date(booking.date), 'MMM dd, yyyy')}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Time</p>
                            <p className="font-medium">{booking.timeSlot}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Sport</p>
                            <p className="font-medium">{booking.sport}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Total</p>
                            <p className="font-medium text-primary-600">₹{booking.price.toFixed(2)}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Action buttons */}
                    <div className="mt-4 flex justify-end gap-2">
                      {booking.status !== 'cancelled' && (
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="btn btn-sm btn-outline text-red-600 border-red-300 hover:bg-red-50"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        onClick={() => handleViewBookingDetails(booking.id)}
                        className="btn btn-sm btn-primary"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // Rentals Tab Content
  const renderRentalsTab = () => {
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">Your Equipment Rentals</h2>
        
        {isLoading ? (
          <div className="flex justify-center py-8">
            <LoadingSpinner />
          </div>
        ) : rentals.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">You don't have any equipment rentals yet.</p>
            <button
              onClick={() => navigate('/gear')}
              className="btn btn-primary"
            >
              Browse Equipment
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {rentals.map((rental) => {
              const rentalGear = gear.find(g => g.id === rental.gearId);
              return (
                <div 
                  key={rental.id} 
                  className={`bg-white border rounded-lg shadow-sm overflow-hidden ${
                    rental.status === 'cancelled' ? 'border-red-200 opacity-75' : 'border-gray-200'
                  }`}
                >
                  {/* Receipt-style header */}
                  <div className="bg-gray-50 border-b border-gray-200 p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">Equipment Rental</h3>
                        <p className="text-gray-500 text-sm">
                          {rental.status === 'confirmed' && <span className="text-green-600">✓ Confirmed</span>}
                          {rental.status === 'pending' && <span className="text-amber-600">⏱ Pending Payment</span>}
                          {rental.status === 'cancelled' && <span className="text-red-600">✕ Cancelled</span>}
                          {rental.status === 'returned' && <span className="text-blue-600">✓ Returned</span>}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Rental ID</p>
                        <p className="font-medium text-xs">{rental.id.substring(0, 8)}...</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Main content */}
                  <div className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="md:w-1/4">
                        {rental.gearImage ? (
                          <img 
                            src={rental.gearImage} 
                            alt={rental.gearName} 
                            className="w-full h-24 object-cover rounded-lg" 
                          />
                        ) : (
                          <div className="w-full h-24 bg-gray-200 flex items-center justify-center rounded-lg">
                            <ShoppingBag className="text-gray-400" size={32} />
                          </div>
                        )}
                      </div>
                      
                      <div className="md:w-3/4">
                        <h4 className="font-semibold text-lg">{rental.gearName || 'Equipment'}</h4>
                        <p className="text-gray-600 text-sm mb-2">
                          {rentalGear?.sport ? `${rentalGear.sport} Equipment` : 'Sports Equipment'}
                        </p>
                        
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <p className="text-gray-500">Period</p>
                            <p className="font-medium">
                              {format(new Date(rental.startDate), 'MMM dd')} - {format(new Date(rental.endDate), 'MMM dd, yyyy')}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500">Quantity</p>
                            <p className="font-medium">{rental.quantity} {rental.quantity > 1 ? 'items' : 'item'}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Delivery</p>
                            <p className="font-medium">{rental.deliveryOption === 'pickup' ? 'Self Pickup' : 'Delivery'}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Total</p>
                            <p className="font-medium text-primary-600">₹{rental.price.toFixed(2)}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Action buttons */}
                    <div className="mt-4 flex justify-end gap-2">
                      {rental.status !== 'cancelled' && rental.status !== 'returned' && (
                        <button
                          onClick={() => handleCancelRental(rental.id)}
                          className="btn btn-sm btn-outline text-red-600 border-red-300 hover:bg-red-50"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        onClick={() => handleViewRentalDetails(rental.id)}
                        className="btn btn-sm btn-primary"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="md:flex">
          {/* Sidebar */}
          <div className="md:w-1/4 bg-gray-50 p-6">
            <div className="text-center mb-6">
              <img 
                src={authUser.avatar || `https://ui-avatars.com/api/?name=${authUser.name}`}
                alt={authUser.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h2 className="text-xl font-semibold">{authUser.name}</h2>
              <p className="text-gray-600">{authUser.email}</p>
              
              {/* Add Edit Profile button */}
              <button
                onClick={() => setIsEditModalOpen(true)}
                className="mt-4 btn btn-sm btn-outline flex items-center mx-auto"
              >
                <Edit size={14} className="mr-1" /> Edit Profile
              </button>
            </div>
            
            <nav className="space-y-1">
          <button
                onClick={() => setActiveTab('bookings')}
                className={`w-full text-left px-4 py-2 rounded-lg flex items-center ${
                  activeTab === 'bookings' ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-100'
                }`}
              >
                <MapPin size={18} className="mr-3" />
                <span>Bookings</span>
          </button>
          <button
                onClick={() => setActiveTab('rentals')}
                className={`w-full text-left px-4 py-2 rounded-lg flex items-center ${
                  activeTab === 'rentals' ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-100'
                }`}
              >
                <ShoppingBag size={18} className="mr-3" />
                <span>Rentals</span>
          </button>
          <button
                onClick={() => setActiveTab('events')}
                className={`w-full text-left px-4 py-2 rounded-lg flex items-center ${
                  activeTab === 'events' ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-100'
                }`}
              >
                <Calendar size={18} className="mr-3" />
                <span>Events</span>
          </button>
            </nav>
        </div>
        
          {/* Main Content */}
          <div className="md:w-3/4 p-6">
            {/* Bookings Tab */}
          {activeTab === 'bookings' && renderBookingsTab()}
          
            {/* Rentals Tab */}
          {activeTab === 'rentals' && renderRentalsTab()}
          
            {/* Events Tab */}
          {activeTab === 'events' && (
            <>
                <div className="flex justify-between items-center mb-6">
                  <h1 className="text-2xl font-bold">My Events</h1>
                </div>
              
              {userEvents.length > 0 ? (
                <div className="space-y-4">
                  {userEvents.map(event => (
                    <div key={event.id} className="border rounded-lg p-4 flex flex-col md:flex-row">
                      <div className="mb-3 md:mb-0 md:mr-4 md:w-1/4">
                        <img
                          src={event.image}
                          alt={event.name}
                          className="h-32 w-full object-cover rounded-lg"
                        />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-lg font-medium">{event.name}</h3>
                            <div className="flex items-center">
                              <span className="bg-accent-100 text-accent-800 text-xs px-2 py-0.5 rounded-full mr-2">
                                {event.sport}
                              </span>
                                {event.organizer === authUser.id && (
                                <span className="bg-primary-100 text-primary-800 text-xs px-2 py-0.5 rounded-full">
                                  Organizer
                                </span>
                              )}
                            </div>
                          </div>
                          <div>
                            <Rating value={event.rating} size={16} />
                          </div>
                        </div>
                        
                        <div className="text-gray-600 mb-4">
                          <p className="mb-1">
                            <Calendar size={16} className="inline-block mr-1" />
                            {format(new Date(event.date), 'MMMM d, yyyy')} at {event.time}
                          </p>
                          <p>
                            <MapPin size={16} className="inline-block mr-1" />
                            {event.location.name} - {event.location.address}
                          </p>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">
                            {event.participants.length}/{event.maxParticipants} participants
                          </span>
                          <div className="space-x-2">
                              {event.organizer === authUser.id ? (
                                <button 
                                  className="btn btn-sm btn-accent"
                                  onClick={() => handleViewEventDetails(event.id)}
                                >
                                Manage Event
                              </button>
                            ) : (
                                <button 
                                  className="btn btn-sm btn-outline"
                                  onClick={() => handleLeaveEvent(event.id)}
                                >
                                Leave Event
                              </button>
                            )}
                              <button 
                                className="btn btn-sm btn-primary"
                                onClick={() => handleViewEventDetails(event.id)}
                              >
                              View Details
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar size={48} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium mb-2">No events yet</h3>
                  <p className="text-gray-600 mb-4">
                    You haven't joined or created any events yet.
                  </p>
                  <a href="/events" className="btn btn-primary">
                    Find Events
                  </a>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      </div>
      
      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <ProfileEditModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          user={authUser}
          initialData={{
            name: authUser.name,
            email: authUser.email,
            bio: authUser.bio || '',
            skillLevel: authUser.skillLevel || 'Beginner',
            favoriteSports: authUser.favoriteSports || [],
            location: authUser.location || ''
          }}
        />
      )}
    </div>
  );
};

export default Profile;