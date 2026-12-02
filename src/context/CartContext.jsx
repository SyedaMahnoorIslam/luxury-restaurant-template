import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import menuData from '../data/menuData';
import signatureDishesData from '../data/signatureDishesData';
import { parseMenuPrice } from '../utils/orderUtils';

const STORAGE_KEY = 'luxury-restaurant-cart';
const productCatalog = [...menuData.flatMap((category) => category.items), ...signatureDishesData];
const productsById = new Map(productCatalog.map((product) => [product.id, product]));
const CartContext = createContext(null);

const loadCart = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const savedItems = JSON.parse(stored);
    if (!Array.isArray(savedItems)) throw new Error('Stored cart must be an array');

    return savedItems.reduce((items, saved) => {
      const product = productsById.get(saved.id);
      if (!product || !Number.isInteger(saved.quantity) || saved.quantity < 1) return items;
      items.push({ ...product, price: parseMenuPrice(product.price), quantity: saved.quantity });
      return items;
    }, []);
  } catch (error) {
    console.warn('Unable to restore the saved cart; starting with an empty cart.', error);
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      const savedItems = items.map(({ id, quantity }) => ({ id, quantity }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItems));
    } catch (error) {
      console.error('Unable to save the cart to local storage.', error);
    }
  }, [items]);

  const addItem = useCallback((product) => {
    const price = parseMenuPrice(product.price);
    setItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, price, quantity: 1 }];
    });
  }, []);

  const setQuantity = useCallback((id, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) return;
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const value = useMemo(() => ({
    items,
    itemCount: items.reduce((count, item) => count + item.quantity, 0),
    isCartOpen,
    addItem,
    setQuantity,
    removeItem,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
  }), [items, isCartOpen, addItem, setQuantity, removeItem]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
