import { useState, useMemo } from 'react';

// Questo hook gestisce TUTTA la logica di filtraggio e ordinamento
export const useProductFilters = (products, initialCategory = null) => {
  // Stati per i filtri
  const [filters, setFilters] = useState({
    category: initialCategory, // es. 'atomizers'
    subCategory: [], // es. ['mtl', 'dtl']
    brands: [],
    priceRange: [0, 200],
    inStock: false
  });

  const [sortBy, setSortBy] = useState('featured'); // 'price-asc', 'price-desc', 'newest'
  const [searchQuery, setSearchQuery] = useState('');

  // La logica "pesante" viene eseguita solo quando cambiano i dati o i filtri
  const filteredProducts = useMemo(() => {
    if (!products) return [];

    let result = [...products];

    // 1. Filtro Categoria Base (es. mostra solo atomizzatori)
    if (filters.category) {
      result = result.filter(p => p.category === filters.category);
    }

    // 2. Filtro Ricerca Testuale
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
    }

    // 3. Filtro Brand
    if (filters.brands.length > 0) {
      result = result.filter(p => filters.brands.includes(p.brand));
    }

    // 4. Filtro Prezzo
    result = result.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);

    // 5. Ordinamento
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
         // Assumendo che ci sia un campo date o id incrementale
        result.sort((a, b) => b.id - a.id); 
        break;
      default:
        break;
    }

    return result;
  }, [products, filters, sortBy, searchQuery]);

  // Funzioni Helper per aggiornare i filtri (da passare alla UI)
  const toggleBrand = (brand) => {
    setFilters(prev => ({
      ...prev,
      brands: prev.brands.includes(brand) 
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand]
    }));
  };

  const handlePriceChange = (min, max) => {
    setFilters(prev => ({ ...prev, priceRange: [min, max] }));
  };

  return {
    filteredProducts,
    totalProducts: filteredProducts.length,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    // Helpers specifici
    toggleBrand,
    handlePriceChange
  };
};