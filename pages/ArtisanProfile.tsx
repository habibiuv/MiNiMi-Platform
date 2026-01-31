
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Quote, Instagram, Globe, ChevronLeft } from 'lucide-react';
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

  if (!artisan) return <div className="p-20 text-center text-gray-300 font-serif">Loading...</div>;

  return (
    <div className="pb-32 bg-[#F8F9FA] min-h-screen">
      {/* Banner */}
      <div className="relative h-[480px] overflow-hidden">
        <img 
          src={artisan.bannerImageUrl} 
          className="w-full h-full object-cover" 
          alt="Artisan Banner" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
        <div className="absolute top-4 left-4 z-10">
          <button onClick={() => navigate(-1)} className="p-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white shadow-xl">
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>
        <div className="absolute bottom-12 left-8 right-8 text-white">
          <p className="text-[10px] font-bold tracking-[0.5em] mb-3 uppercase text-[#D99026]">MASTER ARTISAN</p>
          <h2 className="text-4xl font-bold serif mb-3 tracking-tight">{artisan.name}</h2>
          <p className="text-xl text-white/90 italic serif font-light">{artisan.title}</p>
        </div>
      </div>

      {/* Philosophy Section - White Card */}
      <section className="mx-6 -mt-10 relative z-10 bg-white px-8 py-16 text-center space-y-8 rounded-[40px] shadow-2xl shadow-[#D99026]/5 border border-gray-100">
        <div className="flex justify-center">
          <div className="p-4 bg-[#FFF9F0] rounded-full">
            <Quote className="w-8 h-8 text-[#D99026] rotate-180 fill-[#D99026]/20" />
          </div>
        </div>
        <p className="text-2xl serif leading-relaxed text-neutral-800 font-medium break-keep">
          "{artisan.philosophy}"
        </p>
        <div className="flex justify-center gap-8 pt-4">
          <button className="flex items-center gap-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest hover:text-[#D99026] transition-colors">
            <Instagram className="w-5 h-5" /> Instagram
          </button>
          <div className="w-px h-4 bg-gray-100 my-auto"></div>
          <button className="flex items-center gap-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest hover:text-[#D99026] transition-colors">
            <Globe className="w-5 h-5" /> Portfolio
          </button>
        </div>
      </section>

      {/* Story Content - Soft Background */}
      <section className="px-8 py-24 space-y-16">
        <div className="space-y-8">
          <div className="flex items-center gap-4">
             <div className="w-12 h-px bg-[#D99026]"></div>
             <h3 className="text-[10px] font-bold tracking-[0.5em] text-[#D99026] uppercase">The Story</h3>
          </div>
          <p className="text-lg text-neutral-600 leading-relaxed font-light break-keep serif">
            {artisan.story}
          </p>
          <div className="relative rounded-[40px] overflow-hidden shadow-2xl mt-12 border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1579541591970-e5780dc6b31f?q=80&w=800&auto=format&fit=crop" 
              className="w-full aspect-video object-cover" 
              alt="Process"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-[11px] text-neutral-400 text-center font-bold tracking-widest uppercase mt-6 opacity-60">“전통의 맥을 잇는 장인의 작업실”</p>
        </div>
      </section>

      {/* Collection Section - Grid style */}
      <section className="bg-white rounded-t-[50px] px-8 py-20 space-y-12 border-t border-gray-100 shadow-[0_-20px_40px_rgba(0,0,0,0.02)]">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[10px] font-bold tracking-[0.4em] text-[#D99026] uppercase mb-2">Collection</p>
            <h4 className="text-3xl font-bold serif text-neutral-900">Artisan's Works</h4>
          </div>
          <span className="text-[11px] text-neutral-300 font-black tracking-widest">{works.length} PIECES</span>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-14">
          {works.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ArtisanProfilePage;
