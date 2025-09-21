import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { Routes, Route } from 'react-router-dom';
import RestaurantMenu from './components/RestaurantMenu';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Checkout from './components/Checkout';
import Profile from "./components/Profile";
import './index.css' 
import QRScanner from './components/QRScanner';

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  return (
    <div className="container" style={{ padding: '50px 0 100px 0' }}>
      <Routes>
        <Route path="/" element={!session ? <Auth /> : <Dashboard />} />
        <Route path="/restaurant/:id" element={<RestaurantMenu />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/scan" element={<QRScanner/>} /> 

      </Routes>
    </div>
  );
}

export default App;