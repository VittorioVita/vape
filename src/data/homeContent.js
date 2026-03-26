// 1. IMPORTIAMO LE IMMAGINI LOCALI
// Vite gestirà questi percorsi e li ottimizzerà nella build finale
import atomizersImg from '../assets/img/atomizers.png'; 
import BoxMod from '../assets/img/BoxMod.jpeg';
import liquidsImg from '../assets/img/liquidi.jpg';
import starterKitImg from '../assets/img/starterKitImg.jpg'; 
// Se hai un'immagine locale per la Hero, importala qui:
// import heroBg from '../assets/img/hero-bg.jpg';

export const homeContent = {
  hero: {
    title: "V-CLOUD",
    subtitle: "Il futuro del vaping è qui. Scopri la nostra collezione di sigarette elettroniche di ultima generazione.",
    // Se vuoi usare l'immagine locale, usa: backgroundImage: heroBg,
    backgroundImage: "https://storage.googleapis.com/uxpilot-auth.appspot.com/4c2709e9df-2314df2c86006dfc5fdf.png", 
    buttons: {
      primary: { text: "Esplora i Prodotti", link: "/catalogo" },
      secondary: { text: "Scopri di più", action: "scroll-down" }
    },
    features: [
      { 
        id: 1, 
        icon: "bolt", 
        theme: "blue", 
        title: "Tecnologia", 
        desc: "Chipset AI" 
      },
      { 
        id: 2, 
        icon: "shield-alt", 
        theme: "purple", 
        title: "Sicurezza", 
        desc: "Certificata ISO" 
      },
      { 
        id: 3, 
        icon: "rocket", 
        theme: "pink", 
        title: "Velocità", 
        desc: "Consegna Flash" 
      }
    ]
  },

  popularCategories: {
    title: "CATEGORIE",
    titleHighlight: "POPOLARI",
    linkText: "Vedi tutto il catalogo",
    linkUrl: "/catalogo",
    items: [
      {
        id: 1,
        title: "Starter Kits",
        subtitle: "Inizia il viaggio",
        image: starterKitImg, 
        colSpan: "md:col-span-2",
        colorTheme: "pink", 
        link: "/starter-kits"
      },
      {
        id: 2,
        title: "E-Liquids",
        subtitle: "Aromi Premium",
        image: liquidsImg, 
        colSpan: "md:col-span-1",
        colorTheme: "purple",
        link: "/liquidi"
      },
      {
        id: 3,
        title: "Box Mod",
        subtitle: "High Performance",
        image: BoxMod, 
        colSpan: "md:col-span-1",
        colorTheme: "emerald",
        link: "/prodotti/box-mod"
      },
      {
        id: 4,
        title: "Atomizzatori",
        subtitle: "Upgrade Setup",
        image: atomizersImg, 
        colSpan: "md:col-span-2",
        colorTheme: "cyan",
        link: "/prodotti/atomizzatori"
      }
    ]
  },

  featuredProducts: {
    title: "ULTIMI",
    titleHighlight: "ARRIVI",
    linkText: "Vedi tutti",
    linkUrl: "/catalogo",
    limit: 8
  },

  locations: {
    sectionTitle: "DOVE",
    sectionTitleHighlight: "SIAMO", 
    address: "Via dello Svapo, 123 - Roma",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2969.863193646764!2d12.496365!3d41.9027835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f61a15f013537%3A0x66f7771746200258!2sRoma%20RM!5e0!3m2!1sit!2sit!4v1620000000000!5m2!1sit!2sit", 
    hours: "Lun-Sab: 09:00 - 20:00"
  }
};