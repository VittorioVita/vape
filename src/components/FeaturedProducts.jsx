import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const FeaturedProducts = ({ title, titleHighlight, linkText, linkUrl, limit }) => {
  const { products } = useContext(ShopContext);

  return (
    <section className="pt-40 pb-12 container mx-auto px-6">
      
      {/* Header Sezione */}
      <div className="flex justify-between items-end mb-12">
         <div>
           <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-2">
             {title} <span className="text-cyber-blue">{titleHighlight}</span>
           </h2>
           <div className="h-1 w-20 bg-gradient-to-r from-cyber-blue to-purple-600 rounded-full"></div>
         </div>
         <Link to={linkUrl} className="text-gray-400 hover:text-white transition-colors">
           {linkText} <i className="fas fa-arrow-right ml-1"></i>
         </Link>
      </div>

      {/* Griglia Prodotti */}
      {products && products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.slice(0, limit).map((product) => (
             <Link 
               to={`/prodotto/${product.id}`} 
               key={product.id}
               className="group bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-cyber-blue transition-all hover:shadow-lg hover:shadow-cyber-blue/20"
             >
               {/* Immagine */}
               <div className="relative h-64 bg-gray-900 p-4 flex items-center justify-center">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                  />
                  {product.badge && (
                    <span className={`absolute top-3 left-3 px-2 py-1 text-xs font-bold rounded ${product.badge.color || 'bg-cyber-blue'} text-white`}>
                      {product.badge.text || 'New'}
                    </span>
                  )}
               </div>

               {/* Info */}
               <div className="p-5">
                  <p className="text-xs text-gray-500 uppercase font-bold mb-1">{product.brand}</p>
                  <h3 className="text-white font-bold text-lg mb-2 truncate group-hover:text-cyber-blue transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-4">
                      <span className="text-xl font-bold text-white">€{product.price.toFixed(2)}</span>
                      <span className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-cyber-blue group-hover:bg-cyber-blue group-hover:text-white transition-all">
                        <i className="fas fa-plus"></i>
                      </span>
                  </div>
               </div>
             </Link>
          ))}
        </div>
      ) : (
        // Fallback Loading
        <div className="text-center py-20 bg-gray-800/50 rounded-xl border border-dashed border-gray-700">
           <i className="fas fa-spinner fa-spin text-3xl text-cyber-blue mb-4"></i>
           <p className="text-gray-400">Caricamento prodotti in corso...</p>
        </div>
      )}
    </section>
  );
};

export default FeaturedProducts;