import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

const ProductsPage = () => {
  const { products, notification } = useContext(ShopContext);

  return (
    <main className="pt-20 pb-12 bg-gray-900 min-h-screen">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-24 right-6 bg-gradient-to-r from-cyber-blue to-cyber-purple p-4 rounded-lg text-white font-semibold z-[60] animate-bounce shadow-lg border border-white/20">
          <div className="flex items-center space-x-2">
            <i className="fas fa-check-circle"></i>
            <span>{notification}</span>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl font-orbitron font-black mb-6 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink bg-clip-text text-transparent drop-shadow-lg">
              Categorie Prodotti
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Esplora la nostra vasta gamma di prodotti per il vaping. Dai dispositivi più avanzati ai liquidi premium.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-gray-800 border-b border-gray-700 sticky top-20 z-30 shadow-lg">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-4 flex-wrap gap-y-2">
              <span className="text-gray-400 font-orbitron text-sm">Filtra per:</span>
              <select className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-cyber-blue focus:outline-none focus:ring-1 focus:ring-cyber-blue transition-all">
                <option>Tutte le categorie</option>
                <option>Atomizzatori</option>
                <option>Box Mod</option>
                {/* ... altri ... */}
              </select>
              <select className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-cyber-blue focus:outline-none transition-all">
                <option>Prezzo: Tutti</option>
                <option>€ 0 - 25</option>
                <option>€ 25+</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors border border-cyber-blue text-cyber-blue shadow-[0_0_10px_rgba(0,212,255,0.3)]">
                <i className="fas fa-th-large"></i>
              </button>
              <button className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors text-gray-400">
                <i className="fas fa-list"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Brands (Statico) */}
      <section className="py-16 bg-gray-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-orbitron font-bold mb-4 text-white">
              Marchi Partner
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {['SMOK', 'VAPORESSO', 'GEEKVAPE', 'VOOPOO', 'ASPIRE', 'INNOKIN'].map((brand, index) => {
              const colors = ['text-cyber-blue', 'text-cyber-purple', 'text-cyber-pink', 'text-neon-green', 'text-cyber-blue', 'text-cyber-purple'];
              return (
                <div key={index} className="bg-gray-700/50 border border-gray-600 rounded-lg p-6 flex items-center justify-center hover:bg-gray-600 transition-all hover:scale-105 cursor-pointer">
                  <span className={`font-orbitron font-bold ${colors[index]}`}>{brand}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductsPage;