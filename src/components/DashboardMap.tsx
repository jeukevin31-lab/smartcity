import React, { useState, useCallback, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '600px',
  borderRadius: '0.5rem'
};

const defaultCenter = {
  lat: 3.8480, // Yaoundé
  lng: 11.5021
};

interface Incident {
  id: string;
  latitude: number;
  longitude: number;
  type: { name: string, icon: string };
  status: 'pending' | 'in_progress' | 'resolved';
  description: string;
  address: string;
}

interface DashboardMapProps {
  incidents: Incident[];
  onUpdateStatus?: (id: string, status: 'pending' | 'in_progress' | 'resolved') => void;
}

export function DashboardMap({ incidents, onUpdateStatus }: DashboardMapProps) {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);

  const onLoad = useCallback(function callback(map: google.maps.Map) {
    setMap(map);
  }, []);

  const onUnmount = useCallback(function callback(map: google.maps.Map) {
    setMap(null);
  }, []);

  const getMarkerIcon = (status: string) => {
    switch (status) {
      case 'pending': return 'http://maps.google.com/mapfiles/ms/icons/red-dot.png';
      case 'in_progress': return 'http://maps.google.com/mapfiles/ms/icons/yellow-dot.png';
      case 'resolved': return 'http://maps.google.com/mapfiles/ms/icons/green-dot.png';
      default: return 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png';
    }
  };

  if (!isLoaded) return <div className="h-[600px] w-full bg-gray-100 animate-pulse rounded-lg flex items-center justify-center">Chargement de la carte...</div>;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={defaultCenter}
      zoom={12}
      onLoad={onLoad}
      onUnmount={onUnmount}
      options={{
        disableDefaultUI: true,
        zoomControl: true,
      }}
    >
      {incidents.map((incident) => (
        <Marker
          key={incident.id}
          position={{ lat: incident.latitude, lng: incident.longitude }}
          icon={getMarkerIcon(incident.status)}
          onClick={() => {
            setSelectedIncident(incident);
            if (map) {
              map.panTo({ lat: incident.latitude, lng: incident.longitude });
            }
          }}
        />
      ))}

      {selectedIncident && (
        <InfoWindow
          position={{ lat: selectedIncident.latitude, lng: selectedIncident.longitude }}
          onCloseClick={() => setSelectedIncident(null)}
        >
          <div className="p-2 max-w-xs">
            <h3 className="font-bold text-lg mb-1">{selectedIncident.type.name}</h3>
            <p className="text-sm text-gray-600 mb-2">{selectedIncident.address}</p>
            <p className="text-sm mb-2">{selectedIncident.description}</p>
            <div className="flex flex-col gap-2 mt-3">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Statut de l'intervention</label>
              <select 
                value={selectedIncident.status}
                onChange={(e) => {
                  const newStatus = e.target.value as 'pending' | 'in_progress' | 'resolved';
                  if (onUpdateStatus) {
                    onUpdateStatus(selectedIncident.id, newStatus);
                    setSelectedIncident({ ...selectedIncident, status: newStatus });
                    if (map) {
                      map.panTo({ lat: selectedIncident.latitude, lng: selectedIncident.longitude });
                    }
                  }
                }}
                className={`w-full px-3 py-2 text-sm font-semibold rounded-xl border-0 ring-1 ring-inset focus:ring-2 focus:ring-inset outline-none transition-all cursor-pointer ${
                  selectedIncident.status === 'pending' ? 'bg-red-50 text-red-800 ring-red-200 focus:ring-red-500' :
                  selectedIncident.status === 'in_progress' ? 'bg-yellow-50 text-yellow-800 ring-yellow-200 focus:ring-yellow-500' :
                  'bg-green-50 text-green-800 ring-green-200 focus:ring-green-500'
                }`}
              >
                <option value="pending">🔴 En attente</option>
                <option value="in_progress">🟡 En cours</option>
                <option value="resolved">🟢 Résolu</option>
              </select>
            </div>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}
