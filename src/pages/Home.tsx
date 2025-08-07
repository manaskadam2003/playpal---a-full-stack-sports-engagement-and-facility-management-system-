import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ShoppingBag, Calendar, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import VenueCard from '../components/cards/VenueCard';
import EventCard from '../components/cards/EventCard';
import GearCard from '../components/cards/GearCard';
import DirectPayment from '../components/shared/DirectPayment';
import { toast } from 'react-hot-toast';

const Home: React.FC = () => {
  const { venues, events, gear } = useApp();
  const { user: authUser } = useAuth();
  
  // Get featured items
  const featuredVenues = venues.slice(0, 2);
  const featuredEvents = events.slice(0, 2);
  const featuredGear = gear.slice(0, 2);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-r from-primary-700 to-primary-900">
        <img
          src="https://images.pexels.com/photos/3755440/pexels-photo-3755440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          alt="Sports players"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Find Your Game with PlayPal
          </h1>
          <p className="text-xl text-white mb-8 max-w-2xl">
            Book venues, join events, rent gear, and connect with other sports enthusiasts all in one place.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link to="/venues" className="btn btn-accent">
              Find Venues
            </Link>
            <Link to="/events" className="btn bg-white text-primary-700 hover:bg-gray-100">
              Join Events
            </Link>
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card bg-primary-50 border border-primary-100">
          <div className="text-primary-600 mb-4">
            <MapPin size={40} />
          </div>
          <h3 className="text-lg font-semibold mb-2">Find Venues</h3>
          <p className="text-gray-600 mb-4">
            Discover and book sports facilities near you for your next game or practice session.
          </p>
          <Link to="/venues" className="text-primary-600 font-medium hover:text-primary-700">
            Browse Venues →
          </Link>
        </div>
        
        <div className="card bg-secondary-50 border border-secondary-100">
          <div className="text-secondary-600 mb-4">
            <ShoppingBag size={40} />
          </div>
          <h3 className="text-lg font-semibold mb-2">Rent Equipment</h3>
          <p className="text-gray-600 mb-4">
            Don't have the gear? No problem! Rent quality sports equipment for your activities.
          </p>
          <Link to="/gear" className="text-secondary-600 font-medium hover:text-secondary-700">
            Browse Gear →
          </Link>
        </div>
        
        <div className="card bg-accent-50 border border-accent-100">
          <div className="text-accent-600 mb-4">
            <Calendar size={40} />
          </div>
          <h3 className="text-lg font-semibold mb-2">Join Events</h3>
          <p className="text-gray-600 mb-4">
            Find and join sports events, tournaments, and casual games organized by the community.
          </p>
          <Link to="/events" className="text-accent-600 font-medium hover:text-accent-700">
            Browse Events →
          </Link>
        </div>
        
        <div className="card bg-gray-50 border border-gray-200">
          <div className="text-gray-600 mb-4">
            <Users size={40} />
          </div>
          <h3 className="text-lg font-semibold mb-2">Community</h3>
          <p className="text-gray-600 mb-4">
            Connect with fellow sports enthusiasts, share tips, and discuss your favorite sports.
          </p>
          <Link to="/community" className="text-gray-600 font-medium hover:text-gray-700">
            Join Community →
          </Link>
        </div>
      </div>
      
      {/* Featured Venues */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Featured Venues</h2>
          <Link to="/venues" className="text-primary-600 font-medium hover:underline">
            View All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredVenues.map(venue => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
          
          <div className="card bg-gradient-to-br from-primary-500 to-primary-700 text-white flex flex-col justify-center items-center text-center p-8">
            <h3 className="text-xl font-semibold mb-4">Discover More Venues</h3>
            <p className="mb-6">
              Find the perfect sports facility for your next game, practice, or event.
            </p>
            <Link to="/venues" className="btn bg-white text-primary-700 hover:bg-gray-100">
              Browse All Venues
            </Link>
          </div>
        </div>
      </div>
      
      {/* Featured Events */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Upcoming Events</h2>
          <Link to="/events" className="text-primary-600 font-medium hover:underline">
            View All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
          
          <div className="card bg-gradient-to-br from-accent-500 to-accent-700 text-white flex flex-col justify-center items-center text-center p-8">
            <h3 className="text-xl font-semibold mb-4">Join More Events</h3>
            <p className="mb-6">
              Participate in tournaments, pick-up games, and other sports activities in your area.
            </p>
            <Link to="/events" className="btn bg-white text-accent-700 hover:bg-gray-100">
              Find Events
            </Link>
          </div>
        </div>
      </div>
      
      {/* Featured Gear */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Popular Gear</h2>
          <Link to="/gear" className="text-primary-600 font-medium hover:underline">
            View All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredGear.map(g => (
            <GearCard key={g.id} gear={g} />
          ))}
          
          <div className="card bg-gradient-to-br from-secondary-500 to-secondary-700 text-white flex flex-col justify-center items-center text-center p-8">
            <h3 className="text-xl font-semibold mb-4">Rent More Equipment</h3>
            <p className="mb-6">
              Access quality sports equipment without the need to purchase. Rent for your next game.
            </p>
            <Link to="/gear" className="btn bg-white text-secondary-700 hover:bg-gray-100">
              Browse All Gear
            </Link>
          </div>
        </div>
      </div>
      
      {/* Testimonials */}
      <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
        <h2 className="text-2xl font-semibold text-center mb-8">What Players Say</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center text-accent-500 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                </svg>
              ))}
            </div>
            
            <p className="text-gray-600 italic mb-4">
              "PlayPal made it so easy to find courts and players for my weekly basketball games. The booking process is smooth, and I've met some great players through the events."
            </p>
            
            <div className="flex items-center">
              <img
                src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150"
                alt="User"
                className="w-10 h-10 rounded-full object-cover mr-3"
              />
              <div>
                <p className="font-medium">Michael Johnson</p>
                <p className="text-sm text-gray-500">Basketball Player</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center text-accent-500 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                </svg>
              ))}
            </div>
            
            <p className="text-gray-600 italic mb-4">
              "As someone new to the area, the community forum helped me find local tennis partners. The gear rental option saved me from having to buy expensive equipment right away."
            </p>
            
            <div className="flex items-center">
              <img
                src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
                alt="User"
                className="w-10 h-10 rounded-full object-cover mr-3"
              />
              <div>
                <p className="font-medium">Sarah Martinez</p>
                <p className="text-sm text-gray-500">Tennis Enthusiast</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center text-accent-500 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                </svg>
              ))}
            </div>
            
            <p className="text-gray-600 italic mb-4">
              "I organize weekly football games for my team, and PlayPal's event management tools make it so much easier. The venue ratings help us find the best fields in our area."
            </p>
            
            <div className="flex items-center">
              <img
                src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
                alt="User"
                className="w-10 h-10 rounded-full object-cover mr-3"
              />
              <div>
                <p className="font-medium">David Chen</p>
                <p className="text-sm text-gray-500">Football Team Captain</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="bg-primary-600 rounded-2xl p-8 md:p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Find Your Game?</h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Join PlayPal today and connect with venues, equipment, events, and players all in one place.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4">
          {!authUser ? (
            <>
              <Link to="/register" className="btn bg-white text-primary-700 hover:bg-gray-100">
                Sign Up
              </Link>
              <Link to="/login" className="btn bg-primary-700 text-white hover:bg-primary-800">
                Log In
              </Link>
            </>
          ) : (
            <Link to="/events" className="btn bg-white text-primary-700 hover:bg-gray-100">
              Explore Events
            </Link>
          )}
        </div>
      </div>

      {/* Direct Payment Test Button */}
      <div className="mt-10 bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg rounded-xl max-w-md mx-auto overflow-hidden">
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 py-4 px-6">
          <h2 className="text-2xl font-bold mb-1 text-white">Test Payment</h2>
          <p className="text-primary-100 text-sm">Try our secure payment system</p>
        </div>
        
        <div className="p-6">
          <div className="space-y-4 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Test Amount:</span>
              <span className="font-medium">₹500.00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Payment Gateway:</span>
              <span className="font-medium">Razorpay (Test Mode)</span>
            </div>
          </div>
          
          <DirectPayment 
            amount={500}
            itemName="Test Payment"
            containerClassName="mt-6"
            buttonText="Pay Now ₹500"
            onSuccess={(response) => {
              toast.success('Payment successful!\nPayment ID: ' + response.razorpay_payment_id + 
                (response.payment_method ? '\nMethod: ' + response.payment_method : ''));
            }}
            onFailure={(error) => {
              toast.error('Payment failed: ' + error);
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;