'use client';

import type { ReactNode } from 'react';
import { createContext, useReducer, useEffect } from 'react';
import type { CartItem, Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

type CartState = {
  cartItems: CartItem[];
};

type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_STATE'; payload: CartState };

const initialState: CartState = {
  cartItems: [],
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const item = action.payload;
      const isHotSale = item.salePrice && item.hotOfferUntil && new Date(item.hotOfferUntil) > new Date();
      const price = isHotSale ? item.salePrice! : item.price;
      
      if (item.stock <= 0) return state;
      const existingItem = state.cartItems.find((i) => i.id === item.id);

      if (existingItem) {
        const newQuantity = existingItem.quantity + 1;
        if (newQuantity > item.stock) return state; 
        return {
          ...state,
          cartItems: state.cartItems.map((i) =>
            i.id === item.id ? { ...i, quantity: newQuantity, price } : i
          ),
        };
      }
      return {
        ...state,
        cartItems: [...state.cartItems, { ...item, quantity: 1, price, imageUrls: item.imageUrls || [] }],
      };
    }
    case 'REMOVE_ITEM': {
      return {
        ...state,
        cartItems: state.cartItems.filter((i) => i.id !== action.payload.id),
      };
    }
    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          cartItems: state.cartItems.filter((i) => i.id !== id),
        };
      }
      return {
        ...state,
        cartItems: state.cartItems.map((i) => {
            if (i.id === id) {
              const newQuantity = Math.min(quantity, i.stock);
              return { ...i, quantity: newQuantity };
            }
            return i;
        }),
      };
    }
    case 'CLEAR_CART':
      return { ...state, cartItems: [] };
    case 'SET_STATE':
        return action.payload;
    default:
      return state;
  }
}

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
};

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedState = localStorage.getItem('goxreme_cart');
      if (storedState) {
        dispatch({ type: 'SET_STATE', payload: JSON.parse(storedState) });
      }
    } catch (error) {
      console.error("No se pudo cargar el carrito desde localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('goxreme_cart', JSON.stringify(state));
    } catch (error) {
      console.error("No se pudo guardar el carrito en localStorage", error);
    }
  }, [state]);

  const addToCart = (product: Product) => {
    const existingItem = state.cartItems.find(i => i.id === product.id);
    const availableStock = product.stock - (existingItem?.quantity || 0);

    if (availableStock <= 0) {
        toast({
            title: 'Sin Stock',
            description: `No quedan más unidades de ${product.name}.`,
            variant: 'destructive',
        });
        return;
    }

    dispatch({ type: 'ADD_ITEM', payload: product });
    toast({
      title: 'Añadido al Carrito',
      description: `${product.name} está ahora en tu carrito.`,
    });
  };

  const removeFromCart = (id: string) => {
    const item = state.cartItems.find(i => i.id === id);
    dispatch({ type: 'REMOVE_ITEM', payload: { id } });
    if(item) {
        toast({
            title: 'Eliminado del Carrito',
            description: `${item.name} ha sido eliminado.`,
            variant: 'destructive',
        });
    }
  };

  const updateQuantity = (id: string, quantity: number) => {
    const item = state.cartItems.find(i => i.id === id);
    if(item && quantity > item.stock) {
        toast({
            title: 'Stock Superado',
            description: `Solo quedan ${item.stock} unidades de ${item.name}.`,
            variant: 'destructive',
        });
        dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity: item.stock } });
    } else {
        dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
    }
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const cartCount = state.cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = state.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems: state.cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
