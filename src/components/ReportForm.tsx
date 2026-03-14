import React, { useState } from 'react';
import { Camera, MapPin, AlertTriangle, Send } from 'lucide-react';
import { IncidentMap } from './IncidentMap';
import { supabase } from '../lib/supabase';

interface ReportFormProps {
  onSuccess: () => void;
}

export function ReportForm({ onSuccess }: ReportFormProps) {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    type_id: '',
    description: '',
    latitude: 0,
    longitude: 0,
    address: '',
    photo: null as File | null,
  });

  const incidentTypes = [
    { id: '1', name: 'Accident de la circulation', icon: 'car-crash' },
    { id: '2', name: 'Incendie', icon: 'flame' },
    { id: '3', name: 'Coupure ENEO', icon: 'zap' },
    { id: '4', name: "Fuite CAMWATER", icon: 'droplet' },
    { id: '5', name: "Braquage / Agression", icon: 'alert-triangle' },
  ];

  const handleLocationSelect = (lat: number, lng: number, address: string) => {
    setFormData(prev => ({ ...prev, latitude: lat, longitude: lng, address }));
  };

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, photo: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.type_id || !formData.latitude || !formData.longitude || !formData.description) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    setLoading(true);
    try {
      let photo_url = null;

      // Mock Supabase logic if not connected
      if (!supabase) {
        console.log("Mocking submission:", formData);
        setTimeout(() => {
          setLoading(false);
          onSuccess();
        }, 1500);
        return;
      }

      // 1. Upload photo if exists
      if (formData.photo) {
        const fileExt = formData.photo.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('incident-photos')
          .upload(filePath, formData.photo);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from('incident-photos').getPublicUrl(filePath);
        photo_url = data.publicUrl;
      }

      // 2. Insert incident
      const { error } = await supabase.from('incidents').insert({
        type_id: formData.type_id,
        description: formData.description,
        latitude: formData.latitude,
        longitude: formData.longitude,
        address: formData.address,
        photo_url,
        status: 'pending'
      });

      if (error) throw error;
      onSuccess();
    } catch (error: any) {
      console.error('Error submitting report:', error);
      alert('Erreur lors de la soumission: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 bg-emerald-50 border-b border-emerald-100">
        <h2 className="text-2xl font-bold text-emerald-900 flex items-center gap-2">
          <AlertTriangle className="text-emerald-600" />
          Signaler un incident
        </h2>
        <p className="text-emerald-700 mt-1">Votre signalement aide à garder notre communauté en sécurité.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-8">
        {/* Step 1: Location */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm">1</div>
            Localisation
          </div>
          <p className="text-sm text-gray-500">Cliquez sur la carte ou utilisez votre position actuelle.</p>
          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <IncidentMap onLocationSelect={handleLocationSelect} />
          </div>
          {formData.address && (
            <div className="flex items-start gap-2 bg-gray-50 p-3 rounded-lg border border-gray-200">
              <MapPin className="text-gray-400 mt-0.5 flex-shrink-0" size={18} />
              <p className="text-sm text-gray-700">{formData.address}</p>
            </div>
          )}
        </div>

        {/* Step 2: Details */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm">2</div>
            Détails de l'incident
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Type d'incident *</label>
              <select
                value={formData.type_id}
                onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                required
              >
                <option value="">Sélectionnez un type</option>
                {incidentTypes.map(type => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Photo (Optionnel)</label>
              <div className="relative border-2 border-dashed border-gray-300 rounded-xl px-4 py-3 hover:bg-gray-50 transition-colors text-center cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handlePhotoCapture}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="flex items-center justify-center gap-2 text-gray-500">
                  <Camera size={20} />
                  <span className="text-sm">{formData.photo ? formData.photo.name : 'Prendre une photo'}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none"
              placeholder="Décrivez la situation en quelques mots..."
              required
            />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <button
            type="submit"
            disabled={loading || !formData.latitude || !formData.type_id || !formData.description}
            className="w-full bg-emerald-600 text-white rounded-xl py-4 font-semibold text-lg hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Send size={20} />
                Envoyer le signalement
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
