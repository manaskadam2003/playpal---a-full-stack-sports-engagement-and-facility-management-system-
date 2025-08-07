import React, { useState, useEffect } from 'react';
import { MapPin, Filter, Navigation } from 'lucide-react';
import { useApp } from '../context/AppContext';
import VenueCard from '../components/cards/VenueCard';
import LeafletMap from '../components/shared/LeafletMap';
import { toast } from 'react-hot-toast';

const Venues: React.FC = () => {
  const { venues, searchTerm } = useApp();
  const [filteredVenues, setFilteredVenues] = useState(venues);
  const [selectedSport, setSelectedSport] = useState<string>('');
  const [priceRange, setPriceRange] = useState<number>(100);
  const [showMap, setShowMap] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState<any>(null);
  const [showDirections, setShowDirections] = useState(false);
  
  // Get unique sports from venues
  const sports = Array.from(
    new Set(venues.flatMap(venue => venue.sports))
  ).sort();

  // Filter venues based on search term and filters
  useEffect(() => {
    let results = venues;
    
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      results = results.filter(
        venue => 
          venue.name.toLowerCase().includes(search) || 
          venue.address.toLowerCase().includes(search) ||
          venue.sports.some(sport => sport.toLowerCase().includes(search))
      );
    }
    
    if (selectedSport) {
      results = results.filter(venue => 
        venue.sports.includes(selectedSport)
      );
    }
    
    results = results.filter(venue => venue.price <= priceRange);
    
    setFilteredVenues(results);
  }, [searchTerm, venues, selectedSport, priceRange]);

  // Transform venues into map locations
  const mapLocations = filteredVenues.map(venue => ({
    lat: venue.location.lat,
    lng: venue.location.lng,
    name: venue.name,
    address: venue.address
  }));

  // Handle venue selection on map
  const handleSelectVenue = (location: any) => {
    setSelectedVenue(location);
    
    // Find the venue that matches this location
    const venue = filteredVenues.find(v => 
      v.location.lat === location.lat && v.location.lng === location.lng
    );
    
    // Scroll to the venue card if found
    if (venue) {
      const element = document.getElementById(`venue-${venue.id}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Find a Venue</h1>
        <p className="text-gray-600">
          Browse and book sports facilities for your next game or practice.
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
              Max Price: ₹{priceRange}/hr
            </label>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={priceRange}
              onChange={(e) => setPriceRange(parseInt(e.target.value))}
              className="w-full"
            />
          </div>
          
          <div className="flex items-end">
            <button
              className={`btn ${showMap ? 'btn-primary' : 'btn-outline'} w-full`}
              onClick={() => setShowMap(!showMap)}
            >
              <MapPin size={16} className="mr-2" />
              {showMap ? 'Hide Map' : 'Show Map'}
            </button>
          </div>
        </div>
      </div>
      
      {/* Map View */}
      {showMap && (
        <div className="mb-6">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="h-[400px]">
              <LeafletMap
                locations={mapLocations}
                height="100%"
                zoom={12}
                selectedLocation={selectedVenue}
                onSelectLocation={handleSelectVenue}
                showDirections={showDirections}
              />
            </div>
            {(
              <div className="bg-gray-50 p-3 flex justify-between items-center">
                <span className="text-sm text-gray-600">
                  {selectedVenue ? `Selected: ${selectedVenue.name}` : 'Click on a marker to see venue details'}
                </span>
                <button
                  className={`btn btn-sm ${showDirections ? 'btn-accent' : 'btn-outline'}`}
                  onClick={() => setShowDirections(!showDirections)}
                  disabled={!selectedVenue}
                >
                  <Navigation size={16} className="mr-1" />
                  {showDirections ? 'Hide Directions' : 'Get Directions'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      
      {/* Results */}
      <div className="mb-4">
        <p className="text-gray-600">
          {filteredVenues.length} {filteredVenues.length === 1 ? 'venue' : 'venues'} found
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVenues.length > 0 ? (
          filteredVenues.map(venue => (
            <div 
              key={venue.id} 
              id={`venue-${venue.id}`} 
              className={`${selectedVenue && selectedVenue.name === venue.name ? 'ring-2 ring-primary-500 rounded-lg' : ''}`}
            >
              <VenueCard venue={venue} />
            </div>
          ))
        ) : (
          <div className="col-span-full bg-gray-50 rounded-lg p-8 text-center">
            <h3 className="text-lg font-medium mb-2">No venues found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your filters or search terms to find more venues.
            </p>
            <button
              className="btn btn-outline"
              onClick={() => {
                setSelectedSport('');
                setPriceRange(100);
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

export default Venues;