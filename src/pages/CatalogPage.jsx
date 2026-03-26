import React from 'react';
import { Link } from 'react-router-dom';

// Dati e Componenti
import { catalogHubContent } from '../data/catalogHubContent';
import CategoryCard from '../components/catalog/CategoryCard';
import LiquidSection from '../components/catalog/LiquidSection';

const CatalogPage = () => {
  const { header, hardware, liquids, others } = catalogHubContent;

  return (
    <div className="min-h-screen bg-gray-950 text-white pt-32 pb-20">
      
      {/* Sfondo Decorativo */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* HEADER */}
        <div className="mb-16 text-center animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-orbitron font-black mb-4">
               {header.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">{header.titleHighlight}</span>
            </h1>
            <p className="text-gray-400">{header.subtitle}</p>
        </div>

        {/* 1. SEZIONE HARDWARE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {hardware.map(item => (
                <CategoryCard key={item.id} data={item} />
            ))}
        </div>

        {/* 2. SEZIONE LIQUIDI (Componente Specifico) */}
        <LiquidSection 
            main={liquids.main} 
            subCategories={liquids.subCategories} 
        />

        {/* 3. ALTRE CATEGORIE (Resistenze & Starter Kits) */}
    
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             
             {/* Resistenze Card */}
             <div className="bg-gray-900/50 border border-white/10 rounded-2xl p-6 hover:border-emerald-500/50 transition-all group">
                <Link to={others.coils.link} className="flex items-center gap-3 mb-6 hover:opacity-80">
                    <i className={`fas fa-${others.coils.icon} text-emerald-400 text-xl`}></i>
                    <h3 className="text-2xl font-orbitron font-bold group-hover:text-emerald-400 transition-colors">{others.coils.title}</h3>
                </Link>
                <Link to={others.coils.link} className="block w-full h-40 mb-4 rounded-xl overflow-hidden border border-white/10 relative">
                     <div className="absolute inset-0 bg-emerald-900/20 z-10"></div>
                     <img src={others.coils.image} className="w-full h-full object-cover" alt="coils"/>
                </Link>
                <div className="text-gray-400 text-sm">{others.coils.desc}</div>
             </div>

             {/* Starter Kits Card */}
             <Link to={others.starterKits.link} className="bg-gray-900/50 border border-white/10 rounded-2xl p-6 flex flex-col justify-end min-h-[300px] relative overflow-hidden group hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                  <div className="absolute inset-0">
                      <img src={others.starterKits.image} className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" alt="starter kits"/>
                  </div>
                  <div className="relative z-10">
                      <h3 className="text-3xl font-orbitron font-bold text-white">{others.starterKits.title}</h3>
                  </div>
             </Link>
        </div>

      </div>
    </div>
  );
};

export default CatalogPage;