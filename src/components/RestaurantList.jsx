import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient.js';
import { Link } from 'react-router-dom';

export default function RestaurantList() {
  const [loading, setLoading] = useState(true);
  const [restaurants, setRestaurants] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  async function fetchRestaurants() {
    try {
      setLoading(true);
      const { data, error } = await supabase.from('restaurants').select('*');

      console.log('Supabase fetch result:', { data, error });

      if (error) throw error;
      setRestaurants(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <p className="text-gray-500">Loading restaurants...</p>;
  }

  if (error) {
    return <p className="text-red-500">Error: {error}</p>;
  }

  return (
    <div className="mt-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
        🍴 Browse Restaurants
      </h2>

      {restaurants.length > 0 ? (
        <div className="space-y-6">
          {restaurants.map((restaurant) => (
            <Link
              key={restaurant.id}
              to={`/restaurant/${restaurant.id}`}
              className="block"
            >
              <div className="flex items-center bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition-all duration-200 overflow-hidden">
                {/* Image */}
                <img
                  src={restaurant.image_url || "https://via.placeholder.com/150"}
                  alt={restaurant.name}
                  className="w-40 h-40 object-cover flex-shrink-0"
                />

                {/* Text content */}
                <div className="p-6 flex-1">
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {restaurant.name}
                  </h3>
                  <p className="text-gray-600 mt-2 line-clamp-3">
                    {restaurant.description}
                  </p>
                  <div className="flex items-center mt-2 text-gray-700">
                    <span role="img" aria-label="star" className="mr-1 text-yellow-400">★</span>
                    <span className="font-semibold">{restaurant.rating}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center">
          No restaurants found. Please add some in the Supabase dashboard.
        </p>
      )}
    </div>
  );
}
