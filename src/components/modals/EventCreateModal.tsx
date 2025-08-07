import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Check } from 'lucide-react';
import Modal from '../shared/Modal';
import { useApp } from '../../context/AppContext';
import { format } from 'date-fns';

interface EventCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EventCreateModal: React.FC<EventCreateModalProps> = ({ isOpen, onClose }) => {
  const { user, venues, addEvent } = useApp();
  
  const [eventName, setEventName] = useState('');
  const [sport, setSport] = useState('');
  const [venueId, setVenueId] = useState('');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [time, setTime] = useState('');
  const [maxParticipants, setMaxParticipants] = useState(10);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [eventCreated, setEventCreated] = useState(false);

  const sports = ['Basketball', 'Tennis', 'Football', 'Volleyball', 'Badminton'];
  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', 
    '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);
    
    const selectedVenue = venues.find(v => v.id === venueId);
    
    if (!selectedVenue) {
      setIsSubmitting(false);
      return;
    }
    
    // Create event
    const newEvent = {
      id: `event-${Date.now()}`,
      name: eventName,
      sport,
      image: `https://images.pexels.com/photos/3755440/pexels-photo-3755440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1`, // placeholder
      date,
      time,
      location: {
        name: selectedVenue.name,
        address: selectedVenue.address,
        lat: selectedVenue.location.lat,
        lng: selectedVenue.location.lng,
      },
      maxParticipants,
      participants: [user.id], // Creator joins automatically
      description,
      organizer: user.id,
      rating: 0,
      reviews: [],
    };
    
    // Simulate network request
    setTimeout(() => {
      addEvent(newEvent);
      setIsSubmitting(false);
      setEventCreated(true);
    }, 1000);
  };

  const resetForm = () => {
    setEventName('');
    setSport('');
    setVenueId('');
    setDate(format(new Date(), 'yyyy-MM-dd'));
    setTime('');
    setMaxParticipants(10);
    setDescription('');
    setEventCreated(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create Event"
      maxWidth="max-w-2xl"
    >
      {!eventCreated ? (
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-6 mb-6">
            <div>
              <label htmlFor="eventName" className="block text-sm font-medium text-gray-700 mb-1">
                Event Name
              </label>
              <input
                type="text"
                id="eventName"
                className="input"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                placeholder="Give your event a catchy name"
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sport" className="block text-sm font-medium text-gray-700 mb-1">
                  Sport
                </label>
                <select
                  id="sport"
                  className="input"
                  value={sport}
                  onChange={(e) => setSport(e.target.value)}
                  required
                >
                  <option value="">Select a sport</option>
                  {sports.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="maxParticipants" className="block text-sm font-medium text-gray-700 mb-1">
                  Max Participants
                </label>
                <div className="flex items-center">
                  <Users size={18} className="mr-2 text-gray-400" />
                  <input
                    type="number"
                    id="maxParticipants"
                    className="input"
                    value={maxParticipants}
                    onChange={(e) => setMaxParticipants(Math.max(2, parseInt(e.target.value)))}
                    min="2"
                    required
                  />
                </div>
              </div>
            </div>
            
            <div>
              <label htmlFor="venue" className="block text-sm font-medium text-gray-700 mb-1">
                Venue
              </label>
              <div className="relative">
                <MapPin size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  id="venue"
                  className="input pl-10"
                  value={venueId}
                  onChange={(e) => setVenueId(e.target.value)}
                  required
                >
                  <option value="">Select a venue</option>
                  {venues.map((venue) => (
                    <option key={venue.id} value={venue.id}>{venue.name} - {venue.address}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <div className="relative">
                  <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    id="date"
                    className="input pl-10"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    min={format(new Date(), 'yyyy-MM-dd')}
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
                  Time
                </label>
                <div className="relative">
                  <Clock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <select
                    id="time"
                    className="input pl-10"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    required
                  >
                    <option value="">Select a time</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                id="description"
                rows={4}
                className="input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your event, rules, skill level requirements, etc."
                required
              />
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
            <button
              type="submit"
              className="btn btn-accent"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Creating Event...' : 'Create Event'}
            </button>
          </div>
        </form>
      ) : (
        <div className="text-center py-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={32} className="text-green-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Event Created!</h3>
          <p className="text-gray-600 mb-6">
            Your event "{eventName}" has been created successfully. You can now see it in the events list.
          </p>
          <div className="flex justify-center space-x-3">
            <button
              className="btn btn-outline"
              onClick={handleClose}
            >
              Close
            </button>
            <button
              className="btn btn-accent"
              onClick={() => {
                handleClose();
                window.location.href = '/events';
              }}
            >
              View Events
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default EventCreateModal;