import React, { useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

// --- DATABASE UNIFICATO LIQUIDI (MOCK) ---
// Raccoglie tutti i dati delle varie pagine liquidi per permettere il routing corretto
const allLiquidsData = [
  // 10ml Pronti
  { id: 401, type: '10ml', brand: 'Vaporart', name: 'Malby', flavor: 'Tabaccoso', price: 5.50, nicotine: [0, 4, 8, 14], image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/b28a691410-e6139d9c30a09570dbc7.png', description: 'Il tabaccoso per eccellenza, secco e deciso.', badge: { text: 'BEST SELLER', color: 'bg-amber-500' } },
  { id: 402, type: '10ml', brand: 'DEA Flavor', name: 'Mexico', flavor: 'Tabaccoso', price: 5.90, nicotine: [0, 4, 9, 14, 18], image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/5fe0b96f27-c303a7750b03b7b3eb7b.png', description: 'Tabacco latakia e virginia, morbido e vellutato.', badge: null },
  { id: 403, type: '10ml', brand: 'Liqua', name: 'Berry Mix', flavor: 'Fruttato', price: 4.90, nicotine: [0, 3, 6, 12], image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/6e286d020c-1144967ae882452a724d.png', description: 'Un mix esplosivo di frutti di bosco.', badge: { text: 'PROMO', color: 'bg-pink-500' } },
  { id: 404, type: '10ml', brand: 'TNT Vape', name: 'Booms', flavor: 'Tabaccoso', price: 6.50, nicotine: [0, 4, 8, 16], image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/b37707ea28-98c3f1b5cd4244d1f757.png', description: 'Il sigaretto alla vaniglia più amato.', badge: null },
  { id: 405, type: '10ml', brand: 'Vaporart', name: 'Shinobi', flavor: 'Fruttato', price: 5.50, nicotine: [0, 4, 8], image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/27bad43705-dbec324dc15e76931ad5.png', description: 'Papaya, fico d\'india e zucchero.', badge: null },
  { id: 406, type: '10ml', brand: 'Dreamods', name: 'Lemon Tart', flavor: 'Cremoso', price: 5.00, nicotine: [0, 3, 6, 9], image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/c67e870ac8-4e4d48483b670af122e8.png', description: 'Crostata al limone dolce e friabile.', badge: { text: 'NUOVO', color: 'bg-cyan-500' } },
  { id: 407, type: '10ml', brand: 'T-Juice', name: 'Red Astaire', flavor: 'Mentolato', price: 5.90, nicotine: [0, 3, 6, 12, 18], image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/8cab54c517-28eaf4209174ad956802.png', description: 'Uva rossa e frutti di bosco con eucalipto.', badge: null },

  // 30ml Mini Shot
  { id: 501, type: '30ml', brand: 'Galactika', name: 'Double Custard', flavor: 'Cremoso', price: 10.90, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/c67e870ac8-4e4d48483b670af122e8.png', description: 'Doppia crema custard alla vaniglia.', badge: { text: 'BEST SELLER', color: 'bg-yellow-500' } },
  { id: 502, type: '30ml', brand: 'TNT Vape', name: 'Booms Reserve', flavor: 'Tabaccoso', price: 11.50, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/b28a691410-e6139d9c30a09570dbc7.png', description: 'Tabacco da sigaro barricato.', badge: null },
  { id: 503, type: '30ml', brand: 'Valkiria', name: 'Shinobi', flavor: 'Fruttato', price: 9.90, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/27bad43705-dbec324dc15e76931ad5.png', description: 'Papaya e fico d\'india.', badge: { text: '-20%', color: 'bg-green-500' } },
  { id: 504, type: '30ml', brand: 'La Tabaccheria', name: 'Mata Fina', flavor: 'Tabaccoso', price: 12.90, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/5fe0b96f27-c303a7750b03b7b3eb7b.png', description: 'Estratto di tabacco organico.', badge: { text: 'ORGANICO', color: 'bg-amber-600' } },
  { id: 505, type: '30ml', brand: 'Suprem-e', name: 'First Pick Re-Brand', flavor: 'Tabaccoso', price: 10.50, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/6e286d020c-1144967ae882452a724d.png', description: 'Virginia con vaniglia e caramello.', badge: null },
  { id: 506, type: '30ml', brand: 'Dreamods', name: 'Cereal Killer', flavor: 'Cremoso', price: 9.90, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/c230d77213-1fdf31543d93beb1452c.png', description: 'Latte con cereali e frutta.', badge: null },

  // 60ml Scomposti
  { id: 601, type: '60ml', brand: 'Vaporart', name: 'Round', flavor: 'Cremoso', price: 16.90, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/c67e870ac8-4e4d48483b670af122e8.png', description: 'Gelato alla vaniglia con ribes nero.', badge: { text: 'ICONICO', color: 'bg-rose-500' } },
  { id: 602, type: '60ml', brand: 'TNT Vape', name: 'Booms Origin', flavor: 'Tabaccoso', price: 17.50, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/b28a691410-e6139d9c30a09570dbc7.png', description: 'Tabacco sigaro con note di distillato.', badge: null },
  { id: 603, type: '60ml', brand: 'Azhad\'s Elixirs', name: 'Persian Apricot', flavor: 'Fruttato', price: 21.90, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/27bad43705-dbec324dc15e76931ad5.png', description: 'Tabacco persiano e albicocca matura.', badge: { text: '-12%', color: 'bg-green-500' } },
  { id: 604, type: '60ml', brand: 'Galactika', name: 'Shinobi Dark', flavor: 'Tabaccoso', price: 18.90, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/5fe0b96f27-c303a7750b03b7b3eb7b.png', description: 'Latakia smorzato da papaya e fico.', badge: { text: 'NUOVO', color: 'bg-cyan-500' } },
  { id: 605, type: '60ml', brand: 'Dreamods', name: 'Bueno', flavor: 'Cremoso', price: 15.90, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/c230d77213-1fdf31543d93beb1452c.png', description: 'Crema di nocciole, wafer e cioccolato.', badge: null },
  { id: 606, type: '60ml', brand: 'Super Flavor', name: 'Round Black', flavor: 'Tabaccoso', price: 16.90, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/6e286d020c-1144967ae882452a724d.png', description: 'Kentucky, vaniglia e sciroppo d\'acero.', badge: null }
];

const LiquidDetailPage = () => {
  const { id } = useParams();
  const { dispatch } = useContext(ShopContext);
  
  const product = allLiquidsData.find(p => p.id === parseInt(id));
  
  const [qty, setQty] = useState(1);
  // Se il prodotto ha nicotina (10ml), seleziona la prima opzione, altrimenti null
  const [selectedNic, setSelectedNic] = useState(product?.nicotine ? product.nicotine[0] : null);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-950 pt-32 text-center flex flex-col items-center justify-center">
        <h2 className="text-2xl text-white font-bold mb-4">Prodotto non trovato</h2>
        <Link to="/liquidi" className="text-pink-400 underline">Torna ai Liquidi</Link>
      </div>
    );
  }

  // Definisci il colore tema in base al tipo
  const themeColor = product.type === '10ml' ? 'pink' : product.type === '30ml' ? 'yellow' : 'rose';
  const gradient = product.type === '10ml' ? 'from-pink-600 to-purple-600' : product.type === '30ml' ? 'from-yellow-600 to-orange-600' : 'from-rose-600 to-purple-600';

  const handleIncrement = () => setQty(prev => prev + 1);
  const handleDecrement = () => setQty(prev => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    dispatch({ 
        type: 'ADD_TO_CART', 
        payload: { 
            ...product, 
            qty, 
            nicotineSelected: selectedNic ? `${selectedNic}mg` : null // Passa nicotina solo se esiste
        } 
    });
    setQty(1);
  };

  return (
    <main className="min-h-screen bg-gray-950 pt-28 pb-20 font-inter">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Breadcrumbs */}
        <div className="text-sm text-gray-500 mb-8 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link> / 
            <Link to="/catalogo" className="hover:text-white">Catalogo</Link> / 
            <Link to="/liquidi" className="hover:text-white">Liquidi</Link> / 
            <Link to={`/liquidi/${product.type}`} className={`text-${themeColor}-400 hover:text-white`}>{product.type}</Link> / 
            <span className="text-white font-bold truncate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Left: Image */}
            <div className={`bg-gray-900 border border-white/10 rounded-3xl p-8 flex items-center justify-center relative overflow-hidden h-[400px] lg:h-[500px] group shadow-2xl hover:border-${themeColor}-500/30 transition-colors`}>
                <div className={`absolute inset-0 bg-gradient-to-br from-${themeColor}-500/5 to-purple-500/5 opacity-50`}></div>
                <img src={product.image} alt={product.name} className="w-full h-full object-contain relative z-10 drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-500" />
                {product.badge && (
                    <span className={`absolute top-6 left-6 ${product.badge.color} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-20`}>
                        {product.badge.text}
                    </span>
                )}
            </div>

            {/* Right: Details */}
            <div className="flex flex-col h-full">
                <div className="mb-6">
                    <h3 className={`text-${themeColor}-400 font-bold uppercase tracking-widest text-sm mb-2`}>{product.brand}</h3>
                    <h1 className="text-4xl md:text-5xl font-orbitron font-black text-white mb-4 leading-tight">{product.name}</h1>
                    <div className="text-3xl font-bold text-white">€{product.price.toFixed(2)}</div>
                </div>

                <div className="bg-gray-900/50 p-4 rounded-xl border border-white/10 mb-8">
                    <p className="text-gray-300 leading-relaxed text-lg">{product.description}</p>
                    <div className="mt-4 flex gap-4 text-sm text-gray-500 font-bold uppercase tracking-wider">
                        <span><i className="fas fa-flask mr-2"></i>{product.type}</span>
                        <span><i className="fas fa-lemon mr-2"></i>{product.flavor}</span>
                    </div>
                </div>

                {/* Nicotine Selector (Solo se disponibile) */}
                {product.nicotine && (
                    <div className="mb-8">
                        <span className="block text-white font-bold mb-3 text-sm uppercase tracking-wider">Seleziona Nicotina: <span className={`text-${themeColor}-400 ml-2`}>{selectedNic}mg</span></span>
                        <div className="flex flex-wrap gap-3">
                            {product.nicotine.map(nic => (
                                <button 
                                    key={nic}
                                    onClick={() => setSelectedNic(nic)}
                                    className={`px-4 py-2 rounded-lg border text-sm font-bold transition-all duration-200 ${
                                        selectedNic === nic 
                                        ? `bg-${themeColor}-600 border-${themeColor}-600 text-white shadow-lg` 
                                        : 'bg-gray-800 border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
                                    }`}
                                >
                                    {nic}mg
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Add to Cart Section */}
                <div className="mt-auto flex flex-col sm:flex-row gap-4">
                    {/* Qty Selector */}
                    <div className="flex items-center bg-gray-900 border border-white/10 rounded-xl h-14 w-full sm:w-40 overflow-hidden shadow-lg">
                        <button onClick={handleDecrement} className="w-12 h-full text-gray-400 hover:bg-gray-800 hover:text-white transition-colors text-xl font-bold">-</button>
                        <span className="flex-1 text-center font-bold text-white text-lg select-none">{qty}</span>
                        <button onClick={handleIncrement} className="w-12 h-full text-gray-400 hover:bg-gray-800 hover:text-white transition-colors text-xl font-bold">+</button>
                    </div>

                    {/* Button */}
                    <button 
                        onClick={handleAddToCart}
                        className={`flex-1 h-14 bg-gradient-to-r ${gradient} rounded-xl font-orbitron font-bold text-white text-lg shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-3 active:scale-95`}
                    >
                        <i className="fas fa-shopping-cart"></i> AGGIUNGI AL CARRELLO
                    </button>
                </div>

            </div>
        </div>
      </div>
    </main>
  );
};

export default LiquidDetailPage;