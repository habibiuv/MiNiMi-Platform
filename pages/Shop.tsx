
import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { ProductCard } from './Home';

const ShopPage: React.FC = () => {
  const categories = ['All', 'Ceramics', 'Furniture', 'Fabric', 'Decor'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="p-6 bg-white min-h-screen">
      <h2 className="text-2xl font-bold serif text-black mb-8">Collections</h2>
      
      {/* Category Tabs */}
      <div className="flex gap-3 overflow-x-auto pb-6 -mx-6 px-6 no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
              activeCategory === cat 
                ? 'bg-black text-white border-black shadow-md' 
                : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 pt-2">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ShopPage;
