export const liquidsContent = {
  // Configurazione per la pagina HUB (LiquidsPage)
  hub: {
    title: "E-LIQUIDS",
    subtitle: "Esplora la nostra selezione completa divisa per formato.",
    sections: [
      { id: '10ml', title: "Liquidi Pronti 10ml", desc: "Pronti all'uso", link: "/liquidi/10ml", theme: "pink", icon: "flask" },
      { id: '30ml', title: "Mini Shot 30ml", desc: "Aroma 10ml", link: "/liquidi/30ml", theme: "yellow", icon: "vial" },
      { id: '60ml', title: "Scomposti 60ml", desc: "Aroma 20ml", link: "/liquidi/60ml", theme: "rose", icon: "prescription-bottle" }
    ]
  },
  // Configurazioni per le pagine specifiche
  pages: {
    '10ml': {
      title: "LIQUIDI 10ML",
      description: "Pronti da svapare, con o senza nicotina.",
      themeColor: "pink", // Usato per bordi, testi hover
      accentGradient: "from-pink-400 to-purple-600", // Usato per titolo
      icon: "flask"
    },
    '30ml': {
      title: "MINI SHOT 30ML",
      description: "Aroma concentrato in flacone da 30ml.",
      themeColor: "yellow",
      accentGradient: "from-yellow-400 to-orange-500",
      icon: "vial"
    },
    '60ml': {
      title: "SCOMPOSTI 60ML",
      description: "Aroma 20ml da diluire con base e nicotina.",
      themeColor: "rose",
      accentGradient: "from-rose-400 to-purple-500",
      icon: "prescription-bottle"
    }
  },
  filters: {
    flavors: {
      title: "Gusto",
      options: ['Tabaccoso', 'Cremoso', 'Fruttato', 'Mentolato']
    }
  }
};