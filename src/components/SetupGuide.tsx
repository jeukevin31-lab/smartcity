import React from 'react';
import { Database, Shield, Key, CheckCircle2 } from 'lucide-react';

export function SetupGuide() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Configuration du Projet</h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Suivez ces étapes pour connecter votre base de données Supabase et configurer la sécurité.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
            <Key size={24} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">1. Variables d'environnement</h2>
          <p className="text-gray-600 leading-relaxed">
            Ajoutez les clés suivantes dans votre fichier <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-pink-600">.env</code> :
          </p>
          <div className="bg-gray-900 rounded-2xl p-4 overflow-x-auto">
            <pre className="text-sm text-green-400 font-mono">
              VITE_SUPABASE_URL="votre_url_supabase"<br/>
              VITE_SUPABASE_ANON_KEY="votre_cle_anon"<br/>
              VITE_GOOGLE_MAPS_API_KEY="votre_cle_google_maps"
            </pre>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
            <Database size={24} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">2. Schéma SQL</h2>
          <p className="text-gray-600 leading-relaxed">
            Copiez le contenu du fichier <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-pink-600">supabase/schema.sql</code> et exécutez-le dans l'éditeur SQL de votre projet Supabase.
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-gray-700">
              <CheckCircle2 className="text-emerald-500 flex-shrink-0" size={20} />
              <span>Crée les tables <code className="text-sm font-mono">profiles</code>, <code className="text-sm font-mono">incidents</code>, <code className="text-sm font-mono">incident_types</code></span>
            </li>
            <li className="flex items-center gap-3 text-gray-700">
              <CheckCircle2 className="text-emerald-500 flex-shrink-0" size={20} />
              <span>Active Supabase Realtime</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl shadow-xl text-white space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-white/10 text-white rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <Shield size={24} />
          </div>
          <h2 className="text-2xl font-bold">3. Sécurité RLS (Row Level Security)</h2>
        </div>
        
        <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">
          La sécurité des données est primordiale. Le filtrage par rôle est géré directement dans la base de données via RLS, empêchant tout accès non autorisé même via l'API directe.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
            <h3 className="text-xl font-semibold text-emerald-400 mb-4">Citoyens</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                <span>Ne peuvent voir <strong>que leurs propres signalements</strong>.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                <span>Ne peuvent insérer des signalements qu'avec leur propre <code className="text-sm font-mono bg-black/30 px-1 rounded">auth.uid()</code>.</span>
              </li>
            </ul>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
            <h3 className="text-xl font-semibold text-blue-400 mb-4">Autorités</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                <span>Peuvent voir <strong>tous les signalements</strong> (filtrables par zone).</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                <span>Peuvent mettre à jour le statut des incidents (En attente → En cours → Résolu).</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 bg-black/30 p-4 rounded-xl border border-white/10">
          <p className="text-sm text-slate-400 font-mono">
            Extrait SQL : <br/>
            <span className="text-pink-400">CREATE POLICY</span> "Citizens can view own incidents" <span className="text-pink-400">ON</span> public.incidents<br/>
            <span className="text-pink-400">FOR SELECT USING</span> (auth.uid() = citizen_id);
          </p>
        </div>
      </div>
    </div>
  );
}
