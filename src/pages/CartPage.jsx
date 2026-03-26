import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const CartPage = () => {
  const { cart, totalPrice, dispatch } = useContext(ShopContext);

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-gray-950 pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-6">
            <i className="fas fa-shopping-cart text-4xl text-gray-600"></i>
        </div>
        <h1 className="text-3xl font-orbitron font-bold text-white mb-4">Il tuo carrello è vuoto</h1>
        <p className="text-gray-400 mb-8 max-w-md">Sembra che tu non abbia ancora aggiunto nulla. Esplora il nostro catalogo per trovare i migliori prodotti svapo.</p>
        <Link to="/catalogo" className="bg-cyan-600 px-8 py-3 rounded-lg text-white font-bold hover:bg-cyan-500 transition-colors">
            VAI AL CATALOGO
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-950 pt-24 pb-20 font-inter">
      <div className="container mx-auto px-4 md:px-8">
        
        <h1 className="text-3xl md:text-4xl font-orbitron font-bold text-white mb-8 border-b border-white/10 pb-4">
            Il Tuo Carrello
        </h1>

        <div className="flex flex-col lg:flex-row gap-12">
            
            {/* LEFT: Cart Items */}
            <div className="flex-1 space-y-4">
                {cart.map((item) => (
                    <div key={item.cartId} className="bg-gray-900 border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-6 group hover:border-cyan-500/30 transition-colors">
                        
                        {/* Img */}
                        <div className="w-24 h-24 bg-gray-800 rounded-lg p-2 flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                        </div>

                        {/* Info */}
                        <div className="flex-1 text-center sm:text-left">
                            <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                            <p className="text-sm text-gray-400 uppercase tracking-wide mb-1">{item.brand}</p>
                            
                            {/* Variants Display */}
                            <div className="flex flex-wrap justify-center sm:justify-start gap-2 text-xs font-bold text-gray-300">
                                {item.color && <span className="bg-gray-800 px-2 py-1 rounded border border-white/10">Colore: {item.color}</span>}
                                {item.nicotineSelected && <span className="bg-gray-800 px-2 py-1 rounded border border-white/10">Nicotina: {item.nicotineSelected}</span>}
                                {item.variant && <span className="bg-gray-800 px-2 py-1 rounded border border-white/10">{item.variant}</span>}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-6">
                            <div className="flex items-center bg-gray-800 rounded-lg border border-white/10">
                                <button 
                                    onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { cartId: item.cartId, qty: item.qty - 1 } })} 
                                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white"
                                >-</button>
                                <span className="w-8 text-center font-bold text-white">{item.qty}</span>
                                <button 
                                    onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { cartId: item.cartId, qty: item.qty + 1 } })} 
                                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white"
                                >+</button>
                            </div>
                            
                            <div className="text-right min-w-[80px]">
                                <div className="text-lg font-bold text-white">€{(item.price * item.qty).toFixed(2)}</div>
                                <div className="text-xs text-gray-500">€{item.price.toFixed(2)} / pz</div>
                            </div>

                            <button 
                                onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.cartId })} 
                                className="w-8 h-8 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
                            >
                                <i className="fas fa-trash-alt text-sm"></i>
                            </button>
                        </div>
                    </div>
                ))}

                <button 
                    onClick={() => dispatch({ type: 'CLEAR_CART' })}
                    className="text-red-400 text-sm hover:text-red-300 underline mt-4 flex items-center gap-2"
                >
                    <i className="fas fa-trash"></i> Svuota Carrello
                </button>
            </div>

            {/* RIGHT: Summary */}
            <div className="lg:w-96">
                <div className="bg-gray-800 rounded-xl p-6 border border-white/10 sticky top-24">
                    <h2 className="text-xl font-bold text-white mb-6">Riepilogo Ordine</h2>
                    
                    <div className="space-y-3 mb-6 border-b border-gray-700 pb-6">
                        <div className="flex justify-between text-gray-400">
                            <span>Subtotale</span>
                            <span>€{totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                            <span>Spedizione</span>
                            <span className="text-green-400">Gratis</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                            <span>Tasse (incluse)</span>
                            <span>€{(totalPrice * 0.22).toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="flex justify-between items-end mb-8">
                        <span className="text-lg font-bold text-white">Totale</span>
                        <span className="text-3xl font-bold text-cyan-400">€{totalPrice.toFixed(2)}</span>
                    </div>

                    <Link to="/checkout" className="block w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-center py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:scale-[1.02] transition-all">
                        PROCEDI AL PAGAMENTO
                    </Link>
                    
                    <div className="mt-4 flex justify-center gap-4 text-2xl text-gray-500 opacity-70">
                        <i className="fab fa-cc-visa"></i>
                        <i className="fab fa-cc-mastercard"></i>
                        <i className="fab fa-cc-paypal"></i>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </main>
  );
};

export default CartPage;