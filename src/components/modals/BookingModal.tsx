import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Calendar, Clock, CreditCard, Check, Map, Navigation } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Modal from '../shared/Modal';
import { Venue, Booking } from '../../types';
import { useApp } from '../../context/AppContext';
import { bookingsAPI } from '../../services/api';
import { toast } from 'react-hot-toast';
import LeafletMap from '../shared/LeafletMap';
import DirectPayment from '../shared/DirectPayment';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  venue: Venue;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, venue }) => {
  const { user, addBooking } = useApp();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<string>(format(new Date(), 'yyyy-MM-dd'));
  const [selectedTime, setSelectedTime] = useState<string>(venue.availableTimes[0] || '');
  const [sport, setSport] = useState<string>(venue.sports[0] || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [showDirections, setShowDirections] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentData, setPaymentData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking form submitted, showing payment modal...');
    setIsSubmitting(true);
    
    // Show payment modal instead of creating booking directly
    setTimeout(() => {
      setShowPaymentModal(true);
      console.log('Payment modal should be visible now, showPaymentModal =', true);
      setIsSubmitting(false);
    }, 100); // Small delay to ensure state updates correctly
  };
  
  const handlePaymentSuccess = async (paymentResult: any) => {
    setPaymentData(paymentResult);
    setIsSubmitting(true);
    
    try {
      // Create booking via API
      const bookingData = {
        venueId: venue.id,
        date: selectedDate,
        timeSlot: selectedTime,
        sport,
        paymentId: paymentResult.razorpay_payment_id,
        paymentMethod: paymentResult.payment_method || 'online'  // Add payment method
      };
      
      const response = await bookingsAPI.createBooking(bookingData);
      
      // Transform the response to match our frontend type
      const newBooking: Booking = {
        id: response.data._id,
        userId: user?.id || '',
        venueId: venue.id,
        date: selectedDate,
        timeSlot: selectedTime,
        sport,
        price: venue.price,
        status: (paymentResult.payment_method === 'pay_on_delivery' ? 'pending' : 'confirmed') as 'pending' | 'confirmed',
        paymentId: paymentResult.razorpay_payment_id,
        paymentMethod: paymentResult.payment_method || 'online'
      };
      
      // Add booking to context/state
      addBooking(newBooking);
      
      setIsSubmitting(false);
      setBookingComplete(true);
      toast.success(paymentResult.payment_method === 'pay_on_delivery' 
        ? 'Booking created! Payment due on arrival.' 
        : 'Booking confirmed successfully!');
    } catch (error: any) {
      console.error('Booking error:', error);
      toast.error(error.response?.data?.message || 'Failed to book venue');
      setIsSubmitting(false);
    }
  };
  
  const handlePaymentFailure = (errorMsg: string) => {
    toast.error(errorMsg || 'Payment failed. Please try again.');
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setSelectedDate(format(new Date(), 'yyyy-MM-dd'));
    setSelectedTime(venue.availableTimes[0] || '');
    setSport(venue.sports[0] || '');
    setBookingComplete(false);
    setShowMap(false);
    setShowDirections(false);
    setShowPaymentModal(false);
    setPaymentData(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  // Prepare venue location for the map
  const venueLocation = {
    lat: venue.location.lat,
    lng: venue.location.lng,
    name: venue.name,
    address: venue.address
  };

  return (
    <>
      
      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        title="Book Venue"
        maxWidth="max-w-2xl"
      >
        {!bookingComplete ? (
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <div className="relative">
                <img 
                  src={venue.image} 
                  alt={venue.name} 
                  className="w-full h-52 object-cover rounded-lg mb-3"
                />
                <div className="absolute top-3 right-3 flex gap-2">
                  <button
                    type="button"
                    className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50 transition-colors"
                    onClick={() => setShowMap(!showMap)}
                  >
                    <Map size={18} className="text-primary-600" />
                  </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 to-transparent p-4">
                  <h3 className="text-xl font-semibold text-white mb-1">{venue.name}</h3>
                  <p className="text-gray-200 text-sm">{venue.address}</p>
                </div>
              </div>
            </div>
            
            {showMap && (
              <div className="mb-6 rounded-lg overflow-hidden border border-gray-200">
                <div className="h-64">
                  <LeafletMap
                    locations={[venueLocation]}
                    selectedLocation={venueLocation}
                    showDirections={showDirections}
                    height="100%"
                    zoom={14}
                  />
                </div>
                <div className="bg-gray-50 p-3 flex justify-between items-center">
                  <span className="text-sm text-gray-600">View venue location</span>
                  <button
                    type="button"
                    className={`btn btn-sm ${showDirections ? 'btn-accent' : 'btn-outline'}`}
                    onClick={() => setShowDirections(!showDirections)}
                  >
                    <Navigation size={16} className="mr-1" />
                    {showDirections ? 'Hide Directions' : 'Get Directions'}
                  </button>
                </div>
              </div>
            )}
            
            <div className="space-y-4 mb-6">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                  Select Date
                </label>
                <div className="relative">
                  <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    id="date"
                    className="input pl-10 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    required
                    min={format(new Date(), 'yyyy-MM-dd')}
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
                  Select Time Slot
                </label>
                <div className="relative">
                  <Clock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <select
                    id="time"
                    className="input pl-10 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors appearance-none"
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    required
                  >
                    {venue.availableTimes.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <div>
                <label htmlFor="sport" className="block text-sm font-medium text-gray-700 mb-1">
                  Select Sport
                </label>
                <div className="relative">
                  <select
                    id="sport"
                    className="input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors appearance-none"
                    value={sport}
                    onChange={(e) => setSport(e.target.value)}
                    required
                  >
                    {venue.sports.map((sportOption) => (
                      <option key={sportOption} value={sportOption}>{sportOption}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-5 rounded-lg mb-6 border border-gray-100">
              <h3 className="font-medium text-gray-800 mb-3">Payment Summary</h3>
              <div className="space-y-2 mb-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Venue Rental</span>
                  <span>₹{venue.price.toFixed(2)}</span>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-primary-600">₹{venue.price.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleClose}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <DirectPayment
                amount={venue.price}
                itemName={`${venue.name} - ${selectedDate} at ${selectedTime}`}
                buttonText={isSubmitting ? 'Processing...' : 'Pay & Confirm Booking'}
                buttonClassName="btn btn-primary"
                onSuccess={(response) => {
                  console.log('Payment successful, creating booking...');
                  handlePaymentSuccess({ 
                    paymentId: response.razorpay_payment_id,
                    orderId: 'order_' + Math.random().toString(36).substring(2, 15),
                    signature: 'dummy_signature',
                    payment_method: response.payment_method
                  });
                }}
                onFailure={(error) => {
                  handlePaymentFailure(error);
                }}
              />
            </div>
          </form>
        ) : (
          <div className="text-center py-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check size={36} className="text-green-600" />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-gray-800">Booking Confirmed!</h3>
            
            {/* Receipt-style confirmation */}
            <div className="mt-6 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
              {/* Receipt header */}
              <div className="bg-gray-50 border-b border-gray-200 p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-lg text-gray-800">PlayPal Receipt</h4>
                    <p className="text-gray-500 text-sm">Booking confirmation #{(Math.random().toString(36).substring(2, 8)).toUpperCase()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Date Issued</p>
                    <p className="font-medium">{format(new Date(), 'MMM dd, yyyy')}</p>
                  </div>
                </div>
              </div>
              
              {/* Venue details section */}
              <div className="p-4 md:p-6 space-y-4">
                <div className="flex flex-col md:flex-row gap-4 border-b border-gray-100 pb-4">
                  <div className="md:w-1/4">
                    <img 
                      src={venue.image} 
                      alt={venue.name} 
                      className="w-full h-20 md:h-24 object-cover rounded-lg" 
                    />
                  </div>
                  <div className="md:w-3/4">
                    <h5 className="font-semibold text-lg">{venue.name}</h5>
                    <p className="text-gray-600 text-sm mb-1">{venue.address}</p>
                    <div className="flex gap-3 text-sm">
                      <span className="flex items-center text-primary-600">
                        <Calendar size={14} className="mr-1" /> 
                        {format(new Date(selectedDate), 'EEEE, MMMM d, yyyy')}
                      </span>
                      <span className="flex items-center text-primary-600">
                        <Clock size={14} className="mr-1" /> 
                        {selectedTime}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Booking details section */}
                <div className="border-b border-gray-100 pb-4">
                  <h5 className="font-medium mb-3 text-gray-700">Booking Details</h5>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-500">Sport</p>
                      <p className="font-medium">{sport}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Duration</p>
                      <p className="font-medium">2 hours</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Booking ID</p>
                      <p className="font-medium">{paymentData?.orderId || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Status</p>
                      <p className="font-medium text-green-600">
                        {paymentData?.payment_method === 'pay_on_delivery' ? 'Reserved' : 'Confirmed'}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Payment details section */}
                <div className="border-b border-gray-100 pb-4">
                  <h5 className="font-medium mb-3 text-gray-700">Payment Information</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Payment Method</span>
                      <span className="font-medium">
                        {paymentData?.payment_method === 'pay_on_delivery' 
                          ? 'Pay on Arrival' 
                          : 'Online Payment'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Payment ID</span>
                      <span className="font-medium">{paymentData?.paymentId || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Venue Rental</span>
                      <span>₹{venue.price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Tax</span>
                      <span>₹0.00</span>
                    </div>
                  </div>
                </div>
                
                {/* Total section */}
                <div className="pt-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary-600">₹{venue.price.toFixed(2)}</span>
                  </div>
                  
                  {paymentData?.payment_method === 'pay_on_delivery' && (
                    <div className="mt-3 bg-amber-50 p-3 rounded-lg border border-amber-100 text-sm">
                      <div className="flex items-start gap-2">
                        <span className="text-amber-600 mt-0.5">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <div>
                          <p className="font-semibold text-amber-800">Pay on Arrival</p>
                          <p className="text-amber-700">Please pay ₹{venue.price.toFixed(2)} when you arrive at the venue.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Map section */}
              <div className="border-t border-gray-200">
                <div className="h-48 md:h-64">
                  <LeafletMap
                    locations={[venueLocation]}
                    selectedLocation={venueLocation}
                    showDirections={true}
                    height="100%"
                    zoom={14}
                  />
                </div>
                <div className="bg-gray-50 p-4 flex justify-between items-center">
                  <div>
                    <h5 className="font-medium text-sm">Venue Location</h5>
                    <p className="text-sm text-gray-600">{venue.address}</p>
                  </div>
                  <a 
                    href={`https://www.google.com/maps/dir/?api=1&destination=${venue.location.lat},${venue.location.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-primary"
                  >
                    <Navigation size={16} className="mr-1" />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col space-y-3 mt-6">
              <button
                className="btn btn-primary"
                onClick={() => {
                  navigate('/profile');
                  handleClose();
                }}
              >
                View My Bookings
              </button>
              <button
                className="btn btn-outline"
                onClick={handleClose}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};

export default BookingModal;