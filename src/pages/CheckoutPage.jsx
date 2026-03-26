import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const CheckoutPage = () => {
  const { cart, totalPrice } = useContext(ShopContext);

  return (
    <main className="min-h-screen bg-gray-950 pt-24 pb-20 font-inter text-white">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        
        <h1 className="text-3xl font-orbitron font-bold mb-8 flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-cyan-600 flex items-center justify-center text-lg">1</span>
            Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* LEFT: Forms */}
            <div className="lg:col-span-2 space-y-8">
                
                {/* Spedizione */}
                <div className="bg-gray-900 border border-white/10 rounded-xl p-6">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <i className="fas fa-truck text-cyan-400"></i> Dati Spedizione
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="Nome" className="bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" />
                        <input type="text" placeholder="Cognome" className="bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" />
                        <input type="email" placeholder="Email" className="bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none md:col-span-2" />
                        <input type="text" placeholder="Indirizzo" className="bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none md:col-span-2" />
                        <input type="text" placeholder="Città" className="bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" />
                        <input type="text" placeholder="CAP" className="bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" />
                    </div>
                </div>

                {/* Pagamento (Fake) */}
                <div className="bg-gray-900 border border-white/10 rounded-xl p-6">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <i className="fas fa-credit-card text-purple-400"></i> Metodo di Pagamento
                    </h2>
                    <div className="space-y-3">
                        <label className="flex items-center gap-3 p-4 border border-cyan-500/50 bg-cyan-900/20 rounded-lg cursor-pointer">
                            <input type="radio" name="payment" defaultChecked className="text-cyan-500 focus:ring-cyan-500" />
                            <span className="font-bold">Carta di Credito / Debito</span>
                            <div className="ml-auto flex gap-2 text-xl text-gray-400">
                                <i className="fab fa-cc-visa"></i>
                                <i className="fab fa-cc-mastercard"></i>
                            </div>
                        </label>
                        <label className="flex items-center gap-3 p-4 border border-gray-700 bg-gray-800 rounded-lg cursor-pointer opacity-70 hover:opacity-100">
                            <input type="radio" name="payment" className="text-cyan-500 focus:ring-cyan-500" />
                            <span className="font-bold">PayPal</span>
                            <i className="fab fa-paypal ml-auto text-xl text-blue-400"></i>
                        </label>
                        <label className="flex items-center gap-3 p-4 border border-gray-700 bg-gray-800 rounded-lg cursor-pointer opacity-70 hover:opacity-100">
                            <input type="radio" name="payment" className="text-cyan-500 focus:ring-cyan-500" />
                            <span className="font-bold">Contrassegno (+ €4.00)</span>
                            <i className="fas fa-coins ml-auto text-xl text-yellow-400"></i>
                        </label>
                    </div>
                </div>

            </div>

            {/* RIGHT: Summary */}
            <div className="lg:col-span-1">
                <div className="bg-gray-800 border border-white/10 rounded-xl p-6 sticky top-24">
                    <h3 className="text-lg font-bold mb-4 text-white">Il tuo ordine ({cart.length})</h3>
                    
                    <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                        {cart.map(item => (
                            <div key={item.cartId} className="flex gap-3 text-sm">
                                <div className="w-12 h-12 bg-gray-900 rounded border border-white/5 p-1 flex-shrink-0">
                                    <img src={item.image} className="w-full h-full object-contain" alt="" />
                                </div>
                                <div className="flex-1">
                                    <div className="font-bold text-white">{item.name}</div>
                                    <div className="text-gray-400 text-xs">Qty: {item.qty}</div>
                                </div>
                                <div className="font-bold text-gray-300">€{(item.price * item.qty).toFixed(2)}</div>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-gray-700 pt-4 space-y-2 mb-6">
                        <div className="flex justify-between text-gray-400"><span>Subtotale</span><span>€{totalPrice.toFixed(2)}</span></div>
                        <div className="flex justify-between text-gray-400"><span>Spedizione</span><span className="text-green-400">Gratis</span></div>
                        <div className="flex justify-between text-xl font-bold text-white mt-4"><span>Totale</span><span className="text-cyan-400">€{totalPrice.toFixed(2)}</span></div>
                    </div>

                    <button className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg transition-colors">
                        CONFERMA ORDINE
                    </button>
                    
                    <p className="text-center text-xs text-gray-500 mt-4">
                        Cliccando confermi di aver letto i T&C. Transazione sicura SSL.
                    </p>
                </div>
            </div>

        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;