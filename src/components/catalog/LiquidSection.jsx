import React from 'react';
import { Link } from 'react-router-dom';

const LiquidSection = ({ main, subCategories }) => {
  
  // Helper per colori (specifico per questa sezione)
  const getTheme = (color) => {
      const map = {
          pink: { text: "text-pink-400", border: "border-pink-500/20", bg: "bg-pink-900/30", hover: "hover:border-pink-500/50" },
          rose: { text: "text-rose-400", hover: "hover:border-rose-500/50" },
          yellow: { text: "text-yellow-400", hover: "hover:border-yellow-500/50" }
      };
      return map[color] || map.pink;
  };

  const mainColors = getTheme(main.theme);

  return (
    <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gray-900/80 mb-12 p-8 md:p-12 group">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Blocco Sinistro: Immagine Grande */}
        <div className="w-full md:w-1/3">
          <Link to={main.link} className="flex items-center gap-4 mb-6 hover:opacity-80">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center border ${mainColors.bg} ${mainColors.text} ${mainColors.border}`}>
              <i className={`fas fa-${main.icon} text-2xl`}></i>
            </div>
            <h2 className={`text-3xl font-orbitron font-bold text-white transition-colors group-hover:${mainColors.text}`}>
                {main.title}
            </h2>
          </Link>
          <Link to={main.link} className="block w-full h-48 rounded-xl overflow-hidden border border-white/10 shadow-lg">
            <img src={main.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={main.title}/>
          </Link>
        </div>
        
        {/* Blocco Destro: Sottocategorie */}
        <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {subCategories.map((sub) => {
             const subColors = getTheme(sub.theme);
             return (
               <Link 
                 key={sub.id} 
                 to={sub.link} 
                 className={`text-center p-6 bg-black/40 rounded-xl border border-white/5 hover:bg-black/60 transition-all group/card ${subColors.hover}`}
               >
                 <span className={`${subColors.text} font-bold block text-3xl mb-1 group-hover/card:scale-110 transition-transform`}>
                    {sub.label}
                 </span>
                 <span className="text-gray-300 text-sm font-bold uppercase tracking-wider">{sub.subLabel}</span>
                 <div className="mt-2 text-xs text-gray-500">{sub.desc}</div>
               </Link>
             );
          })}
        </div>
      </div>
    </div>
  );
};

export default LiquidSection;