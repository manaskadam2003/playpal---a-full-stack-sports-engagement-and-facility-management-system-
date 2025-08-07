import React, { useState } from 'react';
import { MapPin, Upload } from 'lucide-react';
import Modal from '../shared/Modal';
import { useApp } from '../../context/AppContext';
import { Venue } from '../../types';

interface AddVenueModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddVenueModal: React.FC<AddVenueModalProps> = ({ isOpen, onClose }) => {
  const { addVenue } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    sports: [] as string[],
    address: '',
    location: {
      lat: 0,
      lng: 0
    },
    price: 0,
    availableTimes: [] as string[],
    map_link: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const newVenue: Venue = {
        id: `venue-${Date.now()}`,
        ...formData,
        rating: 0,
        reviews: []
      };

      await addVenue(newVenue);
      onClose();
    } catch (error) {
      console.error('Failed to add venue:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSportToggle = (sport: string) => {
    setFormData(prev => ({
      ...prev,
      sports: prev.sports.includes(sport)
        ? prev.sports.filter(s => s !== sport)
        : [...prev.sports, sport]
    }));
  };

  const handleTimeToggle = (time: string) => {
    setFormData(prev => ({
      ...prev,
      availableTimes: prev.availableTimes.includes(time)
        ? prev.availableTimes.filter(t => t !== time)
        : [...prev.availableTimes, time]
    }));
  };

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
    '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM'
  ];

  const sports = [
    'Basketball', 'Football', 'Tennis', 'Volleyball',
    'Badminton', 'Table Tennis', 'Swimming', 'Gym'
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Venue"
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Venue Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            className="input"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Image URL
          </label>
          <div className="flex">
            <input
              type="text"
              value={formData.image}
              onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
              className="input flex-1"
              required
            />
            <button
              type="button"
              className="btn btn-outline ml-2"
              onClick={() => {/* TODO: Implement image upload */}}
            >
              <Upload size={16} />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Available Sports
          </label>
          <div className="flex flex-wrap gap-2">
            {sports.map(sport => (
              <button
                key={sport}
                type="button"
                onClick={() => handleSportToggle(sport)}
                className={`px-3 py-1 rounded-full text-sm ${
                  formData.sports.includes(sport)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                {sport}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Address
          </label>
          <div className="flex">
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
              className="input flex-1"
              required
            />
            <button
              type="button"
              className="btn btn-outline ml-2"
              onClick={() => {/* TODO: Implement map integration */}}
            >
              <MapPin size={16} />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Price per Hour
          </label>
          <input
            type="number"
            value={formData.price}
            onChange={(e) => setFormData(prev => ({ ...prev, price: Number(e.target.value) }))}
            className="input"
            min="0"
            step="0.01"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Available Time Slots
          </label>
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map(time => (
              <button
                key={time}
                type="button"
                onClick={() => handleTimeToggle(time)}
                className={`px-3 py-1 rounded text-sm ${
                  formData.availableTimes.includes(time)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end space-x-3">
          <button
            type="button"
            className="btn btn-outline"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Adding...' : 'Add Venue'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddVenueModal; 