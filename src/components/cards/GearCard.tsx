import React, { useState } from 'react';
import { DollarSign } from 'lucide-react';
import { Gear } from '../../types';
import Rating from '../shared/Rating';
import RentalModal from '../modals/RentalModal';

interface GearCardProps {
  gear: Gear;
}

const GearCard: React.FC<GearCardProps> = ({ gear }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="card group overflow-hidden">
        <div className="h-48 overflow-hidden rounded-lg mb-3 relative">
          <img
            src={gear.image}
            alt={gear.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute top-2 right-2">
            <span className="text-xs font-medium bg-secondary-600 text-white px-2 py-1 rounded-full">
              {gear.sport}
            </span>
          </div>
        </div>
        
        <h3 className="text-lg font-semibold mb-2">{gear.name}</h3>
        
        <div className="mb-2">
          <Rating value={gear.rating} />
        </div>
        
        <p className="text-sm text-gray-600 mb-3">{gear.description}</p>
        
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center font-semibold">
            <DollarSign size={16} className="text-secondary-600" />
            <span>₹{gear.price}/day</span>
          </div>
          
          <div className="flex items-center">
            <span className={`text-sm font-medium px-2 py-0.5 rounded-full ${
              gear.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {gear.available ? 'Available' : 'Unavailable'}
            </span>
          </div>
        </div>
        
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn btn-secondary w-full"
          disabled={!gear.available}
        >
          Rent Now
        </button>
      </div>

      <RentalModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        gear={gear}
      />
    </>
  );
};

export default GearCard;