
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
    <div className="p-6">
      <h2 className="text-2xl font-bold serif mb-8">Collections</h2>
      
      {/* Category Tabs */}
      <div className="flex gap-4 overflow-x-auto pb-6 -mx-6 px-6 no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
              activeCategory === cat 
                ? 'bg-white text-black border-white' 
                : 'bg-transparent text-white/40 border-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 pt-2">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ShopPage;
