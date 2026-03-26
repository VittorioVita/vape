import React, { useState, useContext, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

// --- DATABASE UNIVERSALE (Atomizzatori + Box Mod) ---
const productsDB = [
  // --- ATOMIZZATORI (ID 1xx) ---
  {
    id: 101,
    category: 'atomizer',
    brand: 'Vaporesso',
    name: 'iTank 2 Atomizer',
    price: 29.90,
    originalPrice: 34.90,
    rating: 4.8,
    reviews: 85,
    images: ['https://storage.googleapis.com/uxpilot-auth.appspot.com/380765450c-2b384c0f39795ad063ad.png'],
    description: "Il nuovo iTank 2 di Vaporesso migliora il sistema di flusso d'aria e il meccanismo di riempimento. Progettato per un DTL puro.",
    colors: [{ name: 'Black', hex: '#000000' }, { name: 'Silver', hex: '#e5e7eb' }],
    specs: { diameter: '24.5mm', capacity: '8ml', airflow: 'Bottom Adjustable', coils: 'GTi Series' },
    boxContent: ['1x iTank 2', '1x Coil GTi 0.2ohm', '1x Vetro Ricambio']
  },
  {
    id: 102,
    category: 'atomizer',
    brand: 'Geekvape',
    name: 'Zeus Sub-Ohm SE',
    price: 33.90,
    originalPrice: 39.90,
    rating: 4.6,
    reviews: 124,
    images: ['https://storage.googleapis.com/uxpilot-auth.appspot.com/8d865f0b56-d4f72be7b9235dab41b9.png'],
    description: "Il leggendario Zeus Sub-Ohm Tank ritorna in versione SE con Child Safety Lock. Flusso d'aria superiore a prova di perdite.",
    colors: [{ name: 'Black', hex: '#000000' }, { name: 'Blue', hex: '#2563eb' }],
    specs: { diameter: '26mm', capacity: '5.5ml', airflow: 'Top Leakproof', coils: 'Z Series' },
    boxContent: ['1x Zeus SE Tank', '1x Coil Z 0.15ohm XM', '1x Spare Parts']
  },
  // ... (Puoi aggiungere gli altri atomizzatori qui) ...

  // --- BOX MOD (ID 3xx) - AGGIUNTE ORA ---
  {
    id: 301,
    category: 'box',
    brand: 'GeekVape',
    name: 'Aegis Legend 2',
    price: 89.99,
    originalPrice: 109.99,
    rating: 4.8,
    reviews: 24,
    images: ['https://storage.googleapis.com/uxpilot-auth.appspot.com/a53c012c05-8a2f86f3f77e7033aebe.png'],
    description: "Box mod resistente con doppia batteria 18650, certificazione IP68 e chip AS-400 per prestazioni eccezionali.",
    colors: [{ name: 'Classic Black', hex: '#1f2937' }, { name: 'Red', hex: '#dc2626' }],
    specs: { power: '5-200W', battery: '2x 18650 (Non incluse)', screen: '1.08 TFT', protection: 'IP68' },
    boxContent: ['1x Aegis Legend 2 Mod', '1x Cavo USB-C', '1x Manuale']
  },
  {
    id: 302,
    category: 'box',
    brand: 'Vaporesso',
    name: 'Gen 200',
    price: 65.99,
    originalPrice: null,
    rating: 4.6,
    reviews: 18,
    images: ['https://storage.googleapis.com/uxpilot-auth.appspot.com/2833a5c47c-ba18fb1459ef18ddaa30.png'],
    description: "La mod a doppia batteria più leggera e compatta sul mercato. Chip AXON per una gestione della potenza ultra-reattiva.",
    colors: [{ name: 'Dark Black', hex: '#000000' }, { name: 'Silver', hex: '#d1d5db' }],
    specs: { power: '5-220W', battery: '2x 18650', weight: '76g', chip: 'AXON' },
    boxContent: ['1x Gen 200 Mod', '1x Cavo USB-C', '1x Garanzia']
  },
  {
    id: 303,
    category: 'box',
    brand: 'SMOK',
    name: 'Morph 219',
    price: 79.99,
    originalPrice: 85.00,
    rating: 4.5,
    reviews: 32,
    images: ['https://storage.googleapis.com/uxpilot-auth.appspot.com/b37707ea28-be413b78bbd0d751cbea.png'],
    description: "Schermo Touch Screen HD da 1.9 pollici e tempo di accensione rapidissimo (0.001s).",
    colors: [{ name: 'Black Red', hex: '#7f1d1d' }, { name: 'Prism Blue', hex: '#1e3a8a' }],
    specs: { power: '1-219W', battery: '2x 18650', screen: '1.9 Touch', material: 'Zinc Alloy' },
    boxContent: ['1x Morph 219 Mod', '1x Cavo USB', '1x Manuale']
  },
  {
    id: 304,
    category: 'box',
    brand: 'VooPoo',
    name: 'Drag 4',
    price: 55.99,
    rating: 4.7,
    reviews: 16,
    images: ['https://storage.googleapis.com/uxpilot-auth.appspot.com/4eac930caf-d055d122ebf6a1e4d395.png'],
    description: "Quarta generazione della leggendaria serie Drag. Design con legno e resina, modalità ECO per risparmio batteria.",
    colors: [{ name: 'Wood', hex: '#78350f' }, { name: 'Gunmetal', hex: '#374151' }],
    specs: { power: '5-177W', battery: '2x 18650', chip: 'GENE.TT 2.0', charging: '5V/3A' },
    boxContent: ['1x Drag 4 Device', '1x Cavo USB-C', '1x Manuale']
  },
  {
    id: 305,
    category: 'box',
    brand: 'Lost Vape',
    name: 'Centaurus',
    price: 159.99,
    rating: 4.9,
    reviews: 8,
    images: ['https://storage.googleapis.com/uxpilot-auth.appspot.com/65dff53cb9-a2b29192a4fb1c537253.png'],
    description: "Lusso e prestazioni. Chipset Quest 2.0 Pro stabile ed efficiente. Pannelli intercambiabili.",
    colors: [{ name: 'Carbon Fiber', hex: '#171717' }, { name: 'Gold', hex: '#facc15' }],
    specs: { power: '5-200W', battery: '2x 18650', material: 'Stainless Steel', tc: 'Yes' },
    boxContent: ['1x Centaurus Mod', '1x Adattatore USB', '1x User Guide']
  },
  {
    id: 306,
    category: 'box',
    brand: 'GeekVape',
    name: 'L200 Aegis',
    price: 72.99,
    rating: 4.6,
    reviews: 21,
    images: ['https://storage.googleapis.com/uxpilot-auth.appspot.com/ac112e21c8-d0ca6716f10a27506d53.png'],
    description: "Più piccola e leggera della versione precedente. Tecnologia Tri-proof di seconda generazione.",
    colors: [{ name: 'Silver', hex: '#d4d4d8' }, { name: 'Grey', hex: '#52525b' }],
    specs: { power: '5-200W', battery: '2x 18650', screen: '1.08 Full Screen', ip: 'IP68' },
    boxContent: ['1x L200 Mod', '1x Cavo ricarica', '1x Manuale']
  }
];

const ProductDetailPage = () => {
  const { id } = useParams();
  const { dispatch } = useContext(ShopContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('specs');

  useEffect(() => {
    // Cerchiamo l'ID nel database (sia atom che box)
    const foundProduct = productsDB.find(p => p.id === parseInt(id));
    
    if (foundProduct) {
      setProduct(foundProduct);
      if (foundProduct.colors && foundProduct.colors.length > 0) {
        setSelectedColor(foundProduct.colors[0]);
      }
    }
    setLoading(false);
  }, [id]);

  const handleIncrement = () => setQty(prev => prev + 1);
  const handleDecrement = () => setQty(prev => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    if (!product) return;
    dispatch({
      type: 'ADD_TO_CART',
      payload: { 
        ...product, 
        id: `${product.id}-${selectedColor ? selectedColor.name : 'def'}`, 
        selectedColor: selectedColor ? selectedColor.name : 'Standard',
        qty 
      }
    });
    setQty(1);
  };

  if (loading) return <div className="min-h-screen bg-gray-950 pt-32 text-center text-white">Caricamento...</div>;
  
  if (!product) return (
    <div className="min-h-screen bg-gray-950 pt-32 text-center text-white flex flex-col items-center justify-center">
        <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mb-6">
            <i className="fas fa-search text-3xl text-gray-500"></i>
        </div>
        <h2 className="text-3xl font-orbitron text-white mb-2">Prodotto Non Trovato</h2>
        <p className="text-gray-400 mb-8">L'articolo con ID #{id} non sembra esistere nel catalogo.</p>
        <div className="flex gap-4">
            <Link to="/prodotti/atomizzatori" className="bg-gray-800 px-6 py-3 rounded-lg font-bold hover:bg-gray-700 transition border border-white/10">Atomizzatori</Link>
            <Link to="/prodotti/box-mod" className="bg-cyber-blue px-6 py-3 rounded-lg font-bold text-white hover:bg-cyan-600 transition shadow-lg">Box Mod</Link>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white pt-24 pb-20 font-inter">
      
      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* BREADCRUMBS */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8 flex-wrap">
            <Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link>
            <i className="fas fa-chevron-right text-xs"></i>
            <Link to="/catalogo" className="hover:text-cyan-400 transition-colors">Catalogo</Link>
            <i className="fas fa-chevron-right text-xs"></i>
            
            {/* Breadcrumb dinamica in base alla categoria */}
            <Link to={product.category === 'box' ? '/prodotti/box-mod' : '/prodotti/atomizzatori'} className="hover:text-cyan-400 transition-colors">
                {product.category === 'box' ? 'Box Mod' : 'Atomizzatori'}
            </Link>
            
            <i className="fas fa-chevron-right text-xs"></i>
            <span className="text-white font-semibold truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* --- MAIN SECTION --- */}
        <div className="flex flex-col lg:flex-row gap-12 mb-16">
            
            {/* IMAGE */}
            <div className="w-full lg:w-1/2">
                <div className="relative h-[400px] md:h-[500px] bg-gray-900/50 rounded-3xl border border-white/10 flex items-center justify-center p-8 overflow-hidden group">
                    {product.originalPrice && (
                        <div className="absolute top-6 left-6 z-20">
                             <span className="bg-purple-600 text-white px-3 py-1 rounded-lg text-xs font-bold shadow-lg">OFFERTA</span>
                        </div>
                    )}
                    <img src={product.images[0]} alt={product.name} className="relative z-10 w-full h-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-transparent opacity-50 rounded-3xl"></div>
                </div>
            </div>

            {/* INFO */}
            <div className="w-full lg:w-1/2 flex flex-col">
                <div className="mb-6">
                    <h3 className="text-cyan-400 font-bold tracking-wider uppercase mb-2 flex items-center gap-2">
                        <i className="fas fa-check-circle"></i> {product.brand}
                    </h3>
                    <h1 className="text-4xl md:text-5xl font-orbitron font-black text-white leading-tight mb-4">
                        {product.name}
                    </h1>
                    <div className="flex items-center gap-4 text-sm">
                         <div className="flex text-yellow-400">
                             <i className="fas fa-star"></i><span className="ml-1 font-bold text-white">{product.rating}</span>
                         </div>
                         <span className="text-gray-400">{product.reviews} Recensioni</span>
                    </div>
                </div>

                <div className="flex items-end gap-4 mb-8 pb-8 border-b border-white/10">
                    <span className="text-5xl font-bold text-white">€{product.price.toFixed(2)}</span>
                    {product.originalPrice && <span className="text-xl text-gray-500 line-through mb-2">€{product.originalPrice.toFixed(2)}</span>}
                </div>

                <div className="space-y-8 mb-10">
                    {selectedColor && (
                        <div>
                            <span className="block text-sm font-bold text-gray-300 mb-3">COLORE: <span className="text-white">{selectedColor.name}</span></span>
                            <div className="flex flex-wrap gap-3">
                                {product.colors.map((color) => (
                                    <button
                                        key={color.name}
                                        onClick={() => setSelectedColor(color)}
                                        className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all relative ${selectedColor.name === color.name ? 'border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)] scale-110' : 'border-gray-700 hover:border-gray-500'}`}
                                    >
                                        <span className="w-8 h-8 rounded-full shadow-inner" style={{ background: color.hex }}></span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Tech Badges (Dinamici in base alle specifiche presenti) */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                         {product.specs.power && <TechBadge icon="bolt" label={product.specs.power} />}
                         {product.specs.battery && <TechBadge icon="battery-full" label={product.specs.battery.split(' ')[0] + ' Batt'} />}
                         {product.specs.diameter && <TechBadge icon="ruler-combined" label={product.specs.diameter} />}
                         {product.specs.capacity && <TechBadge icon="tint" label={product.specs.capacity} />}
                         {product.specs.airflow && <TechBadge icon="wind" label="Airflow" />}
                    </div>

                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex items-center bg-gray-900 border border-white/10 rounded-xl h-14 w-full md:w-auto">
                            <button onClick={handleDecrement} className="px-5 h-full hover:bg-white/5 text-gray-400 hover:text-white transition"><i className="fas fa-minus"></i></button>
                            <span className="w-12 text-center font-bold text-lg">{qty}</span>
                            <button onClick={handleIncrement} className="px-5 h-full hover:bg-white/5 text-gray-400 hover:text-white transition"><i className="fas fa-plus"></i></button>
                        </div>
                        <button onClick={handleAddToCart} className="flex-1 h-14 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl font-bold text-lg text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                            <i className="fas fa-shopping-bag"></i> AGGIUNGI AL CARRELLO
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {/* --- TABS --- */}
        <div className="max-w-4xl mx-auto">
            <div className="flex border-b border-white/10 mb-8 overflow-x-auto">
                <TabButton active={activeTab === 'desc'} onClick={() => setActiveTab('desc')} label="Descrizione" />
                <TabButton active={activeTab === 'specs'} onClick={() => setActiveTab('specs')} label="Scheda Tecnica" />
                <TabButton active={activeTab === 'box'} onClick={() => setActiveTab('box')} label="Contenuto" />
            </div>

            <div className="bg-gray-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm min-h-[250px]">
                {activeTab === 'specs' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                        {Object.entries(product.specs).map(([key, value]) => (
                            <div key={key} className="flex justify-between items-center border-b border-white/5 pb-2">
                                <span className="text-gray-400 font-medium capitalize">{key}</span>
                                <span className="text-white font-bold">{value}</span>
                            </div>
                        ))}
                    </div>
                )}
                {activeTab === 'desc' && <p className="text-gray-300 leading-relaxed">{product.description}</p>}
                {activeTab === 'box' && (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {product.boxContent.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-3 text-gray-300 bg-black/20 p-3 rounded-lg border border-white/5">
                                <i className="fas fa-check text-cyan-500"></i>{item}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>

      </div>
    </div>
  );
};

const TechBadge = ({ icon, label }) => (
    <div className="flex flex-col items-center justify-center bg-gray-900 border border-white/10 rounded-lg py-3 hover:border-cyan-500/50 transition-colors group">
        <i className={`fas fa-${icon} text-gray-500 group-hover:text-cyan-400 text-lg mb-1 transition-colors`}></i>
        <span className="text-xs font-bold text-gray-300 group-hover:text-white truncate w-full text-center px-1">{label}</span>
    </div>
);

const TabButton = ({ active, onClick, label }) => (
    <button onClick={onClick} className={`px-8 py-4 font-orbitron font-bold text-sm tracking-wide transition-all relative ${active ? 'text-cyan-400' : 'text-gray-500 hover:text-white'}`}>
        {label}
        {active && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-blue-600 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>}
    </button>
);

export default ProductDetailPage;