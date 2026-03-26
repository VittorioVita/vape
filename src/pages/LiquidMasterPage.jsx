import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useProductFilters } from '../hooks/useProductFilters';
import { liquidsContent } from '../data/pages/liquidsContent';
import { liquidsData } from '../data/mockData';
import LiquidCard from '../components/products/LiquidCard';
import FilterSidebar from '../components/products/FilterSidebar';

const LiquidMasterPage = ({ pageType }) => {
  // 1. Configurazione Pagina
  const pageConfig = liquidsContent.pages[pageType];
  const { filters } = liquidsContent;

  // 2. Stati Locali per Filtri Specifici (Gusto & Nicotina)
  const [filterFlavor, setFilterFlavor] = useState('all');
  const [filterNicotine, setFilterNicotine] = useState('all'); // Solo per 10ml
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Reset quando cambia la pagina
  useEffect(() => {
    setFilterFlavor('all');
    setFilterNicotine('all');
  }, [pageType]);

  // 3. LOGICA DI FILTRAGGIO (Pre-Filter prima dell'hook generico)
  const preFilteredData = useMemo(() => {
    return liquidsData.filter(product => {
      // A. Filtro Formato (Base)
      const matchFormat = product.format === pageType;
      
      // B. Filtro Gusto
      const matchFlavor = filterFlavor === 'all' || product.flavor === filterFlavor;
      
      // C. Filtro Nicotina (Solo per 10ml)
      // Se nicotine è array, controlliamo se include il valore. Se è null, passa.
      let matchNicotine = true;
      if (pageType === '10ml' && filterNicotine !== 'all') {
         matchNicotine = product.nicotine && product.nicotine.includes(parseInt(filterNicotine));
      }

      return matchFormat && matchFlavor && matchNicotine;
    });
  }, [pageType, filterFlavor, filterNicotine]);

  // 4. Hook Generico (Gestisce Brand, Prezzo, Ricerca e Sort)
  const { 
    filteredProducts, 
    filters: hookFilters, 
    toggleBrand, 
    setFilters 
  } = useProductFilters(preFilteredData);

  // 5. Calcolo Opzioni Disponibili (Dinamiche)
  
  // Brand disponibili nella pagina corrente
  const availableBrands = useMemo(() => {
    return [...new Set(liquidsData.filter(p => p.format === pageType).map(p => p.brand))].sort();
  }, [pageType]);

  // Nicotine disponibili (Estrae tutti i valori unici dagli array nicotine dei prodotti)
  const availableNicotines = useMemo(() => {
    if (pageType !== '10ml') return [];
    const allNics = liquidsData
      .filter(p => p.format === '10ml' && p.nicotine) // Prendi solo 10ml con nicotina
      .flatMap(p => p.nicotine); // Appiattisci gli array [0,3,6] -> 0,3,6
    
    // Rimuovi duplicati e ordina numericamente
    return [...new Set(allNics)].sort((a, b) => a - b);
  }, [pageType]);


  // Helper Reset Totale
  const resetAll = () => {
    setFilterFlavor('all');
    setFilterNicotine('all');
    setFilters(prev => ({ ...prev, brands: [] }));
  };

  return (
    <main className="min-h-screen bg-gray-950 pt-24 pb-20">
      
      {/* Background Dinamico */}
      <div className="fixed inset-0 pointer-events-none">
          <div className={`absolute top-0 left-0 w-[500px] h-[500px] bg-${pageConfig.themeColor}-900/10 rounded-full blur-[100px]`}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-8 border-b border-white/10 pb-8 animate-fade-in-up">
            <div>
               <div className="flex items-center gap-2 mb-2 text-sm text-gray-500">
                  <Link to="/catalogo" className="hover:text-white">Catalogo</Link> / 
                  <Link to="/liquidi" className="hover:text-white">Liquidi</Link> /
                  <span className={`text-${pageConfig.themeColor}-400 font-bold`}>{pageType}</span>
               </div>
               <h1 className="text-4xl md:text-6xl font-orbitron font-black text-white">
                 {pageConfig.title.split(' ')[0]} <span className={`text-transparent bg-clip-text bg-gradient-to-r ${pageConfig.accentGradient}`}>{pageConfig.title.split(' ').slice(1).join(' ')}</span>
               </h1>
               <p className="text-gray-400 mt-2 text-lg">{pageConfig.description}</p>
            </div>
            <div className={`hidden md:flex w-16 h-16 rounded-xl bg-gray-900 border border-${pageConfig.themeColor}-500/30 items-center justify-center`}>
                <i className={`fas fa-${pageConfig.icon} text-2xl text-${pageConfig.themeColor}-400`}></i>
            </div>
        </div>

        {/* --- LAYOUT SIDEBAR + GRID --- */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Tasto Filtra Mobile */}
            <div className="lg:hidden sticky top-24 z-30 w-full pb-4">
                <button onClick={() => setShowMobileFilters(true)} className="w-full bg-gray-800 border border-white/20 py-3 rounded-lg text-white font-bold flex items-center justify-center gap-2 shadow-lg">
                    <i className={`fas fa-filter text-${pageConfig.themeColor}-400`}></i> FILTRA
                </button>
            </div>

            {/* SIDEBAR COMPLETA (CUSTOM + GENERIC) */}
            <div className={`
                fixed inset-0 bg-black/80 backdrop-blur-sm z-[90] transition-opacity duration-300 lg:hidden
                ${showMobileFilters ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
            `} onClick={() => setShowMobileFilters(false)}></div>

            <aside className={`
                fixed top-0 left-0 h-full w-[85%] max-w-sm bg-gray-900 border-r border-white/10 z-[100] overflow-y-auto transition-transform duration-300 ease-out shadow-2xl flex flex-col
                lg:static lg:w-1/4 lg:block lg:translate-x-0 lg:bg-transparent lg:shadow-none lg:border-none lg:p-0 lg:overflow-visible lg:z-0
                ${showMobileFilters ? 'translate-x-0' : '-translate-x-full'}
            `}>
                {/* Header Mobile Sidebar */}
                <div className="flex justify-between items-center px-6 py-5 bg-gray-800 border-b border-white/10 lg:hidden shrink-0">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2"><i className={`fas fa-filter text-${pageConfig.themeColor}-400`}></i> FILTRI</h3>
                    <button onClick={() => setShowMobileFilters(false)} className="text-white bg-white/10 p-2 rounded-full w-10 h-10 flex items-center justify-center hover:bg-red-500 transition-colors"><i className="fas fa-times"></i></button>
                </div>

                <div className="p-6 lg:p-0 flex-1">
                    <div className="bg-transparent lg:bg-gray-900/50 lg:rounded-2xl lg:p-6 lg:border border-white/10 lg:sticky lg:top-24">
                        
                        {/* Header Desktop */}
                        <div className="flex items-center justify-between mb-6 hidden lg:flex">
                            <h3 className="text-lg font-bold text-white">FILTRI</h3>
                            <button onClick={resetAll} className={`text-xs text-${pageConfig.themeColor}-400 hover:text-white underline`}>Reset</button>
                        </div>

                        {/* 1. FILTRO GUSTO (Sempre visibile) */}
                        <div className="mb-8 border-b border-white/5 pb-8">
                            <h4 className="text-sm font-bold text-gray-400 uppercase mb-3 flex items-center">
                                <i className="fas fa-lemon text-yellow-500 mr-2"></i> Gusto
                            </h4>
                            <div className="flex flex-col gap-2">
                                <label className="flex items-center cursor-pointer group">
                                    <input 
                                        type="radio" 
                                        name="flavor" 
                                        className={`w-4 h-4 bg-gray-700 border-gray-600 text-${pageConfig.themeColor}-500 focus:ring-${pageConfig.themeColor}-500`}
                                        checked={filterFlavor === 'all'} 
                                        onChange={() => setFilterFlavor('all')} 
                                    />
                                    <span className={`ml-3 text-sm ${filterFlavor === 'all' ? 'text-white font-bold' : 'text-gray-400 group-hover:text-white'}`}>Tutti</span>
                                </label>
                                {filters.flavors.options.map(flavor => (
                                    <label key={flavor} className="flex items-center cursor-pointer group">
                                        <input 
                                            type="radio" 
                                            name="flavor" 
                                            className={`w-4 h-4 bg-gray-700 border-gray-600 text-${pageConfig.themeColor}-500 focus:ring-${pageConfig.themeColor}-500`}
                                            checked={filterFlavor === flavor} 
                                            onChange={() => setFilterFlavor(flavor)} 
                                        />
                                        <span className={`ml-3 text-sm ${filterFlavor === flavor ? 'text-white font-bold' : 'text-gray-400 group-hover:text-white'}`}>{flavor}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* 2. FILTRO NICOTINA (Solo se 10ml) */}
                        {pageType === '10ml' && (
                            <div className="mb-8 border-b border-white/5 pb-8">
                                <h4 className="text-sm font-bold text-gray-400 uppercase mb-3 flex items-center">
                                    <i className="fas fa-prescription-bottle text-cyan-500 mr-2"></i> Nicotina
                                </h4>
                                <div className="grid grid-cols-3 gap-2">
                                    <button 
                                        onClick={() => setFilterNicotine('all')} 
                                        className={`py-1 text-xs font-bold rounded border transition-all ${
                                            filterNicotine === 'all' 
                                            ? `bg-${pageConfig.themeColor}-600 border-${pageConfig.themeColor}-600 text-white` 
                                            : 'border-gray-700 text-gray-400 hover:border-gray-500'
                                        }`}
                                    >
                                        Tutti
                                    </button>
                                    {availableNicotines.map(nic => (
                                        <button 
                                            key={nic} 
                                            onClick={() => setFilterNicotine(nic)} 
                                            className={`py-1 text-xs font-bold rounded border transition-all ${
                                                filterNicotine === nic 
                                                ? `bg-${pageConfig.themeColor}-600 border-${pageConfig.themeColor}-600 text-white` 
                                                : 'border-gray-700 text-gray-400 hover:border-gray-500'
                                            }`}
                                        >
                                            {nic}mg
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 3. FILTRO MARCHI (Reuse Logic) */}
                        <div>
                            <h4 className="text-sm font-bold text-gray-400 uppercase mb-3 flex items-center">
                                <i className="fas fa-tag text-purple-500 mr-2"></i> Marchi
                            </h4>
                            <div className="flex flex-col gap-2 max-h-60 overflow-y-auto custom-scrollbar pr-2">
                                {availableBrands.map(brand => (
                                    <label key={brand} className="flex items-center cursor-pointer group">
                                        <input 
                                            type="checkbox" 
                                            className={`w-4 h-4 rounded bg-gray-700 border-gray-600 text-${pageConfig.themeColor}-500 focus:ring-${pageConfig.themeColor}-500`}
                                            checked={hookFilters.brands.includes(brand)} 
                                            onChange={() => toggleBrand(brand)} 
                                        />
                                        <span className={`ml-3 text-sm ${hookFilters.brands.includes(brand) ? 'text-white font-bold' : 'text-gray-400 group-hover:text-white'}`}>{brand}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Tasto Applica Mobile */}
                        <button onClick={() => setShowMobileFilters(false)} className={`w-full mt-8 bg-gradient-to-r from-${pageConfig.themeColor}-600 to-purple-600 py-3 rounded-xl font-bold text-white shadow-lg lg:hidden`}>
                            MOSTRA {filteredProducts.length} RISULTATI
                        </button>
                    </div>
                </div>
            </aside>

            {/* GRIGLIA PRODOTTI */}
            <div className="flex-1 w-full">
                <div className="flex justify-between items-center mb-6 text-sm text-gray-400 bg-gray-900/50 p-4 rounded-xl border border-white/5">
                    <span><strong>{filteredProducts.length}</strong> Risultati</span>
                    {(filterFlavor !== 'all' || filterNicotine !== 'all' || hookFilters.brands.length > 0) && (
                        <button onClick={resetAll} className={`text-${pageConfig.themeColor}-400 hover:text-white flex items-center gap-1`}>
                            <i className="fas fa-trash-alt"></i> Cancella Filtri
                        </button>
                    )}
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {filteredProducts.map(p => (
                            <LiquidCard key={p.id} product={p} themeColor={pageConfig.themeColor} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-gray-900/30 rounded-2xl border border-dashed border-white/10">
                        <i className="fas fa-flask text-4xl text-gray-600 mb-4"></i>
                        <p className="text-gray-400">Nessun liquido trovato con questi filtri.</p>
                        <button onClick={resetAll} className={`mt-4 text-${pageConfig.themeColor}-400 underline font-bold`}>Resetta tutto</button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </main>
  );
};

export default LiquidMasterPage;