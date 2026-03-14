import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { ShieldAlert, Map, Settings, User, Home, LogIn, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ReportForm } from './components/ReportForm';
import { DashboardMap } from './components/DashboardMap';
import { SetupGuide } from './components/SetupGuide';
import { Chatbot } from './components/Chatbot';
import { EmergencyContacts } from './components/EmergencyContacts';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { AuthProvider, useAuth } from './lib/AuthContext';
import { cn } from './lib/utils';

function Navigation() {
  const location = useLocation();
  const { session, signOut } = useAuth();
  
  const navItems = [
    { path: '/', label: 'Accueil', icon: Home, public: true },
    { path: '/report', label: 'Signaler', icon: User, public: false },
    { path: '/dashboard', label: 'Autorités', icon: Map, public: false },
    { path: '/setup', label: 'Configuration', icon: Settings, public: true },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-emerald-600 p-2 rounded-xl text-white">
              <ShieldAlert size={24} />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">SmartCity</span>
          </Link>
          <div className="flex space-x-1 sm:space-x-4 items-center">
            {navItems.filter(item => item.public || session).map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                    isActive 
                      ? "bg-emerald-50 text-emerald-700" 
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <Icon size={18} className={cn(isActive ? "text-emerald-600" : "text-gray-400")} />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
            
            {!session ? (
              <Link
                to="/auth"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all duration-200 ml-2 shadow-sm"
              >
                <LogIn size={18} />
                <span className="hidden sm:inline">Connexion</span>
              </Link>
            ) : (
              <button
                onClick={signOut}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 transition-all duration-200 ml-2"
              >
                <LogOut size={18} />
                <span className="hidden sm:inline">Déconnexion</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

function CitizenView() {
  const [success, setSuccess] = React.useState(false);

  if (success) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-2xl mx-auto mt-12 p-8 bg-white rounded-3xl shadow-sm border border-emerald-100 text-center space-y-6"
      >
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <ShieldAlert size={40} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Signalement envoyé</h2>
        <p className="text-lg text-gray-600">
          Merci pour votre vigilance. Les autorités ont été notifiées en temps réel et interviendront dans les plus brefs délais.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-md hover:shadow-lg"
        >
          Nouveau signalement
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <ReportForm onSuccess={() => setSuccess(true)} />
      <EmergencyContacts />
    </div>
  );
}

function AuthorityDashboard() {
  // Mock data for the dashboard
  const [incidents, setIncidents] = React.useState([
    {
      id: '1',
      latitude: 3.8480,
      longitude: 11.5021,
      type: { name: 'Accident de la circulation', icon: 'car-crash' },
      status: 'pending' as const,
      description: 'Collision entre deux véhicules au carrefour.',
      address: 'Poste Centrale, Yaoundé'
    },
    {
      id: '2',
      latitude: 3.8606,
      longitude: 11.5176,
      type: { name: 'Coupure ENEO', icon: 'zap' },
      status: 'in_progress' as const,
      description: 'Câble haute tension tombé sur la route.',
      address: 'Bastos, Yaoundé'
    }
  ]);

  const handleUpdateStatus = (id: string, newStatus: 'pending' | 'in_progress' | 'resolved') => {
    setIncidents(prev => prev.map(inc => 
      inc.id === id ? { ...inc, status: newStatus } : inc
    ));
  };

  return (
    <div className="max-w-7xl mx-auto mt-8 space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tableau de bord des autorités</h1>
          <p className="text-gray-500 mt-1">Vue en temps réel des incidents signalés dans votre zone.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="w-3 h-3 rounded-full bg-red-500"></span> En attente
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span> En cours
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="w-3 h-3 rounded-full bg-green-500"></span> Résolu
          </div>
        </div>
      </div>
      
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
        <DashboardMap incidents={incidents} onUpdateStatus={handleUpdateStatus} />
      </div>
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { session, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
      </div>
    );
  }
  
  if (!session) {
    return <Navigate to="/auth" replace />;
  }
  
  return <>{children}</>;
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><LandingPage /></PageWrapper>} />
        <Route path="/auth" element={<PageWrapper><AuthPage /></PageWrapper>} />
        <Route path="/report" element={<ProtectedRoute><PageWrapper><div className="px-4 sm:px-6 lg:px-8"><CitizenView /></div></PageWrapper></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><PageWrapper><div className="px-4 sm:px-6 lg:px-8"><AuthorityDashboard /></div></PageWrapper></ProtectedRoute>} />
        <Route path="/setup" element={<PageWrapper><div className="px-4 sm:px-6 lg:px-8"><SetupGuide /></div></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
          <Navigation />
          <main className="flex-1 pb-24">
            <AppRoutes />
          </main>
          <Chatbot />
        </div>
      </Router>
    </AuthProvider>
  );
}
