import React, { useEffect } from 'react';

const FilterSidebar = ({ availableBrands, selectedBrands, toggleBrand, isOpenMobile, closeMobile }) => {
  
  // Blocca lo scroll del body quando il menu mobile è aperto
  useEffect(() => {
    document.body.style.overflow = isOpenMobile ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpenMobile]);

  return (
    <>
      {/* 1. Overlay Mobile */}
      <div 
        className={`
            fixed inset-0 bg-black/80 backdrop-blur-sm z-[90] transition-opacity duration-300 lg:hidden
            ${isOpenMobile ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={closeMobile}
      ></div>

      {/* 2. Sidebar Content */}
      <aside className={`
          fixed top-0 left-0 h-full w-[85%] max-w-sm bg-gray-900 border-r border-white/10 z-[100] p-6 overflow-y-auto transition-transform duration-300 ease-out shadow-2xl flex flex-col
          lg:static lg:w-1/4 lg:block lg:translate-x-0 lg:bg-transparent lg:shadow-none lg:border-none lg:p-0 lg:overflow-visible
          ${isOpenMobile ? 'translate-x-0' : '-translate-x-full'}
      `}>
          {/* Header Mobile */}
          <div className="flex justify-between items-center mb-8 lg:hidden">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <i className="fas fa-filter text-cyan-400"></i> FILTRI
              </h3>
              <button onClick={closeMobile} className="text-white bg-white/10 p-2 rounded-full w-10 h-10 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors">
                  <i className="fas fa-times"></i>
              </button>
          </div>

          <div className="bg-transparent lg:bg-gray-900/50 lg:border border-white/10 rounded-2xl lg:p-6 lg:sticky lg:top-32">
              
              {/* Header Desktop */}
              <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-orbitron font-bold text-white flex items-center gap-2">
                     <i className="fas fa-tags text-cyan-400"></i> MARCHI
                  </h3>
                  {selectedBrands.length > 0 && (
                      <button onClick={() => selectedBrands.forEach(b => toggleBrand(b))} className="text-xs text-cyan-400 hover:text-white transition-colors">Reset</button>
                  )}
              </div>
              
              {/* Lista Marchi */}
              <div className="flex flex-col gap-3">
                  {availableBrands.map(brand => {
                      const isSelected = selectedBrands.includes(brand);
                      return (
                          <button 
                              key={brand}
                              onClick={() => toggleBrand(brand)}
                              className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-all text-sm group ${isSelected ? 'bg-cyan-900/30 border-cyan-500/50 text-white' : 'bg-black/20 border-white/5 text-gray-400 hover:bg-black/40 hover:text-white'}`}
                          >
                              <span>{brand}</span>
                              {isSelected && <i className="fas fa-check text-cyan-400"></i>}
                          </button>
                      );
                  })}
              </div>
              
              {/* Tasto Applica Mobile */}
              <button onClick={closeMobile} className="mt-8 w-full bg-cyan-600 py-4 rounded-xl font-bold text-white lg:hidden shadow-lg">
                  MOSTRA RISULTATI
              </button>
          </div>
      </aside>
    </>
  );
};

export default FilterSidebar;