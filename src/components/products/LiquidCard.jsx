import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';

const LiquidCard = ({ product, themeColor = 'cyan' }) => {
  const { dispatch } = useContext(ShopContext);
  const [qty, setQty] = useState(1);
  const [selectedNic, setSelectedNic] = useState(product.nicotine ? product.nicotine[0] : null);

  // Mappa colori dinamica
  const colors = {
    pink: { borderHover: 'hover:border-pink-500/50', textHover: 'group-hover:text-pink-400', btn: 'from-pink-600 to-purple-600', nicActive: 'bg-pink-600 border-pink-600' },
    yellow: { borderHover: 'hover:border-yellow-500/50', textHover: 'group-hover:text-yellow-400', btn: 'from-yellow-600 to-orange-600', nicActive: 'bg-yellow-600 border-yellow-600' },
    rose: { borderHover: 'hover:border-rose-500/50', textHover: 'group-hover:text-rose-400', btn: 'from-rose-600 to-purple-600', nicActive: 'bg-rose-600 border-rose-600' },
    cyan: { borderHover: 'hover:border-cyan-500/50', textHover: 'group-hover:text-cyan-400', btn: 'from-cyan-600 to-blue-600', nicActive: 'bg-cyan-600 border-cyan-600' }
  }[themeColor] || colors.cyan;

  const handleAddToCart = () => {
    dispatch({ 
      type: 'ADD_TO_CART', 
      payload: { 
          ...product, 
          qty, 
          nicotineSelected: selectedNic ? `${selectedNic}mg` : null 
      } 
    });
    setQty(1);
  };

  // Determina background (se il prodotto ha un gradiente specifico (60ml) o standard)
  const bgClass = product.bgGradient 
    ? `bg-gradient-to-br ${product.bgGradient}` 
    : 'bg-gray-800';

  return (
    <div className={`group bg-gray-900 border border-white/10 rounded-2xl overflow-hidden ${colors.borderHover} transition-all duration-300 flex flex-col`}>
      
      <Link to={`/prodotto/liquido/${product.id}`} className={`relative h-64 ${bgClass} flex items-center justify-center p-6 overflow-hidden`}>
        {product.badge && (
          <span className={`absolute top-3 left-3 ${product.badge.color} text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg`}>
            {product.badge.text}
          </span>
        )}
        <div className="absolute top-3 right-3 text-right">
             <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">{product.brand}</span>
             <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-white/80 border border-white/20">
                {product.flavor}
             </span>
        </div>
        <img src={product.image} alt={product.name} className="h-full object-contain group-hover:scale-110 transition-transform duration-500" />
      </Link>

      <div className="p-5 flex flex-col flex-grow">
        <Link to={`/prodotto/liquido/${product.id}`}>
             <h3 className={`text-lg font-bold mb-2 text-white ${colors.textHover} transition-colors line-clamp-1`}>{product.name}</h3>
        </Link>
        <p className="text-xs text-gray-400 mb-4 line-clamp-2">{product.description}</p>
        
        {/* Renderizza Selettore Nicotina SOLO se esiste l'array */}
        {product.nicotine && (
            <div className="mb-4">
                <p className="text-[10px] text-gray-500 font-bold uppercase mb-2">Nicotina:</p>
                <div className="flex flex-wrap gap-2">
                    {product.nicotine.map(nic => (
                        <button 
                            key={nic} 
                            onClick={() => setSelectedNic(nic)}
                            className={`text-[10px] px-2 py-1 rounded border transition-all duration-200 ${
                                selectedNic === nic ? `${colors.nicActive} text-white` : 'bg-gray-800 border-gray-700 text-gray-400'
                            }`}
                        >
                            {nic}mg
                        </button>
                    ))}
                </div>
            </div>
        )}

        <div className="mt-auto">
             <div className="flex items-center justify-between mb-4">
                <span className="text-xl font-orbitron font-bold text-white">€{product.price.toFixed(2)}</span>
             </div>
             
             <div className="flex items-center gap-2">
                <div className="flex items-center bg-gray-800 border border-white/10 rounded-lg overflow-hidden h-10">
                    <button onClick={() => setQty(q => q > 1 ? q - 1 : 1)} className="px-3 hover:bg-gray-700 text-gray-400 hover:text-white h-full"><i className="fas fa-minus text-xs"></i></button>
                    <span className="w-8 text-center text-sm font-bold text-white">{qty}</span>
                    <button onClick={() => setQty(q => q + 1)} className="px-3 hover:bg-gray-700 text-gray-400 hover:text-white h-full"><i className="fas fa-plus text-xs"></i></button>
                </div>
                <button 
                    onClick={handleAddToCart}
                    className={`flex-1 h-10 bg-gradient-to-r ${colors.btn} rounded-lg font-bold text-sm text-white hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95`}
                >
                    AGGIUNGI
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LiquidCard;