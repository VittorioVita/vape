import React from 'react';
import { Link } from 'react-router-dom';

const PopularCategories = ({ title, titleHighlight, linkText, linkUrl, categories }) => {
  
  // Helper per ottenere le classi basate sul tema colore
  const getThemeClasses = (color) => {
    const themes = {
      cyan: {
        gradient: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:border-cyan-500",
        badge: "text-cyan-400 border-cyan-500/30"
      },
      purple: {
        gradient: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:border-purple-500",
        badge: "text-purple-400 border-purple-500/30"
      },
      pink: {
        gradient: "group-hover:shadow-[0_0_30px_rgba(236,72,153,0.4)] hover:border-pink-500",
        badge: "text-pink-400 border-pink-500/30"
      },
      emerald: {
        gradient: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:border-emerald-500",
        badge: "text-emerald-400 border-emerald-500/30"
      }
    };
    return themes[color] || themes['cyan'];
  };

  return (
    <section className="relative pt-20 md:pt-60 pb-20 md:pb-40 bg-gray-950 border-t border-white/5 overflow-hidden">
      
      {/* SFONDI E DECORAZIONI (Statici) */}
      <div className="absolute top-0 left-0 w-full h-80 bg-gradient-to-b from-gray-900 to-gray-950 z-0"></div>
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-purple-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* HEADER DINAMICO */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-2">
              {title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">{titleHighlight}</span>
            </h2>
            <div className="h-1 w-20 bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
          </div>
          
          <Link 
            to={linkUrl} 
            className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors group pb-1"
          >
            {linkText}
            <i className="fas fa-arrow-right transform group-hover:translate-x-1 transition-transform text-cyan-500"></i>
          </Link>
        </div>

        {/* BENTO GRID DINAMICA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {categories.map((cat) => {
            const themeStyle = getThemeClasses(cat.colorTheme);
            
            return (
              <Link 
                key={cat.id} 
                to={cat.link}
                className={`
                  group relative rounded-2xl overflow-hidden cursor-pointer 
                  border border-white/10 bg-gray-900 transition-all duration-500
                  ${cat.colSpan} ${themeStyle.gradient} block
                `}
              >
                <div className="absolute inset-0">
                  <img 
                    src={cat.image} 
                    alt={cat.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                <div className="absolute bottom-0 left-0 w-full p-8 transform transition-transform duration-300 group-hover:-translate-y-2">
                  <span className={`
                    inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 bg-black/50 border border-white/20 backdrop-blur-sm
                    ${themeStyle.badge}
                  `}>
                    {cat.subtitle}
                  </span>
                  
                  <h3 className="text-3xl font-orbitron font-bold text-white mb-2 leading-none">
                      {cat.title}
                  </h3>
                  
                  <div className="h-[2px] w-0 group-hover:w-full bg-white transition-all duration-500 mt-4 opacity-50"></div>
                </div>

                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-white opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <i className="fas fa-arrow-up-right transform rotate-45"></i>
                </div>
              </Link>
            )
          })}
        </div>

      </div>
    </section>
  );
};

export default PopularCategories;