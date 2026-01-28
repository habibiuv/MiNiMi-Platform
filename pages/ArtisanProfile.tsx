
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Quote, Instagram, Globe } from 'lucide-react';
import { ARTISANS, PRODUCTS } from '../constants';
import { Artisan, Product } from '../types';
import { ProductCard } from './Home';

const ArtisanProfilePage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [artisan, setArtisan] = useState<Artisan | null>(null);
  const [works, setWorks] = useState<Product[]>([]);

  useEffect(() => {
    const found = ARTISANS.find(a => a.id === id);
    if (found) {
      setArtisan(found);
      const artisanWorks = PRODUCTS.filter(p => found.products.includes(p.id));
      setWorks(artisanWorks);
    }
  }, [id]);

  if (!artisan) return <div className="p-20 text-center">Loading...</div>;

  return (
    <div className="pb-20 bg-black">
      {/* Banner */}
      <div className="relative h-[400px] overflow-hidden">
        <img 
          src={artisan.bannerImageUrl} 
          className="w-full h-full object-cover" 
          alt="MOULD Artisan" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        <div className="absolute bottom-10 left-6">
          <h2 className="text-4xl font-bold serif mb-2">{artisan.name}</h2>
          <p className="text-lg text-white/70 italic serif">{artisan.title}</p>
        </div>
      </div>

      {/* Philosophy Section */}
      <section className="px-6 py-16 text-center space-y-6">
        <div className="flex justify-center">
          <Quote className="w-8 h-8 text-indigo-400 rotate-180" />
        </div>
        <p className="text-xl serif italic leading-relaxed text-white/90">
          "{artisan.philosophy}"
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <button className="p-2 bg-white/5 rounded-full"><Instagram className="w-5 h-5" /></button>
          <button className="p-2 bg-white/5 rounded-full"><Globe className="w-5 h-5" /></button>
        </div>
      </section>

      {/* Story Content */}
      <section className="px-6 py-12 space-y-12">
        <div className="space-y-4">
          <h3 className="text-xs font-bold tracking-[0.3em] text-indigo-400 uppercase">The Story</h3>
          <p className="text-sm text-white/60 leading-relaxed whitespace-pre-wrap">
            {artisan.story}
          </p>
          <img 
            src="https://images.unsplash.com/photo-1579541591970-e5780dc6b31f?q=80&w=800&auto=format&fit=crop" 
            className="w-full aspect-video object-cover rounded-2xl" 
            alt="MOULD Process"
            referrerPolicy="no-referrer"
          />
          <p className="text-[10px] text-white/30 text-center">작업실에서의 한 장면, {artisan.name}</p>
        </div>

        {/* Works */}
        <div className="space-y-6">
          <h3 className="text-xs font-bold tracking-[0.3em] text-indigo-400 uppercase">Collection</h3>
          <div className="grid grid-cols-2 gap-4">
            {works.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ArtisanProfilePage;
