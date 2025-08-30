'use client';

import { useCallback, useEffect, useState } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { Card, CardContent } from '@/components/ui/card';
import type { Rental } from '@/lib/filterUtils';

interface RentalsMapProps {
  rentals: Rental[];
  onMarkerClick: (rentalId: string) => void;
  highlightedRental?: string;
}

const mapStyles = [
  {
    featureType: 'all',
    elementType: 'geometry.fill',
    stylers: [{ color: '#f5f5f5' }]
  },
  {
    featureType: 'water',
    elementType: 'all',
    stylers: [{ color: '#c8d8e4' }]
  },
  {
    featureType: 'landscape',
    elementType: 'all',
    stylers: [{ color: '#e8f5e8' }]
  },
  {
    featureType: 'poi.park',
    elementType: 'all',
    stylers: [{ color: '#d4edda' }]
  }
];

const containerStyle = {
  width: '100%',
  height: '500px'
};

// Center on Uzbekistan
const center = {
  lat: 41.2995,
  lng: 69.2401
};

export default function RentalsMap({ rentals, onMarkerClick, highlightedRental }: RentalsMapProps) {
  const [selectedMarker, setSelectedMarker] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const onLoad = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const handleMarkerClick = (rental: Rental) => {
    setSelectedMarker(rental.id);
    onMarkerClick(rental.id);
  };

  const handleInfoWindowClose = () => {
    setSelectedMarker(null);
  };

  // Auto-select highlighted rental marker
  useEffect(() => {
    if (highlightedRental) {
      setSelectedMarker(highlightedRental);
    }
  }, [highlightedRental]);

  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    return (
      <Card className="w-full h-[500px]">
        <CardContent className="flex items-center justify-center h-full">
          <p className="text-muted-foreground text-center">
            Google Maps API kaliti konfiguratsiya qilinmagan.<br />
            Xaritani ko'rish uchun .env.local faylidagi kalitni sozlang.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardContent className="p-0">
        <LoadScript 
          googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}
          loadingElement={
            <div className="w-full h-[500px] flex items-center justify-center bg-muted">
              <p>Xarita yuklanmoqda...</p>
            </div>
          }
        >
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={6}
            onLoad={onLoad}
            options={{
              styles: mapStyles,
              zoomControl: true,
              streetViewControl: false,
              mapTypeControl: false,
              fullscreenControl: true,
            }}
          >
            {isLoaded && rentals.map((rental) => (
              <Marker
                key={rental.id}
                position={{ lat: rental.lat, lng: rental.lng }}
                onClick={() => handleMarkerClick(rental)}
                icon={{
                  path: google.maps.SymbolPath.CIRCLE,
                  fillColor: highlightedRental === rental.id ? '#16a34a' : '#22c55e',
                  fillOpacity: 1,
                  strokeColor: '#ffffff',
                  strokeWeight: 2,
                  scale: highlightedRental === rental.id ? 12 : 8,
                }}
                animation={highlightedRental === rental.id ? google.maps.Animation.BOUNCE : undefined}
              />
            ))}

            {selectedMarker && (
              <InfoWindow
                position={{
                  lat: rentals.find(r => r.id === selectedMarker)!.lat,
                  lng: rentals.find(r => r.id === selectedMarker)!.lng
                }}
                onCloseClick={handleInfoWindowClose}
              >
                {(() => {
                  const rental = rentals.find(r => r.id === selectedMarker)!;
                  return (
                    <div className="p-2 max-w-xs">
                      <h3 className="font-semibold text-sm mb-1">{rental.name}</h3>
                      <p className="text-xs text-gray-600 mb-2 line-clamp-2">{rental.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-sm">${rental.nightlyPrice}/kecha</span>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          ⭐ {rental.rating}
                        </span>
                      </div>
                    </div>
                  );
                })()}
              </InfoWindow>
            )}
          </GoogleMap>
        </LoadScript>
      </CardContent>
    </Card>
  );
}