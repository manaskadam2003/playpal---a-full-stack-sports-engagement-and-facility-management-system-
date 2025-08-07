import React from 'react';
import Map, { Marker, NavigationControl, Popup } from 'react-map-gl';
import { MapPin } from 'lucide-react';

// You would need to add your own Mapbox token in a real application
const MAPBOX_TOKEN = 'pk.placeholder'; // This is a placeholder

interface Location {
  lat: number;
  lng: number;
  name?: string;
}

interface MapViewProps {
  locations: Location[];
  height?: string;
  zoom?: number;
  selectedLocation?: Location | null;
  onSelectLocation?: (location: Location) => void;
}

const MapView: React.FC<MapViewProps> = ({
  locations,
  height = '400px',
  zoom = 12,
  selectedLocation,
  onSelectLocation,
}) => {
  // Find the center of all locations
  const getCenterCoordinates = () => {
    if (locations.length === 0) return { lat: 40.7128, lng: -74.0060 }; // Default to NYC
    
    if (locations.length === 1) return locations[0];
    
    let totalLat = 0;
    let totalLng = 0;
    
    locations.forEach(loc => {
      totalLat += loc.lat;
      totalLng += loc.lng;
    });
    
    return {
      lat: totalLat / locations.length,
      lng: totalLng / locations.length,
    };
  };
  
  const center = getCenterCoordinates();

  return (
    <div style={{ height }} className="rounded-lg overflow-hidden">
      <Map
        mapboxAccessToken={MAPBOX_TOKEN}
        initialViewState={{
          longitude: center.lng,
          latitude: center.lat,
          zoom: zoom,
        }}
        mapStyle="mapbox://styles/mapbox/streets-v11"
      >
        <NavigationControl position="top-right" />
        
        {locations.map((location, index) => (
          <Marker
            key={index}
            longitude={location.lng}
            latitude={location.lat}
            anchor="bottom"
            onClick={e => {
              e.originalEvent.stopPropagation();
              if (onSelectLocation) onSelectLocation(location);
            }}
          >
            <div className="cursor-pointer">
              <MapPin 
                size={28} 
                className={`${
                  selectedLocation && selectedLocation.lat === location.lat && selectedLocation.lng === location.lng
                    ? 'text-accent-500'
                    : 'text-primary-600'
                }`} 
                fill={
                  selectedLocation && selectedLocation.lat === location.lat && selectedLocation.lng === location.lng
                    ? '#F97316'
                    : '#2563EB'
                } 
              />
            </div>
          </Marker>
        ))}
        
        {selectedLocation && (
          <Popup
            longitude={selectedLocation.lng}
            latitude={selectedLocation.lat}
            anchor="bottom"
            onClose={() => onSelectLocation && onSelectLocation(null)}
            closeButton={true}
            closeOnClick={false}
          >
            <div className="p-2">
              <h4 className="font-medium">{selectedLocation.name || 'Selected Location'}</h4>
              <p className="text-xs text-gray-600">
                {selectedLocation.lat.toFixed(4)}, {selectedLocation.lng.toFixed(4)}
              </p>
            </div>
          </Popup>
        )}
      </Map>
    </div>
  );
};

export default MapView;