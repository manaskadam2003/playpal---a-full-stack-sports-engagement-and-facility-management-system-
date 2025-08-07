import React, { useState } from 'react';
import { format } from 'date-fns';
import { Calendar, Clock, MapPin, Users, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Modal from '../shared/Modal';
import { Event } from '../../types';
import { useApp } from '../../context/AppContext';

interface EventJoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: Event;
}

const EventJoinModal: React.FC<EventJoinModalProps> = ({ isOpen, onClose, event }) => {
  const { user, joinEvent } = useApp();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [joinComplete, setJoinComplete] = useState(false);
  
  const formattedDate = format(new Date(event.date), 'MMMM d, yyyy');
  const spotsLeft = event.maxParticipants - event.participants.length;
  const alreadyJoined = user ? event.participants.includes(user.id) : false;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user || alreadyJoined || spotsLeft === 0) return;
    
    setIsSubmitting(true);
    
    // Join event
    setTimeout(() => {
      joinEvent(event.id, user.id);
      setIsSubmitting(false);
      setJoinComplete(true);
    }, 1000);
  };

  const resetForm = () => {
    setJoinComplete(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Join Event"
      maxWidth="max-w-lg"
    >
      {!joinComplete ? (
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <img 
              src={event.image} 
              alt={event.name} 
              className="w-full h-48 object-cover rounded-lg mb-3"
            />
            <h3 className="text-xl font-semibold mb-1">{event.name}</h3>
            <span className="inline-block px-2 py-1 bg-accent-100 text-accent-800 text-sm font-medium rounded-full mb-3">
              {event.sport}
            </span>
            <p className="text-gray-600 mb-4">{event.description}</p>
            
            <div className="space-y-3">
              <div className="flex items-start">
                <Calendar size={18} className="mr-2 mt-0.5 text-gray-500 flex-shrink-0" />
                <span>{formattedDate}</span>
              </div>
              
              <div className="flex items-start">
                <Clock size={18} className="mr-2 mt-0.5 text-gray-500 flex-shrink-0" />
                <span>{event.time}</span>
              </div>
              
              <div className="flex items-start">
                <MapPin size={18} className="mr-2 mt-0.5 text-gray-500 flex-shrink-0" />
                <span>{event.location.name} - {event.location.address}</span>
              </div>
              
              <div className="flex items-start">
                <Users size={18} className="mr-2 mt-0.5 text-gray-500 flex-shrink-0" />
                <span>
                  {event.participants.length} / {event.maxParticipants} participants 
                  ({spotsLeft} {spotsLeft === 1 ? 'spot' : 'spots'} left)
                </span>
              </div>
            </div>
          </div>
          
          {alreadyJoined ? (
            <div className="bg-green-50 text-green-800 p-4 rounded-lg mb-6 flex items-center">
              <Check size={18} className="mr-2 flex-shrink-0" />
              <span>You've already joined this event!</span>
            </div>
          ) : spotsLeft === 0 ? (
            <div className="bg-red-50 text-red-800 p-4 rounded-lg mb-6">
              This event is full. Please check other events.
            </div>
          ) : (
            <div className="bg-blue-50 text-blue-800 p-4 rounded-lg mb-6">
              Join this event to participate and receive updates!
            </div>
          )}
          
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleClose}
            >
              {alreadyJoined ? 'Close' : 'Cancel'}
            </button>
            {!alreadyJoined && spotsLeft > 0 && (
              <button
                type="submit"
                className="btn btn-accent"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Processing...' : 'Confirm Join'}
              </button>
            )}
          </div>
        </form>
      ) : (
        <div className="text-center py-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={32} className="text-green-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Successfully Joined Event!</h3>
          <p className="text-gray-600 mb-6">
            You have successfully joined {event.name} on {format(new Date(event.date), 'MMMM d, yyyy')}.
          </p>
            <button
            className="btn btn-primary w-full"
            onClick={() => navigate('/profile')}
            >
              View My Events
            </button>
        </div>
      )}
    </Modal>
  );
};

export default EventJoinModal;