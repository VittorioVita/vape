import React from 'react';
import { Link } from 'react-router-dom';

// --- IMMAGINI LOCALI ---
import mtlImage from '../../assets/img/vaporart-bubble.jpg'; 
import dtlImage from '../../assets/img/DTL.jpg';
import dtlKit from  '../../assets/img/Nautilus.jpg'
import podBank from '../../assets/img/vaporart-bubble.jpg';
import pod from '../../assets/img/PodNoBank.jpg';

// --- COMPONENTE CARD VISUALE ---
const VisualNavCard = ({ title, subtitle, image, link, accentColor }) => {
  const glowMap = {
    cyan: 'hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:border-cyan-500',
    green: 'hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:border-green-500',
    purple: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:border-purple-500',
    orange: 'hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] hover:border-orange-500',
    blue: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:border-blue-500',
  };

  const textMap = {
    cyan: 'text-cyan-400',
    green: 'text-green-400',
    purple: 'text-purple-400',
    orange: 'text-orange-400',
    blue: 'text-blue-400',
  };

  return (
    <Link 
      to={link} 
      className={`group relative h-[400px] w-full overflow-hidden rounded-3xl border border-white/10 bg-gray-900 transition-all duration-500 ${glowMap[accentColor] || glowMap.cyan}`}
    >
      {/* Immagine di Sfondo con Zoom */}
      <div className="absolute inset-0">
        <img 
          src={image} 
          alt={title} 
          className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110" 
        />
        {/* Gradiente Scuro per leggibilità */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/60 to-transparent"></div>
      </div>

      {/* Contenuto Testuale */}
      <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col items-start justify-end h-full">
        <div className={`text-sm font-bold uppercase tracking-widest mb-2 ${textMap[accentColor]} opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0`}>
          Esplora Categoria
        </div>
        <h3 className="text-3xl md:text-4xl font-orbitron font-black text-white mb-3 leading-tight">
          {title}
        </h3>
        <p className="text-gray-300 text-lg max-w-md group-hover:text-white transition-colors">
          {subtitle}
        </p>
        
        {/* Freccia */}
        <div className={`mt-6 flex items-center gap-3 font-bold ${textMap[accentColor]}`}>
          SCOPRI <i className="fas fa-arrow-right transform group-hover:translate-x-2 transition-transform"></i>
        </div>
      </div>
    </Link>
  );
};

// --- HEADER CONDIVISO ---
const NavigationHeader = ({ title, highlight, subtitle, backLink }) => (
  <div className="text-center mb-12 animate-fade-in-up">
    {backLink && (
       <Link to={backLink} className="inline-flex items-center gap-2 text-gray-500 hover:text-white mb-6 transition-colors uppercase text-xs font-bold tracking-widest">
         <i className="fas fa-arrow-left"></i> Torna Indietro
       </Link>
    )}
    <h1 className="text-4xl md:text-6xl font-orbitron font-black text-white mb-4">
      {title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">{highlight}</span>
    </h1>
    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
      {subtitle}
    </p>
  </div>
);


// --- 1. LIVELLO MAIN: MTL vs RDL ---
export const StarterKitsHub = () => {
  return (
    <main className="min-h-screen bg-gray-950 pt-28 pb-20 container mx-auto px-4">
      <NavigationHeader 
        title="SCEGLI IL TUO" 
        highlight="STILE" 
        subtitle="Il primo passo fondamentale: preferisci un tiro chiuso come una sigaretta o grandi nuvole di vapore?" 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <VisualNavCard 
          title="GUANCIA (MTL)" 
          subtitle="Tiro contrastato, resa aromatica fedele. Ideale per smettere di fumare." 
          image={mtlImage} // <--- TUA FOTO: starter-kit.png
          link="/starter-kits/mtl" 
          accentColor="cyan"
        />
        <VisualNavCard 
          title="POLMONE (RDL)" 
          subtitle="Tiro aperto, grandi nuvole e alta potenza. Per chi cerca performance." 
          image={dtlImage} // <--- TUA FOTO: box-mod.png
          link="/starter-kits/list/rdl" 
          accentColor="orange"
        />
      </div>
    </main>
  );
};

// --- 2. LIVELLO MTL: MOD vs POD ---
export const StarterKitsMtlHub = () => {
  return (
    <main className="min-h-screen bg-gray-950 pt-28 pb-20 container mx-auto px-4">
      <NavigationHeader 
        title="TIRO DI" 
        highlight="GUANCIA" 
        subtitle="Hai scelto il tiro MTL. Ora scegli il formato del dispositivo."
        backLink="/starter-kits"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <VisualNavCard 
          title="POD MOD" 
          subtitle="Compatte, leggere, spesso automatiche. Manutenzione minima." 
          image={mtlImage} // <--- TUA FOTO: starter-kit.png
          link="/starter-kits/mtl/pod" 
          accentColor="purple"
        />
        <VisualNavCard 
          title="BOX MOD KIT" 
          subtitle="Atomizzatore + Batteria. Più autonomia e regolazioni." 
          image={dtlKit} // <--- TUA FOTO: box-mod.png (Perché è una box)
          link="/starter-kits/list/mtl-mod" 
          accentColor="blue"
        />
      </div>
    </main>
  );
};

// --- 3. LIVELLO POD: POWERBANK vs STANDARD ---
export const StarterKitsPodHub = () => {
  return (
    <main className="min-h-screen bg-gray-950 pt-28 pb-20 container mx-auto px-4">
       <NavigationHeader 
        title="CATEGORIA" 
        highlight="POD" 
        subtitle="Ultimo passo: quanto è importante per te l'autonomia?"
        backLink="/starter-kits/mtl"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <VisualNavCard 
          title="CON POWERBANK" 
          subtitle="Kit con custodia di ricarica portatile inclusa." 
          image={podBank} 
          link="/starter-kits/list/mtl-pod-powerbank" 
          accentColor="orange"
        />
        <VisualNavCard 
          title="POD STANDARD" 
          subtitle="La classica 'Pennetta'. Ricarica via cavo USB-C." 
          image={pod} 
          link="/starter-kits/list/mtl-pod-standard" 
          accentColor="green"
        />
      </div>
    </main>
  );
};