import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient.js";
import { Link } from "react-router-dom";
import RestaurantList from "./RestaurantList.jsx";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");

  useEffect(() => {
    getProfile();
  }, []);

  async function getProfile() {
    try {
      setLoading(true);
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) setEmail(user.email);
    } catch (error) {
      console.error("Error fetching user profile:", error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error) {
      console.error("Error logging out:", error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-white to-yellow-100 flex items-center justify-center p-6">
      <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl w-full max-w-5xl p-10 border-4 border-yellow-200 relative overflow-hidden">
        
        {/* Decorative Food Emojis */}
        <div className="absolute -top-4 -right-4 text-6xl animate-spin-slow">🍕</div>
        <div className="absolute -bottom-6 -left-4 text-6xl animate-bounce">🍔</div>

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Welcome, Foodie! <span className="ml-2">🍜🍩</span>
          </h2>
        </div>

        {/* Restaurant List */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              🍽️ Available Restaurants
            </h3>
            <Link
              to="/scan"
              className="py-2 px-4 text-sm bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-xl shadow-md hover:scale-105 transition-transform duration-200"
            >
              📷 Scan QR
            </Link>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 shadow-inner border border-yellow-200">
            <RestaurantList />
          </div>
        </section>

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <button
            onClick={handleLogout}
            disabled={loading}
            className="py-3 px-4 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-2xl shadow-lg hover:scale-105 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            🚪 Logout
          </button>

          <Link
            to="/checkout"
            className="py-3 px-4 text-center bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold rounded-2xl shadow-lg hover:scale-105 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2"
          >
            🛒 View Cart & Checkout
          </Link>

          <Link
            to="/profile"
            className="py-3 px-4 text-center bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold rounded-2xl shadow-lg hover:scale-105 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2"
          >
            👤 My Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
