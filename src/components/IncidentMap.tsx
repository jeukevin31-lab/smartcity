import React, { useState, useCallback, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '0.5rem'
};

const defaultCenter = {
  lat: 3.8480, // Yaoundé
  lng: 11.5021
};

interface IncidentMapProps {
  onLocationSelect: (lat: number, lng: number, address: string) => void;
}

export function IncidentMap({ onLocationSelect }: IncidentMapProps) {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [markerPos, setMarkerPos] = useState<google.maps.LatLngLiteral | null>(null);
  const [center, setCenter] = useState(defaultCenter);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setCenter(pos);
          setMarkerPos(pos);
          geocodePosition(pos);
        },
        () => {
          console.error("Error getting user location");
        }
      );
    }
  }, []);

  const geocodePosition = (pos: google.maps.LatLngLiteral) => {
    if (!window.google) return;
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ location: pos }, (results, status) => {
      if (status === 'OK' && results && results[0]) {
        onLocationSelect(pos.lat, pos.lng, results[0].formatted_address);
      } else {
        onLocationSelect(pos.lat, pos.lng, "Adresse inconnue");
      }
    });
  };

  const onClick = useCallback((e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
      setMarkerPos(pos);
      geocodePosition(pos);
    }
  }, [onLocationSelect]);

  const onLoad = useCallback(function callback(map: google.maps.Map) {
    setMap(map);
  }, []);

  const onUnmount = useCallback(function callback(map: google.maps.Map) {
    setMap(null);
  }, []);

  if (!isLoaded) return <div className="h-[400px] w-full bg-gray-100 animate-pulse rounded-lg flex items-center justify-center">Chargement de la carte...</div>;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={14}
      onLoad={onLoad}
      onUnmount={onUnmount}
      onClick={onClick}
      options={{
        disableDefaultUI: true,
        zoomControl: true,
      }}
    >
      {markerPos && <Marker position={markerPos} />}
    </GoogleMap>
  );
}
