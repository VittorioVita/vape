import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ data }) => {
  const { title, link, image, icon, theme, details } = data;

  // Mappa dei colori per Tailwind (Necessario per evitare problemi di compilazione JIT)
  const themeColors = {
    cyan: {
      borderHover: "hover:border-cyan-500/50",
      iconBg: "bg-cyan-900/30",
      iconText: "text-cyan-400",
      iconBorder: "border-cyan-500/20",
      textHover: "group-hover:text-cyan-400",
      shadowHover: "group-hover:shadow-cyan-500/20",
      textAccent: "text-cyan-400"
    },
    purple: {
      borderHover: "hover:border-purple-500/50",
      iconBg: "bg-purple-900/30",
      iconText: "text-purple-400",
      iconBorder: "border-purple-500/20",
      textHover: "group-hover:text-purple-400",
      shadowHover: "group-hover:shadow-purple-500/20",
      textAccent: "text-purple-400"
    }
  };

  const colors = themeColors[theme] || themeColors.cyan;

  return (
    <div className={`group relative bg-gray-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm ${colors.borderHover} transition-all duration-300`}>
      <div className="relative z-10">
        
        {/* Intestazione Card */}
        <Link to={link} className="flex items-center gap-4 mb-6 hover:opacity-80 transition-opacity">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center border ${colors.iconBg} ${colors.iconText} ${colors.iconBorder}`}>
            <i className={`fas fa-${icon} text-2xl`}></i>
          </div>
          <h2 className={`text-3xl font-orbitron font-bold text-white transition-colors ${colors.textHover}`}>{title}</h2>
        </Link>

        {/* Immagine Principale */}
        <Link to={link} className={`block w-full h-48 mb-6 rounded-xl overflow-hidden border border-white/10 shadow-lg transition-all ${colors.shadowHover}`}>
          <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
        </Link>

        {/* Dettagli (Liste o Descrizioni) */}
        <div className={`grid grid-cols-1 ${details.length > 1 ? 'md:grid-cols-2' : ''} gap-6`}>
          {details.map((section, idx) => (
            <div key={idx} className={details.length > 1 ? "bg-black/40 p-5 rounded-xl border border-white/5" : "flex flex-col gap-4"}>
               {/* Titolo Sezione (Opzionale) */}
               {section.title !== "Tipologia" && (
                 <h3 className={`${colors.textAccent} font-bold mb-3 uppercase text-sm`}>{section.title}</h3>
               )}

               {/* Renderizza lista semplice */}
               {section.items && (
                 <ul className="space-y-2 text-sm text-gray-400">
                   {section.items.map((item, i) => <li key={i}>• {item}</li>)}
                 </ul>
               )}

               {/* Renderizza contenuto custom (es. Box Mod labels) */}
               {section.customContent && section.customContent.map((content, i) => (
                 <div key={i} className="p-4 bg-black/40 rounded-xl border border-white/5 text-gray-300 mb-2 last:mb-0">
                    <strong className={colors.textAccent}>{content.label}:</strong> {content.desc}
                 </div>
               ))}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default CategoryCard;