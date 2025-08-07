import React, { useState, useEffect } from 'react';
import { Filter, Plus, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import EventCard from '../components/cards/EventCard';
import EventCreateModal from '../components/modals/EventCreateModal';
import MapView from '../components/shared/Map';

const Events: React.FC = () => {
  const { events, searchTerm } = useApp();
  const [filteredEvents, setFilteredEvents] = useState(events);
  const [selectedSport, setSelectedSport] = useState<string>('');
  const [dateFilter, setDateFilter] = useState<string>('');
  const [showMap, setShowMap] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  // Get unique sports from events
  const sports = Array.from(
    new Set(events.map(event => event.sport))
  ).sort();

  // Filter events based on search term and filters
  useEffect(() => {
    let results = events;
    
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      results = results.filter(
        event => 
          event.name.toLowerCase().includes(search) || 
          event.sport.toLowerCase().includes(search) ||
          event.description.toLowerCase().includes(search) ||
          event.location.name.toLowerCase().includes(search) ||
          event.location.address.toLowerCase().includes(search)
      );
    }
    
    if (selectedSport) {
      results = results.filter(event => event.sport === selectedSport);
    }
    
    if (dateFilter) {
      results = results.filter(event => event.date >= dateFilter);
    }
    
    setFilteredEvents(results);
  }, [searchTerm, events, selectedSport, dateFilter]);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-4">Sports Events</h1>
          <p className="text-gray-600">
            Find and join sports events and activities in your area.
          </p>
        </div>
        
        <button
          className="btn btn-accent"
          onClick={() => setIsCreateModalOpen(true)}
        >
          <Plus size={16} className="mr-1" /> Create Event
        </button>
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
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
              From Date
            </label>
            <div className="relative">
              <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="date"
                id="date"
                className="input pl-10"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-end">
            <button
              className={`btn ${showMap ? 'btn-primary' : 'btn-outline'} w-full`}
              onClick={() => setShowMap(!showMap)}
            >
              {showMap ? 'Hide Map' : 'Show Map'}
            </button>
          </div>
        </div>
      </div>
      
      {/* Map View */}
      {showMap && (
        <div className="mb-6">
          <MapView
            locations={filteredEvents.map(event => ({
              lat: event.location.lat,
              lng: event.location.lng,
              name: event.name,
            }))}
            height="400px"
            selectedLocation={selectedEvent}
            onSelectLocation={setSelectedEvent}
          />
        </div>
      )}
      
      {/* Results */}
      <div className="mb-4">
        <p className="text-gray-600">
          {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'} found
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <div className="col-span-full bg-gray-50 rounded-lg p-8 text-center">
            <h3 className="text-lg font-medium mb-2">No events found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your filters or search terms to find more events.
            </p>
            <div className="flex justify-center space-x-4">
              <button
                className="btn btn-outline"
                onClick={() => {
                  setSelectedSport('');
                  setDateFilter('');
                }}
              >
                Reset Filters
              </button>
              <button
                className="btn btn-accent"
                onClick={() => setIsCreateModalOpen(true)}
              >
                Create New Event
              </button>
            </div>
          </div>
        )}
      </div>
      
      <EventCreateModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
};

export default Events;