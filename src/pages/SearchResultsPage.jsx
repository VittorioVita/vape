import React, { useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';

// 1. DATA LAYER (Importiamo i dati grezzi)
import { allProducts } from '../data/mockData';

// 2. PRESENTATION LAYER (Il componente card condiviso)
import ProductCard from '../components/products/ProductCard';

const SearchResultsPage = () => {
  const location = useLocation();
  
  // Estrazione Query dall'URL (es. ?q=svapo)
  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get('q') || '';

  // 3. LOGIC LAYER (Filtraggio Dati)
  // Usiamo useMemo per ricalcolare solo se cambia la query o i dati
  const results = useMemo(() => {
    // Sicurezza: se il database non è caricato, torna array vuoto
    if (!allProducts) return [];
    
    // Se la ricerca è vuota o solo spazi, torna vuoto
    if (!query.trim()) return [];

    const lowerQuery = query.toLowerCase();

    return allProducts.filter(product => {
      // Controlli di sicurezza (optional chaining ?.) per evitare crash se un campo manca
      const matchName = product.name?.toLowerCase().includes(lowerQuery);
      const matchBrand = product.brand?.toLowerCase().includes(lowerQuery);
      const matchType = product.type?.toLowerCase().includes(lowerQuery); // es. cerca "kit" o "coil"
      
      return matchName || matchBrand || matchType;
    });
  }, [query]);

  // 4. VIEW LAYER (Renderizzazione)
  return (
    <main className="min-h-screen bg-gray-950 pt-28 pb-20 container mx-auto px-4 md:px-8">
      
      {/* Header Risultati */}
      <div className="mb-8 border-b border-white/10 pb-6 animate-fade-in-up">
        <div className="text-sm text-gray-500 mb-2">
            <Link to="/" className="hover:text-white transition-colors">Home</Link> / <span className="text-cyan-400">Cerca</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-orbitron font-bold text-white">
            Risultati per: <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">"{query}"</span>
        </h1>
        <p className="text-gray-400 mt-2">
            Trovati <strong>{results.length}</strong> prodotti corrispondenti.
        </p>
      </div>

      {/* Griglia Risultati */}
      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in-up">
          {results.map(product => (
            // RIUTILIZZO COMPONENTE: Invece di riscrivere l'HTML, usiamo la card standard
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        /* Stato "Nessun Risultato" (Empty State) */
        <div className="flex flex-col items-center justify-center py-20 bg-gray-900/50 rounded-2xl border border-dashed border-white/10 text-center animate-fade-in">
            <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <i className="fas fa-search text-4xl text-gray-600"></i>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 font-orbitron">Nessun prodotto trovato</h2>
            <p className="text-gray-400 max-w-md mx-auto mb-8">
                Non abbiamo trovato nulla che corrisponda a "{query}".<br/>
                Prova a cercare con parole diverse o controlla l'ortografia.
            </p>
            <Link to="/catalogo" className="px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl text-white font-bold hover:shadow-lg hover:scale-105 transition-all">
                TORNA AL CATALOGO
            </Link>
        </div>
      )}

    </main>
  );
};

export default SearchResultsPage;