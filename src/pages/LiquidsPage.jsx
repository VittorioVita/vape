import React from 'react';
import { Link } from 'react-router-dom';
import { liquidsContent } from '../data/pages/liquidsContent';
// Assicurati che questo import sia corretto e che liquidsData contenga i prodotti con ID univoci
import { liquidsData } from '../data/mockData';

const LiquidsPage = () => {
  const { hub } = liquidsContent;

  return (
    <main className="min-h-screen bg-gray-950 pt-28 pb-20">
      <div className="container mx-auto px-6">
        
        {/* Header Vetrina */}
        <div className="text-center mb-20 animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-orbitron font-black text-white mb-6">
              {hub.title.split('-')[0]}-<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">{hub.title.split('-')[1]}</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{hub.subtitle}</p>
        </div>

        {/* Sezioni Dinamiche */}
        <div className="grid gap-20">
            {hub.sections.map((section) => {
                // Filtriamo i prodotti per formato e ne prendiamo solo 4 per l'anteprima
                const previewItems = liquidsData.filter(p => p.format === section.id).slice(0, 4);
                
                return (
                    <section key={section.id}>
                        {/* Intestazione Sezione (es. "Liquidi 10ml") */}
                        <div className="flex flex-col md:flex-row items-end justify-between mb-8 border-b border-white/10 pb-6">
                            <div>
                                <h2 className="text-3xl font-orbitron font-bold text-white flex items-center gap-4">
                                    <span className={`w-2 h-10 bg-${section.theme}-500 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.4)]`}></span>
                                    {section.title}
                                </h2>
                                <p className="text-gray-400 mt-3 pl-6">{section.desc}</p>
                            </div>
                            <Link to={section.link} className={`text-${section.theme}-400 hover:text-white font-bold flex items-center gap-2 transition-colors`}>
                                VEDI TUTTI <i className="fas fa-arrow-right"></i>
                            </Link>
                        </div>
                        
                        {/* Griglia Prodotti */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {previewItems.map(item => (
                                // --- MODIFICA QUI ---
                                // Puntiamo alla rotta universale /prodotto/:id
                                // La MasterProductPage leggerà l'ID e caricherà i dati corretti del liquido
                                <Link 
                                    to={`/prodotto/${item.id}`} 
                                    key={item.id} 
                                    className="group bg-gray-900 border border-white/10 rounded-xl overflow-hidden hover:border-white/30 transition-all hover:shadow-lg hover:-translate-y-1"
                                >
                                    <div className="h-48 bg-gray-800 p-4 flex items-center justify-center relative overflow-hidden">
                                        {/* Effetto sfondo al passaggio del mouse */}
                                        <div className={`absolute inset-0 bg-${section.theme}-500/10 opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                                        
                                        <img 
                                            src={item.image} 
                                            alt={item.name} 
                                            className="h-full object-contain group-hover:scale-110 transition-transform relative z-10" 
                                        />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="text-white font-bold truncate group-hover:text-cyan-400 transition-colors">{item.name}</h3>
                                        <p className="text-gray-400 text-xs uppercase">{item.brand}</p>
                                        <div className="flex items-center justify-between mt-3">
                                            <div className={`text-${section.theme}-400 font-bold font-orbitron`}>
                                                €{item.price.toFixed(2)}
                                            </div>
                                            <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded">
                                                Dettagli <i className="fas fa-chevron-right ml-1"></i>
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )
            })}
        </div>

      </div>
    </main>
  );
};

export default LiquidsPage;