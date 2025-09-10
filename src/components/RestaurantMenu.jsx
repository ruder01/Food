import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../supabaseClient.js';
import { useCart } from '../context/CartContext.jsx';

export default function RestaurantMenu() {
  const [loading, setLoading] = useState(true);
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [error, setError] = useState(null);

  const { id } = useParams();
  const { cart, addItem } = useCart();

  useEffect(() => {
    if (id) {
      fetchRestaurantAndMenu();
    }
  }, [id]);

  async function fetchRestaurantAndMenu() {
    try {
      setLoading(true);
      const { data: restaurantData, error: restaurantError } = await supabase
        .from('restaurants')
        .select('*')
        .eq('id', id)
        .single();

      if (restaurantError) throw restaurantError;
      setRestaurant(restaurantData);

      const { data: menuData, error: menuError } = await supabase
        .from('food_items')
        .select('*')
        .eq('restaurant_id', id);

      if (menuError) throw menuError;
      setMenuItems(menuData);
    } catch (error) {
      setError(error.message);
      setRestaurant(null);
      setMenuItems([]);
    } finally {
      setLoading(false);
    }
  }

  if (loading)
    return <p className="text-orange-500 text-center text-lg animate-pulse">🍴 Cooking menu...</p>;
  if (error)
    return <p className="text-red-500 text-center font-semibold">Error: {error}</p>;
  if (!restaurant)
    return <p className="text-gray-500 text-center">Restaurant not found.</p>;

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-br from-orange-100 via-white to-yellow-100 p-6">
      <div className="bg-white/90 backdrop-blur-lg p-10 rounded-3xl shadow-2xl max-w-3xl w-full border-4 border-orange-200 relative">
        {/* Decorative foodie emojis */}
        <div className="absolute -top-6 -left-6 text-5xl animate-spin-slow">🍕</div>
        <div className="absolute -bottom-8 -right-8 text-5xl animate-bounce">🥤</div>

        <Link
          to="/"
          className="text-green-600 font-semibold hover:underline mb-6 inline-block"
        >
          ← Back to Restaurants
        </Link>

        {/* Restaurant Header */}
        <h2 className="text-4xl font-extrabold text-gray-900 mb-2">{restaurant.name}</h2>
        <p className="text-lg text-gray-700 mb-6 italic">
          {restaurant.cuisine} · {restaurant.description}
        </p>

        <hr className="border-t-2 border-orange-200 mb-6" />

        {/* Menu Header */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-3xl font-bold text-gray-800">Menu 🍽️</h3>
          <p className="text-sm text-gray-600 bg-yellow-100 px-3 py-1 rounded-full shadow">
            Cart:{' '}
            <span className="font-bold text-orange-600">
              {cart.reduce((total, item) => total + item.quantity, 0)}
            </span>{' '}
            items
          </p>
        </div>

        {/* Menu Items */}
        {menuItems.length > 0 ? (
          <ul className="space-y-6">
            {menuItems.map((item) => (
              <li
                key={item.id}
                className="bg-gradient-to-r from-yellow-50 to-white p-6 rounded-2xl shadow-md border border-orange-200 flex flex-col sm:flex-row items-center justify-between gap-6 hover:shadow-xl transition-all duration-200"
              >
                <img
                  src={item.image_url || 'https://placehold.co/100x100?text=Food+Item'}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded-xl border-2 border-orange-300"
                />
                <div className="flex-1 text-center sm:text-left">
                  <h4 className="text-xl font-bold text-gray-900">{item.name}</h4>
                  <p className="text-gray-600 mt-1">{item.description}</p>
                  <p className="text-xl font-extrabold text-green-600 mt-3">₹{item.price}</p>
                </div>
                <button
                  onClick={() => addItem(item)}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-2 px-6 rounded-full shadow-lg hover:scale-105 transition-transform duration-200"
                >
                  Add to Cart ➕
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-center">
            No menu items available for this restaurant.
          </p>
        )}
      </div>
    </div>
  );
}
