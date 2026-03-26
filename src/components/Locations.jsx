import React from 'react';

const Locations = () => {
  // DATI STATICI DELLE SEDI
  // Li definiamo qui perché servono solo a questo componente
  const locations = [
    {
      id: 'milano',
      city: 'Milano',
      type: 'Flagship Store',
      address: 'Via Torino, 22',
      phone: '+39 02 1234 5678',
      hours: 'Lun-Dom: 10:00 - 21:00',
      color: 'text-cyan-400',          // Colore Ciano
      border: 'hover:border-cyan-400',
      bgIcon: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/50'
    },
    {
      id: 'roma',
      city: 'Roma',
      type: 'Cyber Lounge',
      address: 'Via del Corso, 150',
      phone: '+39 06 8765 4321',
      hours: 'Lun-Dom: 09:30 - 22:00',
      color: 'text-purple-400',        // Colore Viola
      border: 'hover:border-purple-400',
      bgIcon: 'bg-purple-500/20 text-purple-400 border-purple-500/50'
    },
    {
      id: 'napoli',
      city: 'Napoli',
      type: 'Vape Station',
      address: 'Via Toledo, 34',
      phone: '+39 081 1122 3344',
      hours: 'Lun-Sab: 10:00 - 20:30',
      color: 'text-pink-400',          // Colore Rosa
      border: 'hover:border-pink-400',
      bgIcon: 'bg-pink-500/20 text-pink-400 border-pink-500/50'
    }
  ];

  return (
    <section className="py-24 bg-gray-900 border-t border-white/5 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-orbitron font-black mb-4">
            DOVE <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">TROVARCI</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">Vieni a provare i nuovi arrivi nei nostri store fisici.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {locations.map((loc) => (
            <div 
              key={loc.id} 
              className={`
                group bg-gray-800/50 rounded-2xl p-8 border border-white/10 
                ${loc.border} hover:shadow-[0_0_30px_rgba(0,0,0,0.3)] 
                transition-all duration-300 hover:-translate-y-2
              `}
            >
              <div className="flex items-center mb-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mr-4 border backdrop-blur-sm ${loc.bgIcon}`}>
                  <i className="fas fa-map-marker-alt text-2xl"></i>
                </div>
                <div>
                  <h3 className={`text-2xl font-orbitron font-bold ${loc.color}`}>{loc.city}</h3>
                  <p className="text-gray-400 text-sm font-semibold tracking-wider uppercase">{loc.type}</p>
                </div>
              </div>
              
              <div className="space-y-4 text-gray-300">
                <p className="flex items-start gap-3 group-hover:text-white transition-colors">
                    <i className={`fas fa-location-arrow mt-1 ${loc.color}`}></i>
                    {loc.address}
                </p>
                <p className="flex items-center gap-3 group-hover:text-white transition-colors">
                    <i className={`fas fa-phone ${loc.color}`}></i>
                    {loc.phone}
                </p>
                <p className="flex items-center gap-3 group-hover:text-white transition-colors">
                    <i className={`fas fa-clock ${loc.color}`}></i>
                    {loc.hours}
                </p>
              </div>

              {/* Bottone Indicazioni (Decorativo) */}
              <button className={`mt-8 w-full py-3 rounded-lg border border-white/10 text-gray-400 text-sm font-bold hover:bg-white/5 hover:text-white transition-all flex items-center justify-center gap-2 group-hover:border-white/20`}>
                  OTTIENI INDICAZIONI <i className="fas fa-external-link-alt"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations;