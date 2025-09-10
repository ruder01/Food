import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { supabase } from '../supabaseClient.js';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const placeOrder = async () => {
    if (cart.length === 0) {
      setMessage('Your cart is empty!');
      return;
    }

    try {
      setLoading(true);
      setMessage('Placing your order... 🍴');

      // 1. Get current user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      // 2. Insert order
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert({ user_id: user.id, total_price: total })
        .select()
        .single();

      if (orderError) throw orderError;
      const orderId = orderData.id;

      // 3. Insert items
      const orderItemsToInsert = cart.map(item => ({
        order_id: orderId,
        food_item_id: item.id,
        quantity: item.quantity,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItemsToInsert);

      if (itemsError) throw itemsError;

      // 4. Clear cart + navigate
      clearCart();
      setMessage('✅ Order placed successfully!');
      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (error) {
      setMessage(`Error placing order: ${error.message}`);
      console.error('Order placement failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 via-white to-orange-100 p-6">
      <div className="bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl max-w-lg w-full border border-orange-200">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">
          🛒 Your Cart
        </h2>

        {cart.length === 0 ? (
          <div className="text-center">
            <p className="text-gray-500 mb-4">Your cart is empty.</p>
            <Link
              to="/"
              className="inline-block py-3 px-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl shadow-md hover:scale-105 transition-transform duration-200"
            >
              ← Back to Dashboard
            </Link>
          </div>
        ) : (
          <>
            <ul className="space-y-4">
              {cart.map(item => (
                <li
                  key={item.id}
                  className="flex justify-between items-center p-4 bg-gray-50 rounded-lg shadow-sm border border-gray-200"
                >
                  <span className="text-lg font-medium text-gray-800">
                    {item.name} <span className="text-gray-500">x {item.quantity}</span>
                  </span>
                  <span className="text-lg font-bold text-green-600">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>

            <hr className="my-6 border-t-2 border-gray-200" />

            <div className="flex justify-between items-center text-xl font-bold text-gray-900 mb-6">
              <span>Total:</span>
              <span className="text-green-600">₹{total.toFixed(2)}</span>
            </div>

            <button
              onClick={placeOrder}
              disabled={loading}
              className="w-full py-3 px-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-orange-400 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </>
        )}

        {message && (
          <p
            className={`mt-4 text-center text-sm font-medium ${
              message.startsWith('Error') ? 'text-red-500' : 'text-green-600'
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
