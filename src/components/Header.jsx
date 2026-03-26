import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
// Importiamo i dati reali per far funzionare la ricerca
import { allProducts } from '../data/mockData';

const Header = () => {
  const { cartCount, dispatch } = useContext(ShopContext);
  
  const location = useLocation();
  const navigate = useNavigate();
  
  // Stati per la ricerca e il menu
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const searchRef = useRef(null);

  // Chiudi i suggerimenti se clicchi fuori dalla barra di ricerca
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Resetta tutto quando cambi pagina
  useEffect(() => {
    setIsMenuOpen(false);
    setShowSuggestions(false);
    setSearchTerm('');
  }, [location]);

  // --- LOGICA DI RICERCA E SUGGERIMENTI ---
  const handleSearchInput = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term.length > 1) {
      // 1. Usa i dati reali (o array vuoto se non caricati)
      const products = allProducts || [];
      const lowerTerm = term.toLowerCase();

      // 2. Filtra i prodotti (nome o brand)
      const filtered = products.filter(p => {
        const matchName = p.name?.toLowerCase().includes(lowerTerm);
        const matchBrand = p.brand?.toLowerCase().includes(lowerTerm);
        return matchName || matchBrand;
      });

      // 3. Prendi i primi 5 risultati e mostra il menu
      setSuggestions(filtered.slice(0, 5));
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setShowSuggestions(false);
      setIsMenuOpen(false);
      navigate(`/cerca?q=${searchTerm}`);
    }
  };

  const linkClass = (path) => 
    location.pathname === path 
      ? "text-cyan-400 font-bold scale-105 shadow-[0_0_15px_rgba(6,182,212,0.4)] px-3 py-1 rounded bg-white/5" 
      : "text-gray-300 hover:text-white hover:text-cyan-400 transition-all px-3 py-1";

  return (
    <header className="fixed top-0 w-full z-50 bg-gray-900/95 backdrop-blur-md border-b border-cyan-500/20 shadow-lg shadow-cyan-500/5 transition-all duration-300">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          
          {/* LOGO */}
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0 group">
            <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(6,182,212,0.6)] group-hover:scale-110 transition-transform">
                <i className="fas fa-bolt text-lg"></i>
            </span>
            <span className="text-xl md:text-2xl font-orbitron font-bold text-white tracking-wider group-hover:text-cyan-400 transition-colors">V-CLOUD</span>
          </Link>

          {/* --- BARRA DI RICERCA DESKTOP --- */}
          <div className="hidden lg:block flex-1 max-w-xl relative" ref={searchRef}>
            <div className="relative group">
              <input 
                type="text" 
                placeholder="Cerca prodotti, marchi..." 
                value={searchTerm}
                onChange={handleSearchInput}
                onKeyDown={handleKeyDown}
                onFocus={() => searchTerm.length > 1 && setShowSuggestions(true)}
                className="w-full bg-gray-800/80 text-white pl-10 pr-12 py-2.5 rounded-full border border-gray-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 focus:outline-none transition-all placeholder-gray-500 group-hover:bg-gray-800"
              />
              <i className="fas fa-search absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-cyan-400 transition-colors"></i>
              
              {searchTerm && (
                <button 
                  onClick={() => {setSearchTerm(''); setSuggestions([]); setShowSuggestions(false)}}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  <i className="fas fa-times"></i>
                </button>
              )}
            </div>

            {/* --- MENU SUGGERIMENTI DESKTOP --- */}
            {showSuggestions && (
              <div className="absolute top-full left-0 w-full bg-gray-900 border border-white/10 rounded-xl mt-2 shadow-2xl overflow-hidden z-50 animate-fade-in">
                {suggestions.length > 0 ? (
                  <ul>
                    {suggestions.map(prod => (
                      <li key={prod.id}>
                        <Link 
                          to={`/prodotto/${prod.id}`} 
                          onClick={() => {setShowSuggestions(false); setSearchTerm('');}}
                          className="flex items-center px-4 py-3 hover:bg-gray-800 transition-colors group border-b border-white/5 last:border-0"
                        >
                          <img src={prod.image || 'https://via.placeholder.com/50'} alt={prod.name} className="w-10 h-10 object-contain rounded bg-gray-800 p-1 mr-3 border border-white/10 group-hover:border-cyan-500 transition-colors" />
                          <div className="flex-1">
                            <p className="text-white font-medium text-sm group-hover:text-cyan-400 transition-colors line-clamp-1">{prod.name}</p>
                            <p className="text-xs text-gray-500 uppercase">{prod.brand || 'Brand'}</p>
                          </div>
                          <span className="text-cyan-400 font-bold text-sm">€{prod.price?.toFixed(2)}</span>
                        </Link>
                      </li>
                    ))}
                    <li className="bg-gray-800/50">
                        <button 
                            onClick={() => {
                                navigate(`/cerca?q=${searchTerm}`);
                                setShowSuggestions(false);
                            }}
                            className="w-full text-center py-3 text-sm text-cyan-400 font-bold hover:bg-gray-800 transition-colors"
                        >
                            Vedi tutti i risultati <i className="fas fa-arrow-right ml-1"></i>
                        </button>
                    </li>
                  </ul>
                ) : (
                  <div className="p-6 text-center text-gray-500 text-sm">
                    <i className="fas fa-ghost text-2xl mb-2 block opacity-50"></i>
                    Nessun prodotto trovato
                  </div>
                )}
              </div>
            )}
          </div>

          {/* MENU LINK DESKTOP */}
          <div className="hidden lg:flex items-center space-x-6">
            <Link to="/" className={linkClass('/')}>Home</Link>
            <Link to="/catalogo" className={linkClass('/catalogo')}>Prodotti</Link>
            <Link to="/liquidi" className={linkClass('/liquidi')}>Liquidi</Link>
            <Link to="/starter-kits" className={linkClass('/starter-kits')}>Starter Kits</Link>
          </div>

          {/* ICONE */}
          <div className="flex items-center space-x-4">
<button 
    onClick={() => dispatch({ type: 'TOGGLE_CART' })}
    className="relative p-2 text-white hover:text-cyan-400 transition-colors group"
    aria-label="Apri carrello"
>
    {/* Icona */}
    <i className="fas fa-shopping-bag text-2xl group-hover:scale-110 transition-transform"></i>
    
    {/* Badge (Renderizzato solo se cartCount > 0) */}
    {cartCount > 0 && (
        <span className="absolute -top-1 -right-1 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-[10px] font-bold text-white shadow-lg ring-2 ring-gray-900 animate-in fade-in zoom-in duration-300">
            {cartCount > 9 ? '9+' : cartCount}
        </span>
    )}
</button>

            <button 
                className="lg:hidden p-2 text-white hover:text-cyan-400 transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>

        {/* --- MOBILE MENU & SEARCH --- */}
        {isMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 w-full bg-gray-900/95 backdrop-blur-xl border-b border-cyan-500/20 shadow-2xl animate-fade-in-down p-6 flex flex-col gap-6">
                
                {/* Mobile Search */}
                <div className="relative">
                    <input 
                        type="text" 
                        placeholder="Cerca..." 
                        value={searchTerm}
                        onChange={handleSearchInput}
                        onKeyDown={handleKeyDown}
                        className="w-full bg-gray-800 text-white pl-10 pr-4 py-3 rounded-xl border border-gray-600 focus:border-cyan-500 focus:outline-none"
                    />
                    <i className="fas fa-search absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                    
                    {/* --- SUGGERIMENTI MOBILE --- */}
                    {showSuggestions && suggestions.length > 0 && (
                        <div className="absolute top-full left-0 w-full bg-gray-800 border border-white/10 rounded-xl mt-2 shadow-xl z-50 overflow-hidden">
                            {suggestions.map(prod => (
                                <Link 
                                    key={prod.id}
                                    to={`/prodotto/${prod.id}`}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="flex items-center p-3 border-b border-white/5 hover:bg-gray-700"
                                >
                                    <img src={prod.image || 'https://via.placeholder.com/50'} className="w-8 h-8 rounded object-contain bg-gray-900 mr-3" alt=""/>
                                    <span className="text-sm text-white truncate">{prod.name}</span>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                <nav className="flex flex-col space-y-2">
                    <Link to="/" className="p-3 rounded-xl font-bold text-gray-300 hover:bg-white/5 hover:text-white">
                        <i className="fas fa-home mr-3 w-6 text-center"></i> Home
                    </Link>
                    <Link to="/catalogo" className="p-3 rounded-xl font-bold text-gray-300 hover:bg-white/5 hover:text-white">
                        <i className="fas fa-box-open mr-3 w-6 text-center"></i> Catalogo
                    </Link>
                    <Link to="/liquidi" className="p-3 rounded-xl font-bold text-gray-300 hover:bg-white/5 hover:text-white">
                        <i className="fas fa-flask mr-3 w-6 text-center"></i> Liquidi
                    </Link>
                    <Link to="/starter-kits" className="p-3 rounded-xl font-bold text-gray-300 hover:bg-white/5 hover:text-white">
                        <i className="fas fa-rocket mr-3 w-6 text-center"></i> Starter Kits
                    </Link>
                    <Link to="/prodotti/box-mod" className="p-3 rounded-xl font-bold text-gray-300 hover:bg-white/5 hover:text-white">
                        <i className="fas fa-microchip mr-3 w-6 text-center"></i> Box Mod
                    </Link>
                </nav>
            </div>
        )}

      </nav>
    </header>
  );
};

export default Header;