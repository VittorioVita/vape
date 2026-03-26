import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../../components/products/ProductCard'; // Correggi il path se serve
import { starterKitsData } from '../../data/mockData';

const StarterKitsListing = () => {
  const { filterType } = useParams(); // Prenderà es: 'rdl', 'mtl-mod', 'mtl-pod-powerbank'

  // Logica di filtraggio basata sull'URL
  const filteredProducts = useMemo(() => {
    return starterKitsData.filter(p => {
        switch(filterType) {
            case 'rdl':
                return p.style === 'rdl'; // Prende tutti i polmonari
            case 'mtl-mod':
                return p.style === 'mtl' && p.deviceType === 'mod';
            case 'mtl-pod-powerbank':
                return p.style === 'mtl' && p.deviceType === 'pod' && p.hasPowerbank === true;
            case 'mtl-pod-standard':
                return p.style === 'mtl' && p.deviceType === 'pod' && p.hasPowerbank === false;
            default:
                return true; // Fallback mostra tutto
        }
    });
  }, [filterType]);

  // Titoli dinamici per la pagina
  const pageTitles = {
    'rdl': { title: 'KIT POLMONARI', sub: 'Potenza e vapore' },
    'mtl-mod': { title: 'KIT GUANCIA (BOX)', sub: 'Autonomia e controllo' },
    'mtl-pod-powerbank': { title: 'POD CON POWERBANK', sub: 'Ricarica ovunque sei' },
    'mtl-pod-standard': { title: 'POD STANDARD', sub: 'Leggerezza e semplicità' },
  };

  const currentInfo = pageTitles[filterType] || { title: 'STARTER KITS', sub: 'Selezione completa' };

  return (
    <main className="min-h-screen bg-gray-950 pt-24 pb-20 container mx-auto px-4">
        
        {/* Header Lista */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-8 border-b border-white/10 pb-8">
            <div>
               <div className="flex items-center gap-2 mb-2 text-sm text-gray-500">
                  <Link to="/catalogo" className="hover:text-white">Catalogo</Link> / 
                  <Link to="/starter-kits" className="hover:text-white">Starter Kits</Link> /
                  <span className="text-green-400 font-bold uppercase">{filterType.replace(/-/g, ' ')}</span>
               </div>
               <h1 className="text-4xl md:text-5xl font-orbitron font-black text-white">
                 {currentInfo.title}
               </h1>
               <p className="text-gray-400 mt-2">{currentInfo.sub}</p>
            </div>
        </div>

        {/* Griglia Prodotti */}
        {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        ) : (
            <div className="text-center py-20 bg-gray-900/50 rounded-xl border border-dashed border-white/10">
                <p className="text-gray-400">Nessun kit trovato in questa categoria specifica al momento.</p>
                <Link to="/starter-kits" className="text-green-400 underline mt-2 block">Torna alle categorie</Link>
            </div>
        )}
    </main>
  );
};

export default StarterKitsListing;