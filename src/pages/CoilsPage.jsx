import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/products/ProductCard';
import { coilsData } from '../data/mockData';

const CoilsPage = () => {
  const [filterBrand, setFilterBrand] = useState('all');
  
  const brands = ['all', ...new Set(coilsData.map(p => p.brand))];

  const filteredData = useMemo(() => {
    if (filterBrand === 'all') return coilsData;
    return coilsData.filter(p => p.brand === filterBrand);
  }, [filterBrand]);

  return (
    <main className="min-h-screen bg-gray-950 pt-24 pb-20">
      <div className="container mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-8 border-b border-white/10 pb-8">
            <div>
               <div className="flex items-center gap-2 mb-2 text-sm text-gray-500">
                  <Link to="/catalogo" className="hover:text-white">Catalogo</Link> / 
                  <span className="text-green-400 font-bold">Resistenze</span>
               </div>
               
               {/* --- MODIFICA COLORI TITOLO --- */}
               <h1 className="text-4xl md:text-6xl font-orbitron font-black text-white">
                 <span className="text-green-400">COILS</span>
                 <span> & </span>
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-pink-500">
                    PODS
                 </span>
               </h1>
            </div>

            {/* Filtro Rapido Brand */}
            <div className="flex gap-2">
                {brands.map(brand => (
                    <button 
                        key={brand}
                        onClick={() => setFilterBrand(brand)}
                        className={`px-4 py-2 rounded-lg text-sm font-bold uppercase transition-all ${
                            filterBrand === brand 
                            ? 'bg-green-600 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]' 
                            : 'bg-gray-800 text-gray-400 hover:text-white'
                        }`}
                    >
                        {brand}
                    </button>
                ))}
            </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredData.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
        
        {filteredData.length === 0 && (
            <div className="text-center py-20 text-gray-500">Nessuna resistenza trovata per questo marchio.</div>
        )}

      </div>
    </main>
  );
};

export default CoilsPage;