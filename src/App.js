import React, { useState, useMemo } from 'react';
import productData from './data/products.json';
import { CATEGORIES } from './data/constants';
import Header from './components/Header';
import CategoryGrid from './components/CategoryGrid';
import BrandGrid from './components/BrandGrid';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);

  const isFiltered = searchTerm !== '' || selectedType !== null || selectedBrand !== null;

  const filteredProducts = useMemo(() => {
    return productData.filter(p => {
      const keywords = searchTerm.toLowerCase().split(' ').filter(k => k !== '');
      const matchesSearch = keywords.every(key =>
        p.name.toLowerCase().includes(key) ||
        (p.tags && p.tags.some(tag => tag.toLowerCase().includes(key)))
      );
      const matchesType = !selectedType || p.type === selectedType;
      const matchesBrand = !selectedBrand || p.brand === selectedBrand;

      return matchesSearch && matchesType && matchesBrand;
    });
  }, [searchTerm, selectedType, selectedBrand]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedType(null);
    setSelectedBrand(null);
  };

  return (
    <div className="app">
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} onLogoClick={resetFilters} />

      <main className="container">
        {!isFiltered ? (
          <>
            <div className="section-header">
              <h2>PRODUCTS</h2>
              <div className="section-line"></div>
            </div>
            <CategoryGrid onCategoryClick={setSelectedType} />

            <div className="section-header">
              <h2>BRANDS</h2>
              <div className="section-line"></div>
            </div>
            <BrandGrid onBrandClick={setSelectedBrand} />
          </>
        ) : (
          <ProductList
            products={filteredProducts}
            onBack={resetFilters}
            title={selectedType ? CATEGORIES.find(c => c.id === selectedType).name : (selectedBrand || "SEARCH RESULTS")}
          />
        )}
      </main>
    </div>
  );
}

export default App;