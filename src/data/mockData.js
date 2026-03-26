//Haardware singolo
import zeusX from '../assets/img/zeusX.jpg'; 
import zlideTop from '../assets/img/zlideTop.jpeg'; 
import legend2 from '../assets/img/aegisLegend.jpg'; 
import gen200 from '../assets/img/gen200B.jpeg'; 
import morph from '../assets/img/morph219B.jpg'; 
import drag4 from '../assets/img/drag4b.jpg'; 
import centaurus from '../assets/img/centaurusB.jpg'; 
import l200 from '../assets/img/l200B.jpg'; 


//Liquidi

//10ml
import shinobi from '../assets/img/shinobi10ml.jpg'; 
import mexico from '../assets/img/mexico10ml.png'; 
//30ml
import redastaire from '../assets/img/reasteir30ml.jpg'; 
import Heisenberg from '../assets/img/heisenberg30-ml.jpg'; 
//60ml
import round from '../assets/img/round60ml.jpg'; 
import double from '../assets/img/doublewhite60ml.jpg'; 


//starter DL e MTL

//podMOd pb e no pb
import vilter from '../assets/img/vilterProKit.jpg';
import wenax from '../assets/img/wenaxm1.jpg';

//boxmod
//MTL
import coolfire from '../assets/img/coolfirez60BM.jpg';
//DL
import target from '../assets/img/target200kiy.jpg';




export const atomizersData = [
  { 
    id: 201, 
    brand: 'GeekVape', 
    name: 'Zeus X RTA', 
    price: 29.99, 
    rating: 4.8, 
    reviewsCount: 45,
    type: 'atomizer',
    tech: 'rba', // Rigenerabile
    image: zeusX, 
    badge: { text: 'BEST SELLER', color: 'bg-amber-500' },
    
    // VARIANTI COLORE
    colors: [
      { name: 'Black', class: 'bg-gray-900' },
      { name: 'Gunmetal', class: 'bg-gray-600' },
      { name: 'Rainbow', class: 'bg-gradient-to-r from-green-400 to-purple-500' },
      { name: 'Blue', class: 'bg-blue-600' }
    ],

    // TABELLA SPECIFICHE (Appare nella MasterPage)
    specs: {
      'Diametro': '25mm',
      'Capacità': '4.5ml (Bubble Glass)',
      'Deck': 'Postless Dual Coil',
      'Airflow': 'Top Airflow (Antiperdita)',
      'Attacco': '510'
    },

    // LISTA CARATTERISTICHE
    features: [
      "Sistema flusso d'aria dall'alto anti-perdita",
      "Camera interna rimovibile per facile pulizia",
      "Deck postless facile da rigenerare",
      "Compatibile con Drip Tip 810"
    ],
    
    description: "Lo Zeus X RTA è l'edizione finale della serie Zeus. Progettato per gli appassionati di rigenerabili..."
  },
  { 
    id: 202, 
    brand: 'Innokin', 
    name: 'Zlide Top', 
    price: 24.90, 
    rating: 4.6,
    reviewsCount: 12,
    type: 'atomizer',
    tech: 'stock', // Testine prefatte
    image: zlideTop, 
    badge: { text: 'MTL', color: 'bg-blue-500' },
    
    colors: [
      { name: 'Stainless Steel', class: 'bg-gray-300' },
      { name: 'Black', class: 'bg-gray-900' }
    ],
    
    specs: {
      'Diametro': '24mm',
      'Capacità': '3ml / 4.5ml',
      'Coil': 'Serie Z-Coil',
      'Tiro': 'MTL / RDL'
    },
    
    features: ["Top Airflow", "Ricarica dall'alto scorrevole", "Vetro pyrex rinforzato"],
    description: "L'atomizzatore perfetto per il tiro di guancia, pulito e affidabile."
  }
];


export const boxModsData = [
{ 
  id: 301, 
  brand: 'GeekVape', 
  name: 'Aegis Legend 2', 
  price: 89.99, 
  rating: 4.8, 
  reviewsCount: 24,
  format: 'boxmod', // Utile per logiche interne
  
  // Immagini multiple per la galleria
  images: [
   legend2,
   legend2
  ],

  // Varianti Colore (Oggetti con nome e classe CSS)
  colors: [
    { name: 'Classic Black', class: 'bg-gray-800' },
    { name: 'Red', class: 'bg-red-600' },
    { name: 'Blue', class: 'bg-blue-600' }
  ],

  // Specifiche Tecniche (Tabella)
  specs: {
    'Dimensioni': '140 x 54 x 29mm',
    'Batteria': 'Dual 18650 (Non incluse)',
    'Potenza Max': '200W',
    'Attacco': '510',
    'Display': '1.08" TFT Color'
  },

  // Caratteristiche (Elenco puntato con spunte)
  features: [
    "Certificazione IP68 (Waterproof, Shockproof)",
    "Chip AS-400 di nuova generazione",
    "A-Lock (Blocco fisico laterale)",
    "Ricarica rapida USB-C"
  ],

  description: "La leggenda ritorna. Più piccola e leggera della precedente..."
},
  { 
    id: 302, 
    brand: 'Vaporesso', 
    name: 'Gen 200', 
    price: 65.99, 
    rating: 4.6, 
    tech: 'Single Battery',
    type: 'Box Mod',
    batteryType: 'single',
    image: gen200, 
    badge: { text: '-10%', color: 'bg-pink-600' } 
  },
  { 
    id: 303, 
    brand: 'SMOK', 
    name: 'Morph 219', 
    price: 79.99, 
    rating: 4.5, 
    tech: 'Dual Battery',
    type: 'Box Mod',
    batteryType: 'dual',
    image: morph, 
    badge: { text: 'Touch', color: 'bg-blue-600' }
  },
  { 
    id: 304, 
    brand: 'VooPoo', 
    name: 'Drag 4', 
    price: 55.99, 
    rating: 4.7, 
    tech: 'Single Battery',
    type: 'Box Mod',
    batteryType: 'single',
    image: drag4, 
    badge: { text: 'Legno', color: 'bg-amber-700' }
  },
  { 
    id: 305, 
    brand: 'Lost Vape', 
    name: 'Centaurus', 
    price: 159.99, 
    rating: 4.9, 
    tech: 'Dual Battery',
    type: 'High End',
    batteryType: 'dual',
    image: centaurus, 
    badge: { text: 'DNA Chip', color: 'bg-red-600' }
  },
  { 
    id: 306, 
    brand: 'GeekVape', 
    name: 'L200 Aegis', 
    price: 72.99, 
    rating: 4.6, 
    tech: 'Single Battery',
    type: 'Box Mod',
    batteryType: 'single',
    image: l200, 
    badge: null 
  }
];


export const liquidsData = [
  // FORMATO 10ml
  {
    id: 401,
    brand: 'VaporArt',
    name: 'Shinobi',
    price: 6.50,
    rating: 4.8,
    type: 'liquid',
    format: '10ml', // Fondamentale per la LiquidsPage
    image: shinobi,
    nicotine: [0, 3, 6, 9, 14, 18], // Opzioni nicotina
    description: "Il gusto delicato e fresco della papaya si fonde dolcemente con il fico d'india.",
    badge: { text: 'BEST SELLER', color: 'bg-yellow-500' }
  },
  {
    id: 402,
    brand: 'Dea Flavor',
    name: 'Mexico',
    price: 5.90,
    rating: 4.6,
    type: 'liquid',
    format: '10ml',
    image: mexico,
    nicotine: [0, 4, 9, 14],
    description: "Il liquido tabaccoso per eccellenza, morbido e vellutato.",
  },

  // FORMATO 30ml (Aromi concentrati o formati speciali)
  {
    id: 431, // ID univoco (diverso dalle resistenze!)
    brand: 'T-Juice',
    name: 'Red Astaire',
    price: 13.90,
    rating: 4.9,
    type: 'liquid',
    format: '30ml',
    image: redastaire,
    description: "L'aroma più famoso al mondo: bacche rosse, uva nera e un tocco di eucalipto.",
    badge: { text: 'ICONA', color: 'bg-red-600' }
  },
  {
    id: 432,
    brand: 'Vampire Vape',
    name: 'Heisenberg',
    price: 14.50,
    rating: 4.7,
    type: 'liquid',
    format: '30ml',
    image: Heisenberg,
    description: "Una ricetta segreta che unisce note fruttate a un fresco cristallo di mentolo."
  },

  // FORMATO 60ml (Mix & Vape)
  {
    id: 461,
    brand: 'Super Flavor',
    name: 'Round',
    price: 19.90,
    rating: 4.8,
    type: 'liquid',
    format: '60ml',
    image: round,
    description: "Gelato alla vaniglia con ribes nero. Creato da Danielino77.",
    badge: { text: 'CREMOSO', color: 'bg-amber-600' }
  },
  {
    id: 462,
    brand: 'Galactika',
    name: 'Double White',
    price: 21.00,
    rating: 4.9,
    type: 'liquid',
    format: '60ml',
    image: double,
    description: "Tabacco bianco, cioccolato bianco e mandorle. Un'esperienza paradisiaca."
  }
];
export const coilsData = [
  {
    id: 501,
    brand: 'GeekVape',
    name: 'Z Series Coils',
    price: 12.90,
    rating: 4.9,
    reviewsCount: 120,
    type: 'coil',
    image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/8a335fdd50-24826ebe1e887232b380.png',
    badge: { text: '5 PEZZI', color: 'bg-green-600' },
    
    // QUI USIAMO "OPTIONS" INVECE DI "COLORS" -> CREA IL MENU A TENDINA
    options: [
      { value: '0.2', label: '0.2Ω (70-80W)' },
      { value: '0.4', label: '0.4Ω (50-60W)' },
      { value: '0.15', label: '0.15Ω XM (70-85W)' }
    ],

    specs: {
      'Compatibilità': 'Zeus Sub-Ohm, Obelisk Tank',
      'Materiale': 'Mesh KA1',
      'Quantità': 'Pacco da 5 pezzi'
    },

    features: ["Tecnologia Mesh per sapore intenso", "Cotone organico giapponese", "Lunga durata"],
    description: "Resistenze di ricambio originali GeekVape serie Z. Progettate per il cloud chasing e la resa aromatica."
  },
  {
    id: 502,
    brand: 'VooPoo',
    name: 'PnP Coils',
    price: 14.50,
    rating: 4.7,
    type: 'coil',
    image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/c1f2739515-f9c2455b2f17e6525927.png',
    badge: null,

    options: [
      { value: 'vm1', label: 'VM1 0.3Ω (32-40W)' },
      { value: 'vm5', label: 'VM5 0.2Ω (40-60W)' },
      { value: 'vm6', label: 'VM6 0.15Ω (60-80W)' },
      { value: 'tm2', label: 'TM2 0.8Ω (12-18W)' }
    ],

    specs: {
      'Compatibilità': 'Drag S, Drag X, Vinci',
      'Tecnologia': 'PnP (Plug and Play)',
      'Quantità': 'Pacco da 5 pezzi'
    },
    features: ["Installazione a pressione senza filettatura", "Ampia varietà di ohm per ogni tiro"],
    description: "Le celebri coil PnP di VooPoo, compatibili con quasi tutti i dispositivi del marchio."
  }
];

// --- STARTER KITS ---
export const starterKitsData = [
  // --- MTL -> POD MOD -> CON POWERBANK ---
  {
    id: 801,
    brand: 'Aspire',
    name: 'Vilter Pro Kit',
    price: 34.90,
    rating: 4.7,
    type: 'kit', // Per la MasterPage
    
    // TAG PER FILTRI
    style: 'mtl',          // Guancia
    deviceType: 'pod',     // Pod Mod
    hasPowerbank: true,    // Ha il powerbank
    
    image: vilter,
    badge: { text: 'POWERBANK', color: 'bg-amber-600' },
    colors: [{name: 'Black', class: 'bg-black'}, {name: 'Gold', class: 'bg-yellow-600'}],
    specs: { 'Batteria Pen': '420mAh', 'Powerbank': '1600mAh', 'Tiro': 'Automatico' },
    description: "Il sistema definitivo con Powerbank magnetico per non rimanere mai senza carica."
  },

  // --- MTL -> POD MOD -> SENZA POWERBANK ---
  {
    id: 802,
    brand: 'GeekVape',
    name: 'Wenax M1',
    price: 14.90,
    rating: 4.9,
    type: 'kit',
    
    style: 'mtl',
    deviceType: 'pod',
    hasPowerbank: false,
    
    image:wenax,
    badge: { text: 'BEST SELLER', color: 'bg-green-600' },
    colors: [{name: 'Black', class: 'bg-black'}, {name: 'Blue', class: 'bg-blue-600'}],
    specs: { 'Batteria': '800mAh', 'Peso': '34g', 'Attivazione': 'Automatica' },
    description: "Leggerissima, forma a sigaro, resa aromatica incredibile."
  },

  // --- MTL -> BOX MOD (Atomizzatore + Box) ---
  {
    id: 803,
    brand: 'Innokin',
    name: 'Coolfire Z60',
    price: 54.90,
    rating: 4.8,
    type: 'kit',
    
    style: 'mtl',
    deviceType: 'mod', // Box Mod classica
    coolfire,
    specs: { 'Batteria': '2500mAh', 'Atom': 'Zlide Top', 'Watt': '60W' },
    description: "Kit completo per chi cerca autonomia e regolazione precisa."
  },

  // --- RDL/DTL (Polmone) ---
  {
    id: 804,
    brand: 'Vaporesso',
    name: 'Target 200'
    price: 69.90,
    rating: 4.7,
    type: 'kit',
    
    style: 'rdl', // Polmone
    
    image: target,
    badge: { text: 'DUAL BATTERY', color: 'bg-purple-600' },
    specs: { 'Batteria': '2x18650', 'Atom': 'iTank 2', 'Watt': '220W' },
    description: "Potenza pura per grandi nuvole di vapore."
  }
];

export const allProducts = [
  ...atomizersData,
  ...boxModsData, // Assicurati di avere questo array se lo usi
  ...starterKitsData,
  ...coilsData,
  ...liquidsData // <--- QUESTO È FONDAMENTALE!
];

// Helper function per trovare un prodotto
export const getProductById = (id) => {
    // Convertiamo l'id in numero per sicurezza
    const numericId = parseInt(id, 10); 
    return allProducts.find(p => p.id === numericId);
};