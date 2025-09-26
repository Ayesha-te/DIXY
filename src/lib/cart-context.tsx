import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  selectedOptions?: { [key: string]: string };
}

// Legacy interface for backwards compatibility
export interface LegacyCartItem {
  itemId: string;
  variantIndex: number;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeItem: (itemId: string, selectedOptions?: { [key: string]: string }) => void;
  updateQuantity: (itemId: string, quantity: number, selectedOptions?: { [key: string]: string }) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getItemCount: () => number;
  // Legacy methods for backwards compatibility
  cart: LegacyCartItem[];
  addToCart: (itemId: string, variantIndex: number) => void;
  removeFromCart: (itemId: string, variantIndex: number) => void;
  getTotal: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setItems(parsedCart);
      } catch (error) {
        console.error('Failed to parse saved cart:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addItem = (item: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(existingItem => 
        existingItem.id === item.id && 
        JSON.stringify(existingItem.selectedOptions) === JSON.stringify(item.selectedOptions)
      );
      
      if (existingIndex !== -1) {
        return prev.map((existingItem, index) =>
          index === existingIndex
            ? { ...existingItem, quantity: existingItem.quantity + quantity }
            : existingItem
        );
      }
      
      return [...prev, { ...item, quantity }];
    });
  };

  const removeItem = (itemId: string, selectedOptions?: { [key: string]: string }) => {
    setItems(prev => 
      prev.filter(item => 
        !(item.id === itemId && 
          JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions))
      )
    );
  };

  const updateQuantity = (itemId: string, quantity: number, selectedOptions?: { [key: string]: string }) => {
    if (quantity <= 0) {
      removeItem(itemId, selectedOptions);
      return;
    }
    
    setItems(prev => 
      prev.map(item =>
        item.id === itemId && 
        JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getItemCount = () => {
    return items.reduce((count, item) => count + item.quantity, 0);
  };

  // Legacy methods for backwards compatibility
  const cart = items.map((item, index) => ({
    itemId: item.id,
    variantIndex: index,
    quantity: item.quantity
  }));

  const addToCart = (itemId: string, variantIndex: number) => {
    // This is a legacy method - for now just increment the first matching item
    const existingItem = items.find(item => item.id === itemId);
    if (existingItem) {
      addItem({
        id: existingItem.id,
        name: existingItem.name,
        price: existingItem.price,
        selectedOptions: existingItem.selectedOptions
      });
    }
  };

  const removeFromCart = (itemId: string, variantIndex: number) => {
    // Legacy method - remove first matching item
    const existingItem = items.find(item => item.id === itemId);
    if (existingItem) {
      removeItem(itemId, existingItem.selectedOptions);
    }
  };

  const getTotal = () => getTotalPrice();

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getTotalPrice,
      getItemCount,
      // Legacy compatibility
      cart,
      addToCart,
      removeFromCart,
      getTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};