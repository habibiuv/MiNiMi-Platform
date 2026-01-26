
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ARTISANS } from '../constants';

const ArtisanListPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-10">
      <div>
        <h2 className="text-2xl font-bold serif mb-2">Artisan Magazine</h2>
        <p className="text-sm text-white/40 leading-relaxed">전통의 가치를 동시대적 감성으로 풀어내는<br />장인들의 이야기를 소개합니다.</p>
      </div>

      <div className="space-y-12">
        {ARTISANS.map(artisan => (
          <div 
            key={artisan.id} 
            className="group cursor-pointer"
            onClick={() => navigate(`/artisan/${artisan.id}`)}
          >
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6">
              <img src={artisan.bannerImageUrl} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt={artisan.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[10px] text-indigo-400 font-bold tracking-[0.3em] mb-1 uppercase">Monthly Artisan</p>
                <h3 className="text-2xl font-bold serif">{artisan.name}</h3>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed line-clamp-2">
              {artisan.story}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArtisanListPage;
