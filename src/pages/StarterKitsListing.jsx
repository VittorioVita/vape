import React, { useState, useMemo, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
// Usa i dati reali centralizzati
import { starterKitsData } from '../../data/mockData'; 
// Usa la card standard riutilizzabile
import ProductCard from '../../components/products/ProductCard'; 

// --- CONFIGURAZIONE VISIVA CATEGORIE ---
// Mappa i parametri dell'URL (filterType) ai testi e colori
const PAGE_CONFIG = {
  'rdl': {
    title: 'Starter Kit DTL',
    subtitle: 'Tiro di Polmone',
    description: 'Kit potenti per grandi nuvole di vapore. Solitamente richiedono batterie esterne.',
    color: 'orange', 
    bgGradient: 'from-orange-900/20 to-red-900/20'
  },
  'mtl-pod-powerbank': {
    title: 'Pod con Powerbank',
    subtitle: 'Tiro di Guancia',
    description: 'La massima comodità: sigaretta leggera con custodia di ricarica portatile.',
    color: 'purple', 
    bgGradient: 'from-purple-900/20 to-pink-900/20'
  },
  'mtl-pod-standard': {
    title: 'Pod Standard',
    subtitle: 'Tiro di Guancia',
    description: 'Sistemi a penna classici, leggeri e ricaricabili via USB-C.',
    color: 'green', 
    bgGradient: 'from-green-900/20 to-emerald-900/20'
  },
  'mtl-mod': {
    title: 'Box Mod Kit MTL',
    subtitle: 'Tiro di Guancia',
    description: 'Atomizzatore + Batteria. Il classico setup per chi vuole più autonomia.',
    color: 'blue', 
    bgGradient: 'from-blue-900/20 to-cyan-900/20'
  }
};

const StarterKitsListing = () => {
  // Prende il parametro dall'URL definito in App.js (es: /starter-kits/list/rdl)
  const { filterType } = useParams(); 
  
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Configurazione pagina corrente
  const config = PAGE_CONFIG[filterType] || PAGE_CONFIG['rdl'];

  // 1. Filtra i dati dal DB globale in base al tipo di pagina
  const categoryProducts = useMemo(() => {
    // Nota: Assicurati che nel mockData i prodotti abbiano le proprietà corrette
    // Qui usiamo una logica di mapping basata sul filterType
    return starterKitsData.filter(p => {
        if (filterType === 'rdl') return p.style === 'rdl'; // O p.category === 'dtl'
        if (filterType === 'mtl-mod') return p.style === 'mtl' && p.deviceType === 'mod';
        if (filterType === 'mtl-pod-powerbank') return p.style === 'mtl' && p.hasPowerbank === true;
        if (filterType === 'mtl-pod-standard') return p.style === 'mtl' && p.hasPowerbank === false;
        return true;
    });
  }, [filterType]);

  // Estrai brand disponibili per i filtri
  const brands = [...new Set(categoryProducts.map(p => p.brand))];

  // 2. Filtra ulteriormente per Brand selezionati dall'utente
  const filteredProducts = useMemo(() => {
    if (selectedBrands.length === 0) return categoryProducts;
    return categoryProducts.filter(p => selectedBrands.includes(p.brand));
  }, [categoryProducts, selectedBrands]);

  const toggleBrand = (brand) => {
    setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
  };

  // Blocco scroll body quando filtri aperti su mobile
  useEffect(() => {
    document.body.style.overflow = showMobileFilters ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [showMobileFilters]);

  return (
    <main className="min-h-screen bg-gray-950 pt-24 pb-20 relative overflow-hidden">
      
      {/* Sfondo Dinamico */}
      <div className={`absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-b ${config.bgGradient} rounded-full blur-[120px] opacity-40 pointer-events-none`}></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* HEADER & BREADCRUMBS */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-8 border-b border-white/10 pb-8">
           <div>
              <div className="flex items-center gap-2 mb-2 text-sm text-gray-500">
                 <Link to="/" className="hover:text-white transition-colors">Home</Link> / 
                 <Link to="/starter-kits" className="hover:text-white transition-colors">Starter Kits</Link> /
                 <span className={`text-${config.color}-400 font-bold uppercase`}>{config.subtitle}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-orbitron font-black text-white">
                {config.title}
              </h1>
              <p className="text-gray-400 mt-2 text-lg max-w-xl">{config.description}</p>
           </div>
           
           <div className="hidden md:flex flex-col items-end">
              <span className="text-gray-500 text-sm mb-1 uppercase tracking-wider">Prodotti</span>
              <span className={`text-${config.color}-400 font-bold font-orbitron text-4xl`}>{filteredProducts.length}</span>
           </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Tasto Filtra Mobile */}
            <div className="lg:hidden sticky top-24 z-30 w-full pb-4">
                <button onClick={() => setShowMobileFilters(true)} className="w-full bg-gray-800 border border-white/20 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 shadow-lg">
                    <i className={`fas fa-filter text-${config.color}-400`}></i> FILTRA ({filteredProducts.length})
                </button>
            </div>

            {/* Sidebar Filtri */}
            <aside className={`fixed inset-0 z-50 lg:static lg:z-0 lg:w-1/4 lg:block transition-transform duration-300 ${showMobileFilters ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                {/* Overlay Mobile */}
                <div className="absolute inset-0 bg-black/90 lg:hidden" onClick={() => setShowMobileFilters(false)}></div>
                
                {/* Contenuto Sidebar */}
                <div className="relative h-full w-4/5 max-w-xs bg-gray-900 lg:bg-transparent p-6 lg:p-0 overflow-y-auto lg:overflow-visible border-r border-white/10 lg:border-none">
                    <div className="flex justify-between items-center mb-6 lg:hidden">
                        <h3 className="text-xl font-bold text-white">FILTRI</h3>
                        <button onClick={() => setShowMobileFilters(false)}><i className="fas fa-times text-2xl text-white"></i></button>
                    </div>

                    <div className="lg:sticky lg:top-28 bg-gray-900/50 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-white uppercase tracking-wider">Brand</h3>
                            {selectedBrands.length > 0 && (
                                <button onClick={() => setSelectedBrands([])} className="text-xs text-red-400 hover:text-red-300">Reset</button>
                            )}
                        </div>
                        <div className="space-y-3">
                            {brands.map(brand => (
                                <label key={brand} className="flex items-center cursor-pointer group">
                                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${selectedBrands.includes(brand) ? `bg-${config.color}-600 border-${config.color}-600` : 'border-gray-600 bg-gray-800 group-hover:border-gray-400'}`}>
                                        {selectedBrands.includes(brand) && <i className="fas fa-check text-xs text-white"></i>}
                                    </div>
                                    <input type="checkbox" className="hidden" checked={selectedBrands.includes(brand)} onChange={() => toggleBrand(brand)} />
                                    <span className={`ml-3 text-sm transition-colors ${selectedBrands.includes(brand) ? 'text-white font-bold' : 'text-gray-400 group-hover:text-white'}`}>{brand}</span>
                                </label>
                            ))}
                        </div>
                        <button onClick={() => setShowMobileFilters(false)} className={`mt-8 w-full py-3 rounded-xl font-bold text-white lg:hidden bg-${config.color}-600`}>
                            VEDI RISULTATI
                        </button>
                    </div>
                </div>
            </aside>

            {/* Grid Prodotti */}
            <div className="flex-1 w-full">
                 {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 animate-fade-in-up">
                        {filteredProducts.map(product => (
                            // Usiamo la ProductCard standard per coerenza
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                 ) : (
                    <div className="text-center py-20 bg-gray-900/30 rounded-2xl border border-dashed border-white/10">
                        <i className="fas fa-ghost text-4xl text-gray-600 mb-4"></i>
                        <p className="text-gray-400">Nessun prodotto trovato in questa categoria.</p>
                        <button onClick={() => setSelectedBrands([])} className="text-cyan-400 underline mt-2">Resetta filtri</button>
                    </div>
                 )}
            </div>
        </div>
      </div>
    </main>
  );
};

export default StarterKitsListing;