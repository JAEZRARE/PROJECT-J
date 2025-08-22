import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  MapPin, 
  Search, 
  Navigation, 
  Map,
  Globe,
  Building2,
  Music2,
  Users,
  Clock,
  Star
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { locations } from '../data/enhancedMock';

const LocationPicker = ({ onLocationSelect, selectedLocation, trigger, showNearbyEvents = true }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentLocation, setCurrentLocation] = useState(null);
  const [nearbyLocations, setNearbyLocations] = useState([]);
  const [nearbyEvents, setNearbyEvents] = useState([]);

  // Mock nearby events
  const mockNearbyEvents = [
    {
      id: 'e001',
      name: 'Noite da MPB',
      venue: 'Teatro Municipal',
      date: '2024-02-15',
      distance: '2.3 km',
      attendees: 234,
      image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=300&h=200&fit=crop'
    },
    {
      id: 'e002', 
      name: 'Electronic Night',
      venue: 'Audio Club',
      date: '2024-02-16',
      distance: '5.7 km',
      attendees: 456,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop'
    },
    {
      id: 'e003',
      name: 'Rock na Lapa',
      venue: 'Circo Voador',
      date: '2024-02-17',
      distance: '8.1 km',
      attendees: 789,
      image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=300&h=200&fit=crop'
    }
  ];

  useEffect(() => {
    if (isOpen) {
      // Simulate getting current location
      getCurrentLocation();
      setNearbyEvents(mockNearbyEvents);
    }
  }, [isOpen]);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            name: 'Sua localização atual'
          };
          setCurrentLocation(location);
          
          // Find nearby locations (mock implementation)
          const nearby = locations.map(loc => ({
            ...loc,
            distance: calculateDistance(location, loc.coordinates)
          })).sort((a, b) => a.distance - b.distance);
          
          setNearbyLocations(nearby.slice(0, 5));
        },
        (error) => {
          console.error('Error getting location:', error);
          // Fallback to major cities
          setNearbyLocations(locations.slice(0, 5));
        }
      );
    } else {
      setNearbyLocations(locations.slice(0, 5));
    }
  };

  const calculateDistance = (pos1, pos2) => {
    // Simplified distance calculation (Haversine formula)
    const R = 6371; // Earth's radius in km
    const dLat = (pos2.lat - pos1.lat) * Math.PI / 180;
    const dLon = (pos2.lng - pos1.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(pos1.lat * Math.PI / 180) * Math.cos(pos2.lat * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const filteredLocations = locations.filter(location =>
    location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    location.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLocationSelect = (location) => {
    onLocationSelect && onLocationSelect(location);
    setIsOpen(false);
  };

  const getVenueIcon = (type) => {
    switch (type) {
      case 'venue':
        return <Building2 className="w-4 h-4" />;
      case 'club':
        return <Music2 className="w-4 h-4" />;
      default:
        return <MapPin className="w-4 h-4" />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" className="flex items-center space-x-2">
            <MapPin className="w-4 h-4" />
            <span>{selectedLocation ? selectedLocation.name : 'Adicionar localização'}</span>
          </Button>
        )}
      </DialogTrigger>
      
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Map className="w-5 h-5" />
            <span>Escolher Localização</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Buscar locais, endereços, venues..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Current Location */}
          {currentLocation && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Navigation className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-gray-100">Usar localização atual</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Baseado na sua localização GPS
                      </p>
                    </div>
                  </div>
                  <Button onClick={() => handleLocationSelect(currentLocation)}>
                    Usar esta
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            {/* Locations List */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                <Building2 className="w-5 h-5 mr-2" />
                {searchQuery ? 'Resultados da busca' : 'Locais próximos'}
              </h3>
              
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {(searchQuery ? filteredLocations : nearbyLocations).map((location) => (
                  <Card key={location.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3 flex-1">
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                            {getVenueIcon(location.type)}
                          </div>
                          
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                              {location.name}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                              {location.address}
                            </p>
                            
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              <div className="flex items-center space-x-1">
                                <Users className="w-3 h-3" />
                                <span>{location.capacity?.toLocaleString()} pessoas</span>
                              </div>
                              {location.distance && (
                                <div className="flex items-center space-x-1">
                                  <MapPin className="w-3 h-3" />
                                  <span>{location.distance.toFixed(1)} km</span>
                                </div>
                              )}
                            </div>

                            {/* Genres */}
                            {location.genres && (
                              <div className="flex flex-wrap gap-1 mt-2">
                                {location.genres.slice(0, 3).map((genre, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {genre}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <Button 
                          size="sm" 
                          onClick={() => handleLocationSelect(location)}
                          className="ml-2"
                        >
                          Selecionar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Nearby Events */}
            {showNearbyEvents && (
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                  <Music2 className="w-5 h-5 mr-2" />
                  Eventos próximos
                </h3>
                
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {nearbyEvents.map((event) => (
                    <Card key={event.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex space-x-3">
                          <img 
                            src={event.image} 
                            alt={event.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                              {event.name}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                              {event.venue}
                            </p>
                            
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              <div className="flex items-center space-x-1">
                                <Clock className="w-3 h-3" />
                                <span>{new Date(event.date).toLocaleDateString('pt-BR')}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MapPin className="w-3 h-3" />
                                <span>{event.distance}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Users className="w-3 h-3" />
                                <span>{event.attendees}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="flex items-center space-x-3 pt-4 border-t">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancelar
            </Button>
            <Button 
              variant="outline"
              onClick={getCurrentLocation}
              className="flex items-center space-x-2"
            >
              <Navigation className="w-4 h-4" />
              <span>Detectar localização</span>
            </Button>
            <div className="flex-1" />
            <div className="flex items-center space-x-1 text-sm text-gray-500">
              <Globe className="w-4 h-4" />
              <span>Alimentado por GPS</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// Location Display Component for showing selected location
export const LocationDisplay = ({ location, showDistance = false, className = "" }) => {
  if (!location) return null;

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <MapPin className="w-4 h-4 text-red-600" />
      <div className="flex-1">
        <p className="font-medium text-gray-900 dark:text-gray-100 text-sm">
          {location.name}
        </p>
        {location.address && (
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {location.address}
          </p>
        )}
      </div>
      {showDistance && location.distance && (
        <Badge variant="outline" className="text-xs">
          {location.distance.toFixed(1)} km
        </Badge>
      )}
    </div>
  );
};

export default LocationPicker;