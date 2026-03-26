import React from 'react';

// Dati (Single Source of Truth)
import { homeContent } from '../data/homeContent';

// Componenti
import Hero from '../components/Hero';
import PopularCategories from '../components/PopularCategories';
import FeaturedProducts from '../components/FeaturedProducts'; 
import Locations from '../components/Locations';

const HomePage = () => {
  // Destrutturiamo l'oggetto principale per comodità
  const { hero,  popularCategories, locations } = homeContent;
  
  return (
    <div className="bg-gray-900 min-h-screen text-white font-inter">
    
      {/* 1. HERO SECTION */}
      {/* Passiamo le props singolarmente o tramite spread operator */}
      <Hero 
        title={hero.title}
        subtitle={hero.subtitle}
        bgImage={hero.backgroundImage} 
        buttons={hero.buttons}        
        features={hero.features}       
      />

      {/* 2. CATEGORIE POPOLARI (Bento Grid) */}
      <PopularCategories 
        title={popularCategories.title}
        titleHighlight={popularCategories.titleHighlight}
        linkText={popularCategories.linkText}
        linkUrl={popularCategories.linkUrl}
        // Qui passiamo l'array 'items' che ora contiene le immagini reali importate
        categories={popularCategories.items}
      />
      
      {/* 4. DOVE SIAMO */}
      <Locations 
        data={locations} 
      />
    
    </div>
  );
};

export default HomePage;