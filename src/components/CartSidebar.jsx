import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const CartSidebar = () => {
  const { cart, isCartOpen, dispatch, totalPrice } = useContext(ShopContext);

  const closeCart = () => dispatch({ type: 'TOGGLE_CART' });

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-[99] transition-opacity duration-300 ${isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={closeCart}
      ></div>

      {/* Sidebar Panel */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-gray-900 border-l border-white/10 z-[100] transform transition-transform duration-300 shadow-2xl flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-gray-800">
          <h2 className="text-xl font-orbitron font-bold text-white">Carrello</h2>
          <button onClick={closeCart} className="text-gray-400 hover:text-white transition-colors">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center pt-20 text-gray-500">
              <i className="fas fa-shopping-basket text-4xl mb-4 opacity-50"></i>
              <p>Il tuo carrello è vuoto.</p>
              <button onClick={closeCart} className="mt-4 text-cyan-400 underline">Inizia lo shopping</button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.cartId} className="flex gap-4 group">
                {/* Image */}
                <div className="w-20 h-20 bg-gray-800 rounded-lg flex items-center justify-center p-2 border border-white/5">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                </div>
                
                {/* Info */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-white text-sm line-clamp-1">{item.name}</h3>
                    <button 
                        onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.cartId })} 
                        className="text-gray-500 hover:text-red-500 transition-colors"
                    >
                        <i className="fas fa-trash-alt text-xs"></i>
                    </button>
                  </div>
                  
                  {/* Varianti Dinamiche */}
                  <div className="text-xs text-gray-400 mb-2">
                    {item.color && <span>Colore: <span className="text-white">{item.color}</span></span>}
                    {item.nicotineSelected && <span>Nicotina: <span className="text-white">{item.nicotineSelected}</span></span>}
                    {item.variant && <span>Opzione: <span className="text-white">{item.variant}</span></span>}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center bg-gray-800 rounded border border-white/10">
                        <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { cartId: item.cartId, qty: item.qty - 1 } })} className="px-2 py-1 hover:bg-white/10 text-gray-400">-</button>
                        <span className="px-2 text-sm font-bold text-white">{item.qty}</span>
                        <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { cartId: item.cartId, qty: item.qty + 1 } })} className="px-2 py-1 hover:bg-white/10 text-gray-400">+</button>
                    </div>
                    <span className="font-bold text-cyan-400">€{(item.price * item.qty).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-gray-800">
            <div className="flex justify-between items-center mb-4 text-lg font-bold text-white">
              <span>Totale:</span>
              <span>€{totalPrice.toFixed(2)}</span>
            </div>
            <Link 
                to="/checkout" 
                onClick={closeCart}
                className="block w-full bg-gradient-to-r from-cyan-600 to-purple-600 text-center py-4 rounded-xl font-bold text-white shadow-lg hover:scale-[1.02] transition-transform"
            >
                VAI AL CHECKOUT
            </Link>
            <Link 
                to="/carrello" 
                onClick={closeCart}
                className="block w-full text-center mt-3 text-sm text-gray-400 hover:text-white"
            >
                Visualizza Carrello
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;