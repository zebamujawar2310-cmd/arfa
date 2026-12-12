"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/products";

type CartLine = { productId: string; quantity: number; color: string; size: string };
type StoreContextValue = {
  cart: CartLine[];
  wishlist: string[];
  addToCart: (product: Product, color: string, size: string) => void;
  setQuantity: (productId: string, color: string, size: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  clearCart: () => void;
  cartCount: number;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const cartStorageKey = "arfa-cart-v1";
const wishStorageKey = "arfa-wishlist-v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem(cartStorageKey) || "[]"));
      setWishlist(JSON.parse(localStorage.getItem(wishStorageKey) || "[]"));
    } catch {
      setCart([]);
      setWishlist([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  }, [cart, ready]);

  useEffect(() => {
    if (ready) localStorage.setItem(wishStorageKey, JSON.stringify(wishlist));
  }, [wishlist, ready]);

  const addToCart = useCallback((product: Product, color: string, size: string) => {
    setCart((current) => {
      const existing = current.find((line) => line.productId === product.id && line.color === color && line.size === size);
      return existing
        ? current.map((line) => line === existing ? { ...line, quantity: Math.min(line.quantity + 1, 20) } : line)
        : [...current, { productId: product.id, color, size, quantity: 1 }];
    });
  }, []);

  const setQuantity = useCallback((productId: string, color: string, size: string, quantity: number) => {
    setCart((current) => quantity <= 0
      ? current.filter((line) => !(line.productId === productId && line.color === color && line.size === size))
      : current.map((line) => line.productId === productId && line.color === color && line.size === size ? { ...line, quantity: Math.min(quantity, 20) } : line));
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((current) => current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]);
  }, []);

  const clearCart = useCallback(() => setCart([]), []);
  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const value = useMemo(() => ({ cart, wishlist, addToCart, setQuantity, toggleWishlist, clearCart, cartCount }), [cart, wishlist, addToCart, setQuantity, toggleWishlist, clearCart, cartCount]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}
