import React, { useState, useContext, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { getProductById } from '../data/mockData';

const MasterProductPage = () => {
  const { id } = useParams();
  const { dispatch } = useContext(ShopContext);
  
  // --- 1. DATI & STATI ---
  const product = getProductById(id);

  const [activeImage, setActiveImage] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('desc'); // 'desc', 'specs', 'reviews'
  const [isAdded, setIsAdded] = useState(false);

  // Varianti (Gestisce sia Colori che Nicotina che Ohm)
  const [selectedVariant, setSelectedVariant] = useState(null);

  // --- 2. INIT ---
  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      // Init Immagine (Prima dell'array o immagine singola)
      setActiveImage(product.images ? product.images[0] : product.image);

      // Init Variante Default
      if (product.colors) setSelectedVariant(product.colors[0]);          
      else if (product.nicotine) setSelectedVariant(product.nicotine[0]); 
      else if (product.options) setSelectedVariant(product.options[0]);   
    }
  }, [product, id]);

  if (!product) return <div className="pt-32 text-center text-white">Prodotto non trovato</div>;

  // --- 3. LOGICA CARRELLO ---
  const handleAddToCart = () => {
    let variantInfo = {};
    // Mappa la variante selezionata nel formato corretto per il carrello
    if (product.colors) variantInfo = { color: selectedVariant.name };
    else if (product.nicotine) variantInfo = { nicotineSelected: `${selectedVariant}mg` };
    else if (product.options) variantInfo = { variant: selectedVariant.label };

    dispatch({
      type: 'ADD_TO_CART',
      payload: { ...product, image: activeImage, qty, ...variantInfo }
    });

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
    setQty(1);
  };

  // Tema colore dinamico
  const theme = product.format === '10ml' ? 'pink' 
              : product.format === '30ml' ? 'yellow' 
              : product.colors ? 'purple' // Box Mod di solito viola
              : 'cyan';

  return (
    <main className="pt-24 pb-20 bg-gray-950 min-h-screen font-inter text-white">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* BREADCRUMBS */}
        <div className="text-sm text-gray-500 mb-8 flex items-center gap-2">
           <Link to="/" className="hover:text-white">Home</Link> / 
           <Link to="/catalogo" className="hover:text-white">Catalogo</Link> / 
           <span className={`text-${theme}-400 font-bold truncate`}>{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
            
            {/* --- LEFT: GALLERY --- */}
            <div className="space-y-4">
                {/* Main Image */}
                <div className="bg-gray-900 border border-white/10 rounded-3xl p-8 flex items-center justify-center relative overflow-hidden h-[400px] lg:h-[500px] group shadow-2xl">
                    <div className={`absolute inset-0 bg-gradient-to-br from-${theme}-500/10 to-transparent opacity-50`}></div>
                    <img src={activeImage} alt={product.name} className="w-full h-full object-contain relative z-10 drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-500" />
                    {product.badge && (
                        <span className={`absolute top-6 left-6 ${product.badge.color} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-20`}>{product.badge.text}</span>
                    )}
                </div>

                {/* Thumbnails (Solo se esistono multiple immagini) */}
                {product.images && product.images.length > 1 && (
                    <div className="grid grid-cols-4 gap-4">
                        {product.images.map((img, idx) => (
                            <div 
                                key={idx}
                                onClick={() => setActiveImage(img)}
                                className={`h-24 bg-gray-900 rounded-xl border cursor-pointer flex items-center justify-center overflow-hidden transition-all ${activeImage === img ? `border-${theme}-500 ring-1 ring-${theme}-500` : 'border-white/10 hover:border-white/30'}`}
                            >
                                <img src={img} alt="thumb" className="h-full w-full object-cover" />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* --- RIGHT: INFO & CONFIGURATOR --- */}
            <div className="flex flex-col h-full">
                
                <div className="mb-6">
                    <h3 className={`text-${theme}-400 font-bold uppercase tracking-widest text-sm mb-2`}>{product.brand}</h3>
                    <h1 className="text-4xl md:text-5xl font-orbitron font-black text-white mb-4 leading-tight">{product.name}</h1>
                    <div className="flex items-center gap-4 text-sm mb-4">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_,i) => <i key={i} className={`fas fa-star ${i < Math.floor(product.rating || 5) ? '' : 'text-gray-700'}`}></i>)}
                        </div>
                        <span className="text-gray-500">({product.reviewsCount || 0} recensioni)</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-6">€{product.price.toFixed(2)}</div>
                </div>

                {/* SELETTORI DINAMICI */}
                <div className="bg-gray-900/50 p-6 rounded-2xl border border-white/10 mb-8 space-y-6">
                    
                    {/* A) COLORI (Per Box Mod / Hardware) */}
                    {product.colors && (
                        <div>
                            <span className="block text-gray-400 font-bold mb-3 text-xs uppercase tracking-wider">Colore: <span className="text-white ml-1">{selectedVariant?.name}</span></span>
                            <div className="flex gap-3">
                                {product.colors.map((col) => (
                                    <button 
                                        key={col.name}
                                        onClick={() => setSelectedVariant(col)}
                                        className={`w-10 h-10 rounded-full border-2 transition-all shadow-lg ${col.class} ${selectedVariant?.name === col.name ? 'ring-2 ring-white scale-110 border-white' : 'border-transparent hover:scale-105'}`}
                                        title={col.name}
                                    ></button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* B) NICOTINA (Per Liquidi) */}
                    {product.nicotine && (
                        <div>
                            <span className="block text-gray-400 font-bold mb-3 text-xs uppercase tracking-wider">Nicotina: <span className="text-white ml-1">{selectedVariant}mg</span></span>
                            <div className="flex flex-wrap gap-2">
                                {product.nicotine.map(nic => (
                                    <button 
                                        key={nic} 
                                        onClick={() => setSelectedVariant(nic)}
                                        className={`px-4 py-2 rounded-lg text-sm font-bold border transition-all ${selectedVariant === nic ? `bg-${theme}-600 border-${theme}-600 text-white shadow-lg` : 'bg-gray-800 border-gray-700 text-gray-400 hover:text-white'}`}
                                    >
                                        {nic}mg
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* C) OPZIONI / OHM (Per Resistenze) */}
                    {product.options && (
                         <div>
                            <span className="block text-gray-400 font-bold mb-3 text-xs uppercase tracking-wider">Resistenza:</span>
                            <div className="relative">
                                <select 
                                    value={selectedVariant?.value}
                                    onChange={(e) => setSelectedVariant(product.options.find(o => o.value === e.target.value))}
                                    className="w-full bg-gray-800 border border-gray-600 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none appearance-none font-bold cursor-pointer"
                                >
                                    {product.options.map(opt => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                                <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"></i>
                            </div>
                        </div>
                    )}

                    {/* QUANTITÀ E BOTTONE */}
                    <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-4">
                        <div className="flex items-center bg-gray-800 border border-white/10 rounded-xl h-14 w-full sm:w-32 overflow-hidden">
                             <button onClick={() => setQty(q => q > 1 ? q - 1 : 1)} className="w-10 h-full text-gray-400 hover:text-white transition-colors text-xl font-bold">-</button>
                             <span className="flex-1 text-center font-bold text-white text-lg">{qty}</span>
                             <button onClick={() => setQty(q => q + 1)} className="w-10 h-full text-gray-400 hover:text-white transition-colors text-xl font-bold">+</button>
                        </div>
<button 
    onClick={handleAddToCart}
    className={`
        flex-1 h-14 px-6 rounded-xl                  
        flex items-center justify-center gap-3       
        font-orbitron font-bold text-white text-lg   
        shadow-lg hover:scale-[1.02] transition-all active:scale-95 
        ${isAdded ? 'bg-green-600' : `bg-gradient-to-r from-${theme}-600 to-purple-600`}
    `}
>
    {isAdded ? (
        <>
            <i className="fas fa-check"></i>
            <span>AGGIUNTO!</span>
        </>
    ) : (
        <>
            <i className="fas fa-shopping-cart"></i>
            <span>AGGIUNGI AL CARRELLO</span>
        </>
    )}
</button>         </div>
                </div>

                {/* INFO RAPIDE (Badge Features) */}
             
                {product.features && (
                    <div className="flex flex-wrap gap-2">
                        {product.features.slice(0, 3).map((f, i) => (
                            <span key={i} className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-gray-300">
                                <i className="fas fa-check text-green-500 mr-1"></i> {f.split('(')[0]} 
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>

        {/* --- BOTTOM SECTION: TABS (DESC, SPECS, REVIEWS) --- */}
        <div className="mt-16">
            
            {/* Tab Navigation */}
            <div className="flex border-b border-white/10 mb-8 overflow-x-auto">
                <button onClick={() => setActiveTab('desc')} className={`px-8 py-4 font-bold text-lg transition-colors border-b-2 ${activeTab === 'desc' ? `text-${theme}-400 border-${theme}-400` : 'text-gray-500 border-transparent hover:text-white'}`}>Descrizione</button>
                {product.specs && (
                    <button onClick={() => setActiveTab('specs')} className={`px-8 py-4 font-bold text-lg transition-colors border-b-2 ${activeTab === 'specs' ? `text-${theme}-400 border-${theme}-400` : 'text-gray-500 border-transparent hover:text-white'}`}>Specifiche</button>
                )}
                <button onClick={() => setActiveTab('reviews')} className={`px-8 py-4 font-bold text-lg transition-colors border-b-2 ${activeTab === 'reviews' ? `text-${theme}-400 border-${theme}-400` : 'text-gray-500 border-transparent hover:text-white'}`}>Recensioni</button>
            </div>

            {/* Tab Content */}
            <div className="bg-gray-900/50 rounded-2xl p-8 border border-white/5 min-h-[300px]">
                
                {/* 1. DESCRIZIONE & FEATURES */}
                {activeTab === 'desc' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-2xl font-orbitron font-bold text-white mb-6">Dettagli Prodotto</h3>
                            <p className="text-gray-300 leading-relaxed text-lg mb-6">
                                {product.description || "Nessuna descrizione disponibile per questo prodotto."}
                            </p>
                        </div>
                        {/* Renderizza Features List solo se esiste */}
                        {product.features && (
                            <div className="bg-black/20 p-6 rounded-xl border border-white/5">
                                <h4 className={`text-${theme}-400 font-bold uppercase mb-4`}>Caratteristiche Chiave</h4>
                                <ul className="space-y-3">
                                    {product.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-300">
                                            <i className={`fas fa-check-circle text-${theme}-500 mt-1`}></i>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}

                {/* 2. SPECIFICHE TECNICHE (TABELLA) */}
                {activeTab === 'specs' && product.specs && (
                    <div>
                        <h3 className="text-2xl font-orbitron font-bold text-white mb-6">Scheda Tecnica</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                            {Object.entries(product.specs).map(([key, value], i) => (
                                <div key={i} className="flex justify-between py-3 border-b border-white/5">
                                    <span className="text-gray-400 font-bold">{key}</span>
                                    <span className="text-white text-right">{value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* 3. RECENSIONI (Statico per ora) */}
                {activeTab === 'reviews' && (
                    <div className="text-center py-10">
                        <div className="text-4xl font-bold text-white mb-2">{product.rating || 5}.0</div>
                        <div className="flex justify-center text-yellow-400 mb-4 text-xl">
                            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                        </div>
                        <p className="text-gray-400">Basato su {product.reviewsCount || 10} recensioni verificate.</p>
                        <button className={`mt-6 px-6 py-3 border border-${theme}-500 text-${theme}-400 rounded-lg hover:bg-${theme}-500 hover:text-white transition-all`}>
                            Scrivi una recensione
                        </button>
                    </div>
                )}

            </div>
        </div>

      </div>
    </main>
  );
};

export default MasterProductPage;