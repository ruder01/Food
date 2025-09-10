import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { Link } from "react-router-dom";

export default function Profile() {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [initials, setInitials] = useState("");

  useEffect(() => {
    const getProfile = async () => {
      try {
        setLoading(true);
        const {
          data: { user },
          error,
        } = await supabase.auth.getUser();

        if (error) throw error;

        if (user?.email) {
          setEmail(user.email);
          setInitials(user.email.charAt(0).toUpperCase());
        }
      } catch (err) {
        console.error("Error loading profile:", err.message);
      } finally {
        setLoading(false);
      }
    };

    getProfile();
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-yellow-100 via-white to-orange-100 p-6">
      <div className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-3xl w-full max-w-md p-10 text-center border-4 border-yellow-200 relative overflow-hidden">
        
        {/* Decorative foodie emojis */}
        <div className="absolute -top-6 -right-6 text-5xl animate-bounce">🍩</div>
        <div className="absolute -bottom-6 -left-6 text-5xl animate-spin-slow">🍔</div>

        {loading ? (
          <p className="text-gray-500">Cooking your profile...</p>
        ) : (
          <>
            {/* Avatar with Initials */}
            <div className="w-24 h-24 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-yellow-500 text-white text-4xl font-extrabold shadow-lg mb-6 border-4 border-white">
              {initials}
            </div>

            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">My Profile</h2>
            <p className="text-gray-600 text-lg mb-6">📧 {email}</p>
          </>
        )}

        <Link
          to="/"
          className="inline-block mt-4 py-3 px-6 bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold rounded-2xl shadow-lg hover:scale-105 transition-transform duration-200"
        >
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
