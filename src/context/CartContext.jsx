import { createContext, useContext, useState, useEffect } from 'react';

// 1. Create the Context
const CartContext = createContext();

// 2. Create a custom hook to use the context
export const useCart = () => {
  return useContext(CartContext);
};

// 3. Create a Provider component to wrap our app
export const CartProvider = ({ children }) => {
  // Load cart data from localStorage, or set an empty array if it doesn't exist
  const [cart, setCart] = useState(() => {
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : [];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem('cart', JSON.stringify(cart));
    } else {
      localStorage.removeItem('cart'); // Remove if cart is empty
    }
  }, [cart]);

  const addItem = (item) => {
    setCart((prevCart) => {
      // Check if the item is already in the cart
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);

      if (existingItem) {
        // If it exists, update the quantity
        return prevCart.map(cartItem =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        );
      } else {
        // If it's a new item, add it to the cart with quantity 1
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
  };

  const removeItem = (itemId) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== itemId));
  };

  const value = {
    cart,
    addItem,
    removeItem,
    clearCart: () => {
      setCart([]);
      localStorage.removeItem('cart'); // Also remove from localStorage when clearing
    },
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
