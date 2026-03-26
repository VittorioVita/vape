import React from 'react';
import { Link } from 'react-router-dom';

const Hero = ({ title, subtitle, bgImage, buttons, features }) => {
  
  // Definizioni di stile (Mapping visuale)
  // Questo è ok tenerlo qui perché è stile, non contenuto.
  const themeColors = {
    blue: { bg: "from-cyan-500/20 to-blue-600/20 border-cyan-500/30", icon: "bg-cyan-500", glow: "shadow-[0_0_15px_rgba(6,182,212,0.5)]" },
    purple: { bg: "from-purple-500/20 to-fuchsia-600/20 border-purple-500/30", icon: "bg-purple-500", glow: "shadow-[0_0_15px_rgba(168,85,247,0.5)]" },
    pink: { bg: "from-pink-500/20 to-rose-600/20 border-pink-500/30", icon: "bg-pink-500", glow: "shadow-[0_0_15px_rgba(236,72,153,0.5)]" }
  };

  return (
    <section className="relative h-[600px] bg-gray-900 z-20">
      
      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover object-[center_20%]" 
            src={bgImage} 
            alt="hero background" 
          />
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-gray-900 via-gray-900/80 to-purple-900/30 mix-blend-multiply"></div>
      </div>
      
      {/* CONTENT */}
      <div className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-center items-center text-center pb-20">
        <div className="max-w-3xl animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-orbitron font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent filter drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
              {title}
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed drop-shadow-md">
            {subtitle}
          </p>
          
          <div className="flex gap-4 justify-center">
            {/* Primary Button */}
            <Link 
              to={buttons.primary.link} 
              className="bg-gradient-to-r from-cyan-600 to-purple-600 px-8 py-4 rounded-lg font-bold text-white shadow-[0_0_20px_rgba(147,51,234,0.5)] hover:shadow-[0_0_30px_rgba(147,51,234,0.8)] hover:scale-105 transition-all duration-300 border border-white/10"
            >
              {buttons.primary.text}
            </Link>
            {/* Secondary Button */}
            <button className="px-8 py-4 rounded-lg font-bold text-white border border-white/20 hover:bg-white/10 backdrop-blur-sm transition-all">
              {buttons.secondary.text}
            </button>
          </div>
        </div>
      </div>
      
      {/* FLOATING CARDS */}
      <div className="hidden lg:flex absolute -bottom-24 left-0 w-full justify-center z-50 pointer-events-none">
        <div className="grid grid-cols-3 gap-6 pointer-events-auto max-w-4xl w-full px-6">
          {features.map((feature, index) => (
            <FeatureCard 
              key={feature.id}
              icon={feature.icon} 
              theme={themeColors[feature.theme]} // Mappa la stringa 'blue' all'oggetto stile
              title={feature.title} 
              desc={feature.desc} 
              delay={index * 100} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Sottocomponente FeatureCard (può restare nello stesso file o essere separato)
const FeatureCard = ({ icon, theme, title, desc, delay }) => {
    return (
        <div 
          className={`
            backdrop-blur-xl border border-white/10 rounded-2xl p-6 
            transform transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl
            bg-gray-900/90 shadow-[0_20px_40px_rgba(0,0,0,0.6)]
          `}
          style={{ animation: `fadeInUp 0.8s ease-out ${delay}ms forwards` }}
        >
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${theme.bg} opacity-20 pointer-events-none`}></div>
            <div className="relative z-10">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${theme.icon} ${theme.glow} text-white shadow-lg`}>
                    <i className={`fas fa-${icon} text-2xl`}></i>
                </div>
                <h3 className="text-xl font-orbitron font-bold mb-2 text-white tracking-wide">{title}</h3>
                <p className="text-gray-300 text-sm font-light leading-relaxed">{desc}</p>
            </div>
        </div>
    )
}

export default Hero;