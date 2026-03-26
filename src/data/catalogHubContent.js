
import atomizersImg from '../assets/img/atomizers.png'; 
import boxModImg from '../assets/img/SBox.jpg';
import liquidsImg from '../assets/img/liquidi.jpg';
import coilsImg from '../assets/img/CoilsImg.jpeg'; 
import starterKitImg from '../assets/img/starterKitImg.jpg'; 

export const catalogHubContent = {
  header: {
    title: "ESPLORA IL",
    titleHighlight: "CATALOGO",
    subtitle: "Scegli la tua categoria"
  },

  // Sezione 1: Hardware
  hardware: [
    {
      id: 'atomizers',
      title: "Atomizzatori",
      link: "/prodotti/atomizzatori",
      image: atomizersImg, 
      icon: "bullseye",
      theme: "cyan", 
      details: [
        {
          title: "Rigenerabili (RBA)",
          items: ["Tank MTL (Guancia)", "Tank DTL (Polmone)"]
        },
        {
          title: "Non Rigenerabili",
          items: ["Tank MTL (Stock)", "Tank DTL (Stock)"]
        }
      ]
    },
    {
      id: 'boxmods',
      title: "Box Mod",
      link: "/prodotti/box-mod",
      image: boxModImg, 
      icon: "microchip",
      theme: "purple",
      details: [
        {
          title: "Tipologia",
          customContent: [
            { label: "Single Battery", desc: "Compatte e leggere" },
            { label: "Dual Battery", desc: "Potenza massima" }
          ]
        }
      ]
    }
  ],

  // Sezione 2: Liquidi
  liquids: {
    main: {
      title: "E-Liquids",
      link: "/liquidi",
      image: liquidsImg, 
      icon: "flask",
      theme: "pink"
    },
    subCategories: [
      {
        id: '10ml',
        label: "10ml",
        subLabel: "Liquidi Pronti",
        desc: "Con Nicotina",
        link: "/liquidi/10ml",
        theme: "pink"
      },
      {
        id: '60ml',
        label: "60ml",
        subLabel: "Scomposti",
        desc: "Aroma 20ml",
        link: "/liquidi/60ml",
        theme: "rose"
      },
      {
        id: '30ml',
        label: "30ml",
        subLabel: "Mini Shot",
        desc: "Aroma 10ml",
        link: "/liquidi/30ml",
        theme: "yellow"
      }
    ]
  },

  // Sezione 3: Accessori e Kit
  others: {
    coils: {
      title: "Resistenze",
      link: "/resistenze",
      image: coilsImg, 
      icon: "wave-square",
      desc: "Seleziona per marca: Geekvape, VooPoo, Aspire...",
      theme: "emerald"
    },
    starterKits: {
      title: "Starter Kits",
      link: "/starter-kits",
      image: starterKitImg 
    }
  }
};