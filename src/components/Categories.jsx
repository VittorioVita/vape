import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

const Categories = () => {
  const { categories } = useContext(ShopContext);

  return (
    <section className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-orbitron font-bold mb-4 bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">
            Categorie Prodotti
          </h2>
          <p className="text-gray-400 text-lg">Esplora la nostra vasta gamma</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              className={`bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-8 text-center hover:bg-gradient-to-br ${cat.gradient} transition-all cursor-pointer group`}
            >
              <div className={`w-20 h-20 ${cat.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                <i className={`${cat.icon} text-white text-2xl`}></i>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{cat.name}</h3>
              <p className="text-gray-400 text-sm">{cat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;