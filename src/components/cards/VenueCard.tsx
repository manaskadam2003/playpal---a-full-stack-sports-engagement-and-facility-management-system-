import React, { useState } from 'react';
import { MapPin, Clock, DollarSign } from 'lucide-react';
import { Venue } from '../../types';
import Rating from '../shared/Rating';
import BookingModal from '../modals/BookingModal';

interface VenueCardProps {
  venue: Venue;
}

const VenueCard: React.FC<VenueCardProps> = ({ venue }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="card group overflow-hidden">
        <div className="h-48 overflow-hidden rounded-lg mb-3 relative">
          <img
            src={venue.image}
            alt={venue.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
            <div className="flex flex-wrap gap-1">
              {venue.sports.map((sport) => (
                <span
                  key={sport}
                  className="text-xs font-medium bg-primary-600 text-white px-2 py-1 rounded-full"
                >
                  {sport}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <h3 className="text-lg font-semibold mb-2">{venue.name}</h3>
        
        <div className="mb-2">
          <Rating value={venue.rating} />
        </div>
        
        <div className="text-sm text-gray-600 mb-3 flex items-start">
          <MapPin size={16} className="mr-1 mt-0.5 flex-shrink-0" />
          <p>{venue.address}</p>
        </div>
        
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center text-gray-600">
            <Clock size={16} className="mr-1" />
            <span className="text-sm">{venue.availableTimes.length} slots available</span>
          </div>
          
          <div className="flex items-center font-semibold">
            <DollarSign size={16} className="text-secondary-600" />
            <span>₹{venue.price}/hr</span>
          </div>
        </div>
        
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn btn-primary w-full"
        >
          Book Now
        </button>
      </div>

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        venue={venue}
      />
    </>
  );
};

export default VenueCard;