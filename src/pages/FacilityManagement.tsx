import React, { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import AddVenueModal from '../components/modals/AddVenueModal';
import AddGearModal from '../components/modals/AddGearModal';
import { Venue, Gear } from '../types';

const FacilityManagement: React.FC = () => {
  const { venues, gear } = useApp();
  const [isAddVenueModalOpen, setIsAddVenueModalOpen] = useState(false);
  const [isAddGearModalOpen, setIsAddGearModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'venues' | 'gear'>('venues');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Facility Management</h1>
        <div className="flex space-x-4">
          <button
            className="btn btn-primary"
            onClick={() => setIsAddVenueModalOpen(true)}
          >
            <Plus size={16} className="mr-2" />
            Add Venue
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setIsAddGearModalOpen(true)}
          >
            <Plus size={16} className="mr-2" />
            Add Gear
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="flex border-b">
          <button
            className={`flex-1 py-4 px-6 text-center font-medium ${
              activeTab === 'venues'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('venues')}
          >
            Venues
          </button>
          <button
            className={`flex-1 py-4 px-6 text-center font-medium ${
              activeTab === 'gear'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('gear')}
          >
            Gear
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'venues' ? (
            <div className="space-y-4">
              {venues.map((venue: Venue) => (
                <div
                  key={venue.id}
                  className="border rounded-lg p-4 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={venue.image}
                      alt={venue.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="font-medium">{venue.name}</h3>
                      <p className="text-gray-600">{venue.address}</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {venue.sports.map((sport) => (
                          <span
                            key={sport}
                            className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                          >
                            {sport}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="btn btn-outline btn-sm">
                      <Edit size={16} />
                    </button>
                    <button className="btn btn-outline btn-sm text-red-600">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {gear.map((item: Gear) => (
                <div
                  key={item.id}
                  className="border rounded-lg p-4 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-gray-600">{item.sport}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-sm text-gray-600">
                          Stock: {item.stock}
                        </span>
                        <span className="text-sm text-gray-600">
                          Price: ₹{item.price}/day
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="btn btn-outline btn-sm">
                      <Edit size={16} />
                    </button>
                    <button className="btn btn-outline btn-sm text-red-600">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <AddVenueModal
        isOpen={isAddVenueModalOpen}
        onClose={() => setIsAddVenueModalOpen(false)}
      />

      <AddGearModal
        isOpen={isAddGearModalOpen}
        onClose={() => setIsAddGearModalOpen(false)}
      />
    </div>
  );
};

export default FacilityManagement; 