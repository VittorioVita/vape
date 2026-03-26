import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

// 1. Hook Logica Condivisa
import { useProductFilters } from '../hooks/useProductFilters';

// 2. Dati
import { boxModContent } from '../data/pages/boxModContent';
import { boxModsData } from '../data/mockData';

// 3. Componenti Condivisi
import ProductCard from '../components/products/ProductCard';
import FilterSidebar from '../components/products/FilterSidebar';

const BoxModPage = () => {
  // Stato Locale per il filtro specifico di questa pagina (Batteria)
  const [filterBattery, setFilterBattery] = useState('all');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Configurazioni statiche
  const { header, filters } = boxModContent;

  // STEP A: Pre-filtraggio specifico per Box Mod (Batteria)
  const preFilteredData = useMemo(() => {
    return boxModsData.filter(product => {
      if (filterBattery === 'all') return true;
      return product.batteryType === filterBattery;
    });
  }, [filterBattery]);

  // STEP B: Hook Generico (Brand, Sort, Search sono gestiti qui)
  const { 
    filteredProducts, 
    filters: hookFilters, 
    toggleBrand, 
    setFilters 
  } = useProductFilters(preFilteredData);

  // Calcolo brand disponibili
  const availableBrands = useMemo(() => {
    return [...new Set(boxModsData.map(p => p.brand))].sort();
  }, []);

  // Reset
  const resetAllFilters = () => {
    setFilterBattery('all');
    setFilters(prev => ({ ...prev, brands: [] }));
  };

  return (
    <main className="min-h-screen bg-gray-950 pt-24 pb-20">
      
      {/* Background Decorativo (Viola per le Box Mod) */}
      <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-20 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-900/10 rounded-full blur-[80px]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-8 border-b border-white/10 pb-8 animate-fade-in-up">
           <div>
              <div className="flex items-center gap-3 mb-3">
                 <Link to="/catalogo" className="text-gray-500 hover:text-purple-400 transition-colors text-sm uppercase tracking-wider font-bold flex items-center gap-2">
                    <i className="fas fa-arrow-left"></i> {header.breadcrumbs}
                 </Link>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-orbitron font-black text-white break-words">
                {header.title}<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">{header.titleHighlight}</span>
              </h1>
              <p className="text-gray-400 mt-2 text-sm md:text-lg max-w-xl">
                {header.description}
              </p>
           </div>
           
           <div className="hidden md:flex w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-600/10 items-center justify-center border border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
              <i className={`fas fa-${header.icon} text-3xl text-purple-400`}></i>
           </div>
        </div>

        {/* --- TOP FILTERS AREA (Solo Batteria qui) --- */}
        <div className="bg-gray-900/50 backdrop-blur-md border border-white/10 p-4 md:p-6 rounded-2xl mb-8">
            <div className="flex items-center">
                <div className="w-full md:w-auto">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">{filters.battery.title}</h3>
                    <div className="flex flex-wrap gap-2 bg-black/40 p-1 rounded-xl border border-white/5">
                        {filters.battery.options.map(opt => (
                            <button 
                                key={opt.value}
                                onClick={() => setFilterBattery(opt.value)}
                                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 flex-1 md:flex-none ${filterBattery === opt.value ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* --- MAIN LAYOUT --- */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Mobile Filter Button */}
            <div className="lg:hidden sticky top-24 z-30 w-full pb-4 mt-4">
                <div className="bg-gray-950/80 backdrop-blur-xl border border-white/10 p-2 rounded-xl shadow-lg flex items-center justify-between">
                    <span className="text-xs text-gray-400 ml-2 font-bold uppercase tracking-wider">Filtra per marca</span>
                    <button 
                        onClick={() => setShowMobileFilters(true)}
                        className="bg-gray-800 border border-white/20 px-6 py-2 rounded-lg text-white text-sm font-bold flex items-center gap-2 hover:bg-gray-700 transition-colors"
                    >
                        <i className="fas fa-filter text-purple-400"></i> FILTRA
                    </button>
                </div>
            </div>

            {/* Sidebar Component (Riutilizzata!) */}
            <FilterSidebar 
                availableBrands={availableBrands}
                selectedBrands={hookFilters.brands}
                toggleBrand={toggleBrand}
                isOpenMobile={showMobileFilters}
                closeMobile={() => setShowMobileFilters(false)}
            />

            {/* Results Grid */}
            <div className="flex-1 w-full">
                 <div className="flex flex-col sm:flex-row justify-between items-center mb-6 text-sm text-gray-400 bg-gray-900/50 p-4 rounded-xl border border-white/5 gap-4">
                    <span><strong>{filteredProducts.length}</strong> Risultati</span>
                    {(filterBattery !== 'all' || hookFilters.brands.length > 0) && (
                        <button onClick={resetAllFilters} className="flex items-center gap-2 text-purple-400 hover:text-white transition-colors">
                            <i className="fas fa-trash-alt"></i> Cancella tutto
                        </button>
                    )}
                 </div>

                 {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                 ) : (
                    <div className="text-center py-20 bg-gray-900/30 rounded-2xl border border-dashed border-white/10">
                        <i className="fas fa-search text-4xl text-gray-600 mb-4"></i>
                        <p className="text-gray-400">Nessun prodotto trovato.</p>
                    </div>
                 )}
            </div>
        </div>

      </div>
    </main>
  );
};

export default BoxModPage;