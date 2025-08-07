import React, { useState, useEffect } from 'react';
import { Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import GearCard from '../components/cards/GearCard';

const Gear: React.FC = () => {
  const { gear, searchTerm } = useApp();
  const [filteredGear, setFilteredGear] = useState(gear);
  const [selectedSport, setSelectedSport] = useState<string>('');
  const [priceRange, setPriceRange] = useState<number>(50);
  const [availableOnly, setAvailableOnly] = useState<boolean>(false);
  
  // Get unique sports from gear
  const sports = Array.from(
    new Set(gear.map(item => item.sport))
  ).sort();

  // Filter gear based on search term and filters
  useEffect(() => {
    let results = gear;
    
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      results = results.filter(
        item => 
          item.name.toLowerCase().includes(search) || 
          item.sport.toLowerCase().includes(search) ||
          item.description.toLowerCase().includes(search)
      );
    }
    
    if (selectedSport) {
      results = results.filter(item => item.sport === selectedSport);
    }
    
    results = results.filter(item => item.price <= priceRange);
    
    if (availableOnly) {
      results = results.filter(item => item.available);
    }
    
    setFilteredGear(results);
  }, [searchTerm, gear, selectedSport, priceRange, availableOnly]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Rent Sports Equipment</h1>
        <p className="text-gray-600">
          Find quality sports gear for your next game or practice session.
        </p>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex items-center mb-4">
          <Filter size={20} className="text-gray-500 mr-2" />
          <h2 className="text-lg font-semibold">Filters</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="sport" className="block text-sm font-medium text-gray-700 mb-1">
              Sport
            </label>
            <select
              id="sport"
              className="input"
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
            >
              <option value="">All Sports</option>
              {sports.map(sport => (
                <option key={sport} value={sport}>{sport}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Max Price: ₹{priceRange}/day
            </label>
            <input
              type="range"
              min="0"
              max="50"
              step="5"
              value={priceRange}
              onChange={(e) => setPriceRange(parseInt(e.target.value))}
              className="w-full"
            />
          </div>
          
          <div className="flex items-end">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="form-checkbox h-5 w-5 text-secondary-600"
                checked={availableOnly}
                onChange={() => setAvailableOnly(!availableOnly)}
              />
              <span className="ml-2 text-gray-700">Available Items Only</span>
            </label>
          </div>
        </div>
      </div>
      
      {/* Results */}
      <div className="mb-4">
        <p className="text-gray-600">
          {filteredGear.length} {filteredGear.length === 1 ? 'item' : 'items'} found
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGear.length > 0 ? (
          filteredGear.map(item => (
            <GearCard key={item.id} gear={item} />
          ))
        ) : (
          <div className="col-span-full bg-gray-50 rounded-lg p-8 text-center">
            <h3 className="text-lg font-medium mb-2">No equipment found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your filters or search terms to find more equipment.
            </p>
            <button
              className="btn btn-outline"
              onClick={() => {
                setSelectedSport('');
                setPriceRange(50);
                setAvailableOnly(false);
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gear;