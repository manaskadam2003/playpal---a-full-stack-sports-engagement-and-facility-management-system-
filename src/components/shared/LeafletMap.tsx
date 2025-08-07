import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin } from 'lucide-react';

// Define the interface for location objects
interface Location {
  lat: number;
  lng: number;
  name?: string;
  address?: string;
}

interface LeafletMapProps {
  locations: Location[];
  height?: string;
  zoom?: number;
  selectedLocation?: Location | null;
  onSelectLocation?: (location: Location) => void;
  onMapClick?: (lat: number, lng: number) => void;
  showDirections?: boolean;
}

const LeafletMap: React.FC<LeafletMapProps> = ({
  locations = [],
  height = '400px',
  zoom = 12,
  selectedLocation,
  onSelectLocation,
  onMapClick,
  showDirections = false,
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const routeLayerRef = useRef<L.Polyline | null>(null);

  // Fix for the default marker icon issue in Leaflet with webpack
  useEffect(() => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    });
  }, []);

  // Initialize the map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;
    
    // Get the center of all locations
    const center = getCenterCoordinates();
    
    // Create the map
    const map = L.map(mapRef.current).setView([center.lat, center.lng], zoom);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Add click listener to map
    if (onMapClick) {
      map.on('click', (e) => {
        if (onMapClick) {
          onMapClick(e.latlng.lat, e.latlng.lng);
        }
      });
    }
    
    mapInstanceRef.current = map;
    
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Add or update markers when locations change
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    
    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];
    
    // Create new markers
    locations.forEach((location) => {
      // Create marker
      const marker = L.marker([location.lat, location.lng])
        .addTo(map)
        .bindPopup(`
          <div style="padding: 5px; max-width: 200px;">
            <h4 style="margin: 0 0 5px; font-weight: bold;">${location.name || 'Location'}</h4>
            ${location.address ? `<p style="margin: 0;">${location.address}</p>` : ''}
          </div>
        `);
      
      // Highlight selected marker
      if (selectedLocation && 
          selectedLocation.lat === location.lat && 
          selectedLocation.lng === location.lng) {
        marker.openPopup();
      }
      
      // Add click event
      marker.on('click', () => {
        if (onSelectLocation) {
          onSelectLocation(location);
        }
      });
      
      markersRef.current.push(marker);
    });

    // Adjust map view to fit all markers if there are multiple
    if (locations.length > 1) {
      const bounds = L.latLngBounds(locations.map(loc => [loc.lat, loc.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    } else if (locations.length === 1) {
      map.setView([locations[0].lat, locations[0].lng], zoom);
    }
  }, [locations, selectedLocation, mapInstanceRef.current]);

  // Calculate route to selected venue if directions are enabled
  useEffect(() => {
    if (!showDirections || !mapInstanceRef.current || !selectedLocation) return;
    
    // Clear existing route
    if (routeLayerRef.current) {
      routeLayerRef.current.remove();
      routeLayerRef.current = null;
    }
    
    // Try to get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const origin = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          
          // Since we're not using Google Directions API anymore,
          // we'll simulate directions with a straight line
          const routePoints = [
            [origin.lat, origin.lng],
            [selectedLocation.lat, selectedLocation.lng]
          ];
          
          // Add origin marker
          L.marker([origin.lat, origin.lng])
            .addTo(mapInstanceRef.current!)
            .bindPopup('Your location')
            .openPopup();
          
          // Draw a line between the points
          routeLayerRef.current = L.polyline(routePoints as [number, number][], {
            color: 'blue',
            weight: 5,
            opacity: 0.7
          }).addTo(mapInstanceRef.current!);
          
          // Fit the map to show both points
          const bounds = L.latLngBounds(routePoints as [number, number][]);
          mapInstanceRef.current!.fitBounds(bounds, { padding: [50, 50] });
        },
        () => {
          // Handle geolocation error
          console.log("Could not get your location for directions");
        }
      );
    }
  }, [showDirections, selectedLocation, mapInstanceRef.current]);
  
  // Calculate the center of all locations
  const getCenterCoordinates = () => {
    if (locations.length === 0) return { lat: 18.5204, lng: 73.8567 }; // Default to Pune
    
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

  return (
    <div style={{ height, width: '100%' }} className="rounded-lg overflow-hidden">
      <div ref={mapRef} style={{ height: '100%', width: '100%' }}></div>
    </div>
  );
};

export default LeafletMap; 