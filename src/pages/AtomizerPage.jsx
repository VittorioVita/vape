import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

// 1. Hook Logica
import { useProductFilters } from '../hooks/useProductFilters'; // Assicurati di aver creato questo file come detto prima

// 2. Dati
import { atomizerContent } from '../data/pages/atomizerContent';
import { atomizersData } from '../data/mockData';

// 3. Componenti
import ProductCard from '../components/products/ProductCard';
import FilterSidebar from '../components/products/FilterSidebar';

const AtomizersPage = () => {
  // Stati Locali per filtri specifici di questa pagina (non gestiti dall'hook generico)
  const [filterTech, setFilterTech] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Configurazioni dai dati statici
  const { header, filters } = atomizerContent;

  // STEP A: Pre-filtraggio specifico per Tech e Type (Business Logic di questa pagina)
  const preFilteredData = useMemo(() => {
    return atomizersData.filter(product => {
      const matchTech = filterTech === 'all' || product.tech === filterTech;
      const matchType = filterType === 'all' || product.type === filterType;
      return matchTech && matchType;
    });
  }, [filterTech, filterType]);

  // STEP B: Uso dell'hook generico per Brand, Search, Sort e Paginazione
  // Passiamo i dati già filtrati per tech/type
  const { 
    filteredProducts, 
    filters: hookFilters, 
    toggleBrand, 
    setFilters // Per reset
  } = useProductFilters(preFilteredData);

  // Calcolo brand disponibili (basato su tutti i dati, o sui filtrati, a scelta)
  const availableBrands = useMemo(() => {
    return [...new Set(atomizersData.map(p => p.brand))].sort();
  }, []);

  // Helper per resettare tutto
  const resetAllFilters = () => {
    setFilterTech('all');
    setFilterType('all');
    setFilters(prev => ({ ...prev, brands: [] })); // Reset brands nell'hook
  };

  return (
    <main className="min-h-screen bg-gray-950 pt-24 pb-20">
      
      {/* Background Decorativo */}
      <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-cyan-900/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-8 border-b border-white/10 pb-8 animate-fade-in-up">
           <div>
              <div className="flex items-center gap-3 mb-3">
                 <Link to="/catalogo" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm uppercase tracking-wider font-bold flex items-center gap-2">
                    <i className="fas fa-arrow-left"></i> {header.breadcrumbs}
                 </Link>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-orbitron font-black text-white break-words">
                {header.title}<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">{header.titleHighlight}</span>
              </h1>
              <p className="text-gray-400 mt-2 text-sm md:text-lg max-w-xl">
                {header.description}
              </p>
           </div>
           
           <div className="hidden md:flex w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 items-center justify-center border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
              <i className={`fas fa-${header.icon} text-3xl text-cyan-400`}></i>
           </div>
        </div>

        {/* --- TOP FILTERS AREA --- */}
        <div className="bg-gray-900/50 backdrop-blur-md border border-white/10 p-4 md:p-6 rounded-2xl mb-8">
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-center">
                
                {/* Filter Group: Tech */}
                <div className="w-full md:w-auto">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">{filters.tech.title}</h3>
                    <div className="flex flex-wrap gap-2 bg-black/40 p-1 rounded-xl border border-white/5">
                        {filters.tech.options.map(opt => (
                            <button 
                                key={opt.value}
                                onClick={() => setFilterTech(opt.value)}
                                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 flex-1 md:flex-none ${filterTech === opt.value ? 'bg-cyan-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="hidden md:block w-px h-10 bg-white/10"></div>

                {/* Filter Group: Type */}
                <div className="w-full md:w-auto">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">{filters.type.title}</h3>
                    <div className="flex flex-wrap gap-3">
                        {filters.type.options.map(opt => (
                            <button 
                                key={opt.value}
                                onClick={() => setFilterType(opt.value)}
                                className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all duration-300 flex items-center gap-2 ${filterType === opt.value ? 'bg-cyan-900/40 border-cyan-500 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]' : 'bg-transparent border-white/10 text-gray-400 hover:border-white/30 hover:text-white'}`}
                            >
                                {opt.icon && <i className={`fas fa-${opt.icon}`}></i>}
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* --- MAIN LAYOUT --- */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Mobile Sticky Bar */}
            <div className="lg:hidden sticky top-24 z-30 w-full pb-4 mt-4">
                <div className="bg-gray-950/80 backdrop-blur-xl border border-white/10 p-2 rounded-xl shadow-lg flex items-center justify-between">
                    <span className="text-xs text-gray-400 ml-2 font-bold uppercase tracking-wider">Filtra per marca</span>
                    <button 
                        onClick={() => setShowMobileFilters(true)}
                        className="bg-gray-800 border border-white/20 px-6 py-2 rounded-lg text-white text-sm font-bold flex items-center gap-2 hover:bg-gray-700 transition-colors"
                    >
                        <i className="fas fa-filter text-cyan-400"></i> FILTRA
                    </button>
                </div>
            </div>

            {/* Sidebar Component */}
            <FilterSidebar 
                availableBrands={availableBrands}
                selectedBrands={hookFilters.brands} // Dall'hook
                toggleBrand={toggleBrand}           // Dall'hook
                isOpenMobile={showMobileFilters}
                closeMobile={() => setShowMobileFilters(false)}
            />

            {/* Results Grid */}
            <div className="flex-1 w-full">
                 <div className="flex flex-col sm:flex-row justify-between items-center mb-6 text-sm text-gray-400 bg-gray-900/50 p-4 rounded-xl border border-white/5 gap-4">
                    <span><strong>{filteredProducts.length}</strong> Risultati</span>
                    {(filterTech !== 'all' || filterType !== 'all' || hookFilters.brands.length > 0) && (
                        <button onClick={resetAllFilters} className="flex items-center gap-2 text-cyan-400 hover:text-white transition-colors">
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
                        <p className="text-gray-400">Nessun prodotto trovato. Prova a cambiare i filtri.</p>
                    </div>
                 )}
            </div>
        </div>

      </div>
    </main>
  );
};

export default AtomizersPage;