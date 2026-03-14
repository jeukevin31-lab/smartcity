import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { MapPin, Phone, ShieldAlert } from 'lucide-react';
import Markdown from 'react-markdown';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export function EmergencyContacts() {
  const [contacts, setContacts] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState<{ lat: number, lng: number } | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Error getting location for contacts:", error);
        }
      );
    }
  }, []);

  const fetchContacts = async () => {
    if (!location) {
      alert("Veuillez autoriser l'accès à votre position pour trouver les services d'urgence à proximité.");
      return;
    }

    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Quels sont les commissariats de police, casernes de pompiers ou hôpitaux les plus proches ?",
        config: {
          tools: [{ googleMaps: {} }],
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude: location.lat,
                longitude: location.lng
              }
            }
          }
        },
      });
      
      let text = response.text || "Aucune information trouvée.";
      
      // Append map links if available
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks && chunks.length > 0) {
        text += "\n\n**Liens utiles :**\n";
        chunks.forEach((chunk: any) => {
          if (chunk.maps?.uri && chunk.maps?.title) {
            text += `- [${chunk.maps.title}](${chunk.maps.uri})\n`;
          } else if (chunk.web?.uri && chunk.web?.title) {
            text += `- [${chunk.web.title}](${chunk.web.uri})\n`;
          }
        });
      }

      setContacts(text);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      setContacts("Erreur lors de la recherche des services d'urgence.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-red-100 overflow-hidden mt-8">
      <div className="p-6 bg-red-50 border-b border-red-100 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-red-900 flex items-center gap-2">
            <ShieldAlert className="text-red-600" />
            Services d'urgence à proximité
          </h2>
          <p className="text-red-700 mt-1 text-sm">Trouvez rapidement les autorités locales en cas de besoin.</p>
        </div>
        <button
          onClick={fetchContacts}
          disabled={loading || !location}
          className="bg-red-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <MapPin size={18} />
              Rechercher
            </>
          )}
        </button>
      </div>

      {contacts && (
        <div className="p-6 prose prose-red max-w-none prose-sm">
          <Markdown>{contacts}</Markdown>
        </div>
      )}
    </div>
  );
}
