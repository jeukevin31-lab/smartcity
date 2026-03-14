import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, MapPin, Bell, ArrowRight, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden bg-emerald-900 text-white py-20">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-400 via-emerald-900 to-black"></div>
        <div className="absolute inset-0 z-0 bg-[url('https://picsum.photos/seed/yaounde/1920/1080?blur=4')] bg-cover bg-center mix-blend-overlay opacity-30" referrerPolicy="no-referrer"></div>
        
        <motion.div 
          initial="hidden"
          animate="show"
          variants={containerVariants}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-100 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            SmartCity - Actif au Cameroun (Yaoundé, Douala et régions)
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            Protégez votre ville en <span className="text-amber-400">temps réel</span>.
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-emerald-100 max-w-2xl mx-auto font-light">
            Signalez les incidents, alertez les autorités (Police, Pompiers, ENEO, CAMWATER) et suivez les interventions autour de vous.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link 
              to="/auth" 
              className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-400 text-emerald-950 rounded-2xl font-bold text-lg transition-all shadow-[0_0_40px_-10px_rgba(245,158,11,0.5)] flex items-center justify-center gap-2 hover:scale-105"
            >
              Signaler un incident <ArrowRight size={20} />
            </Link>
            <Link 
              to="/dashboard" 
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-2xl font-semibold text-lg transition-all flex items-center justify-center gap-2 hover:scale-105"
            >
              Accès Autorités
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Emergency Numbers Banner */}
      <section className="bg-red-600 text-white py-4 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-sm md:text-base font-medium">
            <div className="flex items-center gap-2 hover:scale-110 transition-transform cursor-default"><Phone size={18} className="text-red-200" /> Police / Secours : <span className="text-xl font-bold">117</span></div>
            <div className="flex items-center gap-2 hover:scale-110 transition-transform cursor-default"><Phone size={18} className="text-red-200" /> Gendarmerie : <span className="text-xl font-bold">113</span></div>
            <div className="flex items-center gap-2 hover:scale-110 transition-transform cursor-default"><Phone size={18} className="text-red-200" /> Pompiers : <span className="text-xl font-bold">118</span></div>
            <div className="flex items-center gap-2 hover:scale-110 transition-transform cursor-default"><Phone size={18} className="text-red-200" /> SAMU : <span className="text-xl font-bold">119</span></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900">Comment ça marche ?</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Une plateforme simple et rapide pour connecter les citoyens aux services d'intervention compétents.</p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div variants={itemVariants} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <MapPin size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">1. Géolocalisez</h3>
              <p className="text-gray-600 leading-relaxed">
                Utilisez la carte interactive pour indiquer précisément le lieu de l'incident (accident, braquage, etc.).
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                <ShieldAlert size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">2. Détaillez</h3>
              <p className="text-gray-600 leading-relaxed">
                Ajoutez une photo et une description. Qu'il s'agisse d'un poteau ENEO tombé ou d'une fuite CAMWATER, chaque détail compte.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-6">
                <Bell size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">3. Alertez</h3>
              <p className="text-gray-600 leading-relaxed">
                Les autorités compétentes de votre zone sont immédiatement notifiées et peuvent coordonner leur intervention.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
