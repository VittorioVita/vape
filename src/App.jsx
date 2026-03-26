import React from 'react';
// Ho sostituito BrowserRouter con HashRouter
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';

// --- COMPONENTS ---
import Header from './components/Header';
import CartSidebar from './components/CartSidebar';
import ScrollToTop from './components/ScrollToTop';

// --- CORE PAGES ---
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import SearchResultsPage from './pages/SearchResultsPage';

// --- HARDWARE PAGES ---
import AtomizerPage from './pages/AtomizerPage'; 
import BoxModPage from './pages/BoxModPage';
import CoilsPage from './pages/CoilsPage'; 

// --- STARTER KITS NAVIGATION ---
import { 
  StarterKitsHub, 
  StarterKitsMtlHub, 
  StarterKitsPodHub 
} from './pages/starter-kits/StarterKitsNavigation';
import StarterKitsListing from './pages/starter-kits/StarterKitsListing';

// --- LIQUIDS PAGES (MASTER) ---
import LiquidsPage from './pages/LiquidsPage'; 
import LiquidMasterPage from './pages/LiquidMasterPage'; 

// --- DETAIL PAGE (MASTER) ---
import MasterProductPage from './pages/MasterProductPage'; 

function App() {
  return (
    <ShopProvider>
      {/* Usando HashRouter, i tuoi link diventeranno:
          tuouser.github.io/vape-shop/#/catalogo 
          Questo garantisce che il refresh della pagina non dia mai 404.
      */}
      <Router>
        <ScrollToTop />
        <div className="bg-gray-900 text-white font-inter min-h-screen flex flex-col">
          
          <Header />
          <CartSidebar /> 

          <Routes>
            {/* --- HOME & CORE --- */}
            <Route path="/" element={<HomePage />} />
            <Route path="/catalogo" element={<CatalogPage />} />
            <Route path="/prodotti" element={<CatalogPage />} />
            <Route path="/cerca" element={<SearchResultsPage />} />
            
            {/* --- HARDWARE CATEGORIES --- */}
            <Route path="/prodotti/atomizzatori" element={<AtomizerPage />} />
            <Route path="/prodotti/box-mod" element={<BoxModPage />} />
            <Route path="/resistenze" element={<CoilsPage />} />
            <Route path="/prodotti/resistenze" element={<CoilsPage />} />

            {/* --- STARTER KITS FLOW --- */}
            <Route path="/starter-kits" element={<StarterKitsHub />} />
            <Route path="/starter-kits/mtl" element={<StarterKitsMtlHub />} />
            <Route path="/starter-kits/mtl/pod" element={<StarterKitsPodHub />} />
            <Route path="/starter-kits/list/:filterType" element={<StarterKitsListing />} />

            {/* --- LIQUIDI --- */}
            <Route path="/liquidi" element={<LiquidsPage />} />       
            <Route path="/prodotti/liquidi" element={<LiquidsPage />} />
            
            <Route path="/liquidi/10ml" element={<LiquidMasterPage pageType="10ml" />} />
            <Route path="/liquidi/30ml" element={<LiquidMasterPage pageType="30ml" />} />
            <Route path="/liquidi/60ml" element={<LiquidMasterPage pageType="60ml" />} />

            {/* --- DETTAGLI PRODOTTI UNIFICATI --- */}
            <Route path="/prodotto/:id" element={<MasterProductPage />} />
            <Route path="/prodotto/liquido/:id" element={<MasterProductPage />} />
            <Route path="/prodotto/liquidi/:id" element={<MasterProductPage />} />
            <Route path="/prodotto/box-mod/:id" element={<MasterProductPage />} />
            <Route path="/prodotto/resistenze/:id" element={<MasterProductPage />} />
            <Route path="/prodotto/starter-kits/:id" element={<MasterProductPage />} />

            {/* --- CARRELLO & CHECKOUT --- */}
            <Route path="/carrello" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            
            {/* --- 404 --- */}
            <Route path="*" element={
              <div className="pt-32 text-center text-xl font-orbitron">
                404 - Pagina non trovata
              </div>
            } />
          </Routes>

        </div>
      </Router>
    </ShopProvider>
  );
}

export default App;