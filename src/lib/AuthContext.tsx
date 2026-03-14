import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from './supabase';

type AuthContextType = {
  session: any;
  loading: boolean;
  signInMock: () => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType>({
  session: null,
  loading: true,
  signInMock: () => {},
  signOut: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        setSession(session);
        setLoading(false);
      });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session);
      });

      return () => subscription.unsubscribe();
    } else {
      const mock = localStorage.getItem('mockSession');
      if (mock) {
        setSession(JSON.parse(mock));
      }
      setLoading(false);
    }
  }, []);

  const signInMock = () => {
    const mock = { user: { id: 'mock-123', email: 'citoyen@smartcity.cm' } };
    localStorage.setItem('mockSession', JSON.stringify(mock));
    setSession(mock);
  };

  const signOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem('mockSession');
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ session, loading, signInMock, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
