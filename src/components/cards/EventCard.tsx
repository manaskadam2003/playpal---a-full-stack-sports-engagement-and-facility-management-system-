import React, { useState } from 'react';
import { MapPin, Calendar, Clock, Users } from 'lucide-react';
import { Event } from '../../types';
import Rating from '../shared/Rating';
import EventJoinModal from '../modals/EventJoinModal';
import { format } from 'date-fns';

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const formattedDate = format(new Date(event.date), 'MMMM d, yyyy');
  const spotsLeft = event.maxParticipants - event.participants.length;

  return (
    <>
      <div className="card group overflow-hidden">
        <div className="h-48 overflow-hidden rounded-lg mb-3 relative">
          <img
            src={event.image}
            alt={event.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute top-2 right-2">
            <span className="text-xs font-medium bg-accent-500 text-white px-2 py-1 rounded-full">
              {event.sport}
            </span>
          </div>
        </div>
        
        <h3 className="text-lg font-semibold mb-2">{event.name}</h3>
        
        <div className="mb-2">
          <Rating value={event.rating} />
        </div>
        
        <div className="space-y-2 mb-3">
          <div className="flex items-start text-sm text-gray-600">
            <Calendar size={16} className="mr-1 mt-0.5 flex-shrink-0" />
            <span>{formattedDate}</span>
          </div>
          
          <div className="flex items-start text-sm text-gray-600">
            <Clock size={16} className="mr-1 mt-0.5 flex-shrink-0" />
            <span>{event.time}</span>
          </div>
          
          <div className="flex items-start text-sm text-gray-600">
            <MapPin size={16} className="mr-1 mt-0.5 flex-shrink-0" />
            <span>{event.location.name} - {event.location.address}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Users size={16} className="mr-1 flex-shrink-0" />
            <span>
              {event.participants.length} / {event.maxParticipants} participants 
              ({spotsLeft} {spotsLeft === 1 ? 'spot' : 'spots'} left)
            </span>
          </div>
        </div>
        
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn btn-accent w-full"
          disabled={spotsLeft === 0}
        >
          {spotsLeft > 0 ? 'Join Event' : 'Event Full'}
        </button>
      </div>

      <EventJoinModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        event={event}
      />
    </>
  );
};

export default EventCard;