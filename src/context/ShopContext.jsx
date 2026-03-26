import React, { createContext, useReducer, useEffect } from 'react';

// Stato Iniziale
const initialState = {
  cart: JSON.parse(localStorage.getItem('vapeCart')) || [], // Recupera da localstorage se c'è
  isCartOpen: false,
};

export const ShopContext = createContext(initialState);

// Helper per generare ID univoco nel carrello
// Combina ID prodotto + Colore/Nicotina/Variante
const generateCartId = (product) => {
  const variant = product.color || product.nicotineSelected || product.variant || 'standard';
  return `${product.id}-${variant}`;
};

const shopReducer = (state, action) => {
  switch (action.type) {
    
    case 'ADD_TO_CART': {
      const productToAdd = action.payload;
      const cartId = generateCartId(productToAdd);
      
      // Cerca se esiste già ESATTAMENTE questa variante
      const existingItem = state.cart.find((item) => item.cartId === cartId);

      let updatedCart;
      
      if (existingItem) {
        // Se esiste, aumenta quantità
        updatedCart = state.cart.map((item) =>
          item.cartId === cartId
            ? { ...item, qty: item.qty + productToAdd.qty }
            : item
        );
      } else {
        // Se è nuovo, aggiungilo con il cartId calcolato
        updatedCart = [...state.cart, { ...productToAdd, cartId }];
      }

      return { ...state, cart: updatedCart, isCartOpen: true };
    }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter((item) => item.cartId !== action.payload),
      };

    case 'UPDATE_QTY':
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.cartId === action.payload.cartId
            ? { ...item, qty: Math.max(1, action.payload.qty) } // Mai meno di 1
            : item
        ),
      };

    case 'CLEAR_CART':
      return { ...state, cart: [] };

    case 'TOGGLE_CART':
      return { ...state, isCartOpen: !state.isCartOpen };

    default:
      return state;
  }
};

export const ShopProvider = ({ children }) => {
  const [state, dispatch] = useReducer(shopReducer, initialState);

  // Calcoli Derivati (totali)
  const totalItems = state.cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = state.cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // Persistenza LocalStorage
  useEffect(() => {
    localStorage.setItem('vapeCart', JSON.stringify(state.cart));
  }, [state.cart]);

  return (
    <ShopContext.Provider value={{ 
        ...state, 
        cartCount: totalItems, 
        totalItems, 
        totalPrice, 
        dispatch 
    }}>
      {children}
    </ShopContext.Provider>
  );
};