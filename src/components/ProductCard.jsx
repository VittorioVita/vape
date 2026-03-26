import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
// IMPORTANTE: Verifica sempre che questo percorso punti al tuo ShopContext
import { ShopContext } from '../context/ShopContext'; 

const ProductCard = ({ product }) => {
  const { dispatch } = useContext(ShopContext);
  const [qty, setQty] = useState(1);


  if (!product) return null;

  const handleIncrement = () => setQty(prev => prev + 1);
  const handleDecrement = () => setQty(prev => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    let defaultVariant = null;
    
  
    if (product.colors?.length > 0) defaultVariant = { color: product.colors[0].name };
    else if (product.nicotine?.length > 0) defaultVariant = { nicotineSelected: `${product.nicotine[0]}mg` };
    else if (product.options?.length > 0) defaultVariant = { variant: product.options[0].label };

    dispatch({ 
        type: 'ADD_TO_CART', 
        payload: { 
            ...product, 
            qty: qty,
            ...defaultVariant
        } 
    });
    setQty(1);
  };

  return (
    <div className="group bg-gray-900 border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-300 flex flex-col">
      <Link to={`/prodotto/${product.id}`} className="relative h-64 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center p-6 overflow-hidden cursor-pointer">
        
        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-3 left-3 z-20 ${product.badge.color} text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg`}>
            {product.badge.text}
          </span>
        )}
        
        {/* Tech Tags */}
        <div className="absolute top-3 right-3 z-20 flex flex-col gap-1 items-end">
             {/* Tech Badge */}
             {product.tech && (
                 <span className="text-[10px] font-bold px-2 py-1 rounded bg-black/60 backdrop-blur-md border border-cyan-500/30 text-cyan-400">
                    {product.tech === 'rba' ? 'RBA' : product.tech === 'stock' ? 'STOCK' : product.tech}
                 </span>
             )}
             
             {/* Type Badge - FIX DEFINITIVO CON OPTIONAL CHAINING */}
             {product.type && (
                 <span className="text-[10px] font-bold px-2 py-1 rounded bg-black/60 backdrop-blur-md border border-white/20 text-gray-300">
                    {product.type?.toUpperCase()} 
                 </span>
             )}
        </div>

        {/* Image */}
        <img 
            className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500 relative z-10" 
            src={product.image || 'https://via.placeholder.com/300?text=No+Image'} 
            alt={product.name || 'Prodotto'} 
        />
        
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
             <span className="px-4 py-2 bg-black/60 backdrop-blur border border-white/20 rounded-full text-xs font-bold text-white uppercase tracking-wider">Vedi Dettagli</span>
        </div>
        <div className="absolute inset-0 bg-cyan-500/5 rounded-full blur-3xl transform scale-0 group-hover:scale-100 transition-transform duration-700"></div>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow bg-gray-900">
        <div className="flex justify-between items-start mb-2">
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{product.brand || 'Generico'}</p>
            <div className="flex items-center text-yellow-400 text-xs gap-1">
                <i className="fas fa-star"></i>
                <span>{product.rating || '4.5'}</span>
            </div>
        </div>
        <Link to={`/prodotto/${product.id}`}>
             <h3 className="text-lg font-bold mb-4 text-white group-hover:text-cyan-400 transition-colors cursor-pointer line-clamp-2">
                {product.name}
             </h3>
        </Link>
        <div className="mt-auto">
             <div className="flex items-end gap-2 mb-4">
                {/* Protezione anche sul prezzo */}
                <p className="text-2xl font-orbitron font-bold text-white">€{product.price?.toFixed(2) || '0.00'}</p>
                {product.originalPrice && (
                  <p className="text-sm text-gray-500 line-through mb-1">€{product.originalPrice.toFixed(2)}</p>
                )}
             </div>
             
             {/* Add to Cart Actions */}
             <div className="flex items-center gap-2">
                <div className="flex items-center bg-gray-800 border border-white/10 rounded-lg overflow-hidden h-10">
                    <button onClick={handleDecrement} className="px-3 hover:bg-gray-700 transition-colors text-gray-400 hover:text-white h-full"><i className="fas fa-minus text-xs"></i></button>
                    <span className="w-8 text-center text-sm font-bold text-white">{qty}</span>
                    <button onClick={handleIncrement} className="px-3 hover:bg-gray-700 transition-colors text-gray-400 hover:text-white h-full"><i className="fas fa-plus text-xs"></i></button>
                </div>
                <button 
                    onClick={handleAddToCart}
                    className="flex-1 h-10 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg font-bold text-sm text-white hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                    <i className="fas fa-shopping-cart"></i> Aggiungi
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;