import React, { useState, useContext, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

// Dati simulati del prodotto
const coilData = {
  id: 501,
  name: 'Resistenze Premium Pro',
  price: 12.99,
  originalPrice: 15.99,
  rating: 4.8,
  reviewsCount: 124,
  description: "Le Resistenze Premium Pro sono progettate per offrire un'esperienza di vaping superiore con atomizzatori sub-ohm. Realizzate con materiali di alta qualità e tecnologia avanzata, garantiscono una produzione di vapore eccezionale e un sapore intenso e puro.",
  images: [
    "https://storage.googleapis.com/uxpilot-auth.appspot.com/8a335fdd50-24826ebe1e887232b380.png",
    "https://storage.googleapis.com/uxpilot-auth.appspot.com/36cfe18dae-41050da7960b500b250e.png", // Placeholder per altre viste
    "https://storage.googleapis.com/uxpilot-auth.appspot.com/c1f2739515-f9c2455b2f17e6525927.png",
    "https://storage.googleapis.com/uxpilot-auth.appspot.com/f340318297-cf3068771836aa1f814d.png"
  ],
  options: [
    { value: '0.15', label: '0.15Ω - 60-80W' },
    { value: '0.2', label: '0.2Ω - 45-65W' },
    { value: '0.4', label: '0.4Ω - 25-35W' },
    { value: '0.6', label: '0.6Ω - 20-25W' },
    { value: '1.0', label: '1.0Ω - 12-18W' }
  ],
  specs: [
    "Compatibili con i principali atomizzatori del mercato",
    "Durata superiore alla media",
    "Produzione di vapore ottimale",
    "Sapore puro e intenso"
  ],
  related: [
    { id: 601, name: 'Resistenze Mesh', desc: '0.2Ω - Pack da 5', price: 18.99, color: 'text-cyber-blue', bg: 'bg-cyber-blue', image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/ab71c0946e-2c0d0c911a290ef1402e.png' },
    { id: 602, name: 'Cotone Organico', desc: 'Premium Quality', price: 8.99, color: 'text-cyber-purple', bg: 'bg-cyber-purple', image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/51c01f92b9-608249a1dae87c8efe8f.png' },
    { id: 603, name: 'Filo Kanthal', desc: '24 AWG - 10m', price: 12.99, color: 'text-cyber-pink', bg: 'bg-cyber-pink', image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/ab9e1cc290-7aa6d3107dd00e913810.png' },
    { id: 604, name: 'Kit Attrezzi', desc: 'Set Completo', price: 24.99, color: 'text-neon-green', bg: 'bg-neon-green', image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/aa0a86633a-c9089bffe6b1db2a0d73.png' },
  ]
};

const CoilDetailPage = () => {
  const { id } = useParams();
  const { dispatch } = useContext(ShopContext);

  // Stati
  const [activeImage, setActiveImage] = useState(coilData.images[0]);
  const [selectedOhm, setSelectedOhm] = useState(coilData.options[1].value); // Default 0.2
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleQty = (amount) => {
    setQuantity(prev => Math.min(Math.max(1, prev + amount), 10));
  };

  const handleAddToCart = () => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        id: coilData.id,
        name: coilData.name,
        price: coilData.price,
        image: activeImage,
        variant: `${selectedOhm}Ω`, // Salviamo la resistenza scelta
        qty: quantity
      }
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <main className="pt-20 bg-gray-900 min-h-screen font-inter text-white">
      
      {/* Breadcrumb */}
      <section className="bg-gray-800 py-6">
        <div className="container mx-auto px-6">
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <Link to="/" className="hover:text-cyber-blue transition-colors">Home</Link>
            <i className="fas fa-chevron-right text-xs"></i>
            <Link to="/prodotti" className="hover:text-cyber-blue transition-colors">Prodotti</Link>
            <i className="fas fa-chevron-right text-xs"></i>
            <Link to="/prodotti/resistenze" className="hover:text-cyber-blue transition-colors">Resistenze</Link>
            <i className="fas fa-chevron-right text-xs"></i>
            <span className="text-cyber-blue font-semibold">{coilData.name}</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Gallery */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-8 border border-cyber-blue/30">
                <div className="h-96 overflow-hidden rounded-lg flex items-center justify-center">
                  <img src={activeImage} alt={coilData.name} className="w-full h-full object-cover transition-transform hover:scale-110 duration-500" />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-3 mt-4">
                {coilData.images.map((img, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`h-20 bg-gray-700 rounded-lg border cursor-pointer flex items-center justify-center overflow-hidden transition-colors ${activeImage === img ? 'border-cyber-blue ring-1 ring-cyber-blue' : 'border-gray-600 hover:border-cyber-blue'}`}
                  >
                    <img src={img} alt="thumb" className="h-full w-full object-cover opacity-80 hover:opacity-100" />
                  </div>
                ))}
              </div>
            </div>

            {/* Info Panel */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-orbitron font-bold mb-4 bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">
                  {coilData.name}
                </h1>
                <p className="text-gray-400 text-lg">Resistenze di alta qualità per atomizzatori sub-ohm</p>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-4">
                <div className="flex text-cyber-pink text-sm">
                   {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
                </div>
                <span className="text-gray-400">({coilData.reviewsCount} recensioni)</span>
              </div>

              {/* Controls Box */}
              <div className="bg-gradient-to-r from-cyber-blue/20 to-cyber-purple/20 rounded-lg p-6 border border-cyber-blue/30">
                <div className="grid grid-cols-2 gap-4">
                  {/* Ohm Selector */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Valore Resistenza (Ω)</label>
                    <div className="relative">
                        <select 
                            value={selectedOhm}
                            onChange={(e) => setSelectedOhm(e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyber-blue focus:outline-none appearance-none"
                        >
                            {coilData.options.map(opt => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
                            <i className="fas fa-chevron-down text-xs"></i>
                        </div>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Quantità</label>
                    <div className="flex items-center space-x-3">
                      <button onClick={() => handleQty(-1)} className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-cyber-blue transition-colors">
                        <i className="fas fa-minus"></i>
                      </button>
                      <span className="w-16 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-center text-white font-semibold">
                        {quantity}
                      </span>
                      <button onClick={() => handleQty(1)} className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-cyber-blue transition-colors">
                        <i className="fas fa-plus"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price & Add */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-cyber-blue">€{coilData.price}</span>
                  <span className="text-gray-400 line-through">€{coilData.originalPrice}</span>
                </div>
                
                <div className="flex space-x-4">
                  <button 
                    onClick={handleAddToCart}
                    className={`flex-1 px-8 py-4 rounded-lg font-semibold text-white neon-glow hover:shadow-lg transition-all flex items-center justify-center space-x-2 ${isAdded ? 'bg-green-600' : 'bg-gradient-to-r from-cyber-blue to-cyber-purple'}`}
                  >
                    {isAdded ? (
                        <>
                            <i className="fas fa-check"></i>
                            <span>Aggiunto!</span>
                        </>
                    ) : (
                        <>
                            <i className="fas fa-shopping-cart"></i>
                            <span>Aggiungi al Carrello</span>
                        </>
                    )}
                  </button>
                  <button className="w-14 h-14 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-cyber-pink transition-colors">
                    <i className="fas fa-heart"></i>
                  </button>
                </div>
              </div>

              {/* Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-700">
                <div className="text-center">
                  <i className="fas fa-shipping-fast text-cyber-blue text-2xl mb-2"></i>
                  <p className="text-sm text-gray-400">Spedizione 24h</p>
                </div>
                <div className="text-center">
                  <i className="fas fa-shield-alt text-cyber-purple text-2xl mb-2"></i>
                  <p className="text-sm text-gray-400">Garanzia 2 anni</p>
                </div>
                <div className="text-center">
                  <i className="fas fa-undo text-cyber-pink text-2xl mb-2"></i>
                  <p className="text-sm text-gray-400">Reso gratuito</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-12 bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex space-x-8 border-b border-gray-700 mb-8">
            {['description', 'specs', 'reviews'].map(tab => (
                <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 px-2 font-semibold capitalize transition-colors ${activeTab === tab ? 'text-cyber-blue border-b-2 border-cyber-blue' : 'text-gray-400 hover:text-white border-transparent'}`}
                >
                    {tab === 'description' ? 'Descrizione' : tab === 'specs' ? 'Specifiche' : 'Recensioni'}
                </button>
            ))}
          </div>

          <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-8 border border-cyber-blue/30 min-h-[200px]">
            {activeTab === 'description' && (
                <div className="animate-fade-in">
                    <h3 className="text-xl font-semibold mb-4 text-cyber-blue">Descrizione Prodotto</h3>
                    <p className="text-gray-300 leading-relaxed mb-4">{coilData.description}</p>
                    <ul className="space-y-2 text-gray-300">
                        {coilData.specs.map((item, i) => (
                            <li key={i} className="flex items-center"><i className="fas fa-check text-neon-green mr-3"></i>{item}</li>
                        ))}
                    </ul>
                </div>
            )}
            {activeTab === 'specs' && <div className="text-gray-300 animate-fade-in">Specifiche tecniche dettagliate...</div>}
            {activeTab === 'reviews' && <div className="text-gray-300 animate-fade-in">Nessuna recensione al momento.</div>}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-orbitron font-bold mb-8 text-center bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">
            Prodotti Correlati
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {coilData.related.map(prod => (
                <div key={prod.id} className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-6 border border-gray-600 hover:border-cyber-blue transition-all card-hover group">
                    <div className="h-48 bg-gray-600 rounded-lg mb-4 overflow-hidden relative">
                        <img src={prod.image} alt={prod.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="font-semibold mb-2">{prod.name}</h3>
                    <p className="text-gray-400 text-sm mb-3">{prod.desc}</p>
                    <div className="flex items-center justify-between">
                        <span className={`font-bold ${prod.color}`}>€{prod.price}</span>
                        <button className={`${prod.bg} px-3 py-1 rounded text-sm hover:opacity-80 transition-colors text-white`}>
                            <i className="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default CoilDetailPage;