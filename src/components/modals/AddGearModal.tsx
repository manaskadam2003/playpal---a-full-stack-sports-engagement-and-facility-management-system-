import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import Modal from '../shared/Modal';
import { useApp } from '../../context/AppContext';
import { Gear } from '../../types';

interface AddGearModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddGearModal: React.FC<AddGearModalProps> = ({ isOpen, onClose }) => {
  const { addGear } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    sport: '',
    image: '',
    price: 0,
    description: '',
    stock: 0
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const newGear: Gear = {
        id: `gear-${Date.now()}`,
        ...formData,
        rating: 0,
        available: formData.stock > 0
      };

      await addGear(newGear);
      onClose();
    } catch (error) {
      console.error('Failed to add gear:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const sports = [
    'Basketball', 'Football', 'Tennis', 'Volleyball',
    'Badminton', 'Table Tennis', 'Swimming', 'Gym'
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Gear"
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gear Name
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
            Sport
          </label>
          <select
            value={formData.sport}
            onChange={(e) => setFormData(prev => ({ ...prev, sport: e.target.value }))}
            className="input"
            required
          >
            <option value="">Select a sport</option>
            {sports.map(sport => (
              <option key={sport} value={sport}>{sport}</option>
            ))}
          </select>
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
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Price per Day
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
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Stock Quantity
          </label>
          <input
            type="number"
            value={formData.stock}
            onChange={(e) => setFormData(prev => ({ ...prev, stock: Number(e.target.value) }))}
            className="input"
            min="0"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            className="input"
            rows={3}
            required
          />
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
            {isSubmitting ? 'Adding...' : 'Add Gear'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddGearModal; 