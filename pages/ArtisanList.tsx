
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { STORIES } from '../constants';

const ArtisanListPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-black min-h-screen">
      {/* Magazine Header */}
      <div className="sticky top-0 z-50 bg-black flex justify-between items-center px-6 py-4">
        <div className="w-6" /> {/* Placeholder for balance */}
        <h2 className="text-2xl font-bold serif tracking-tight text-white">Story</h2>
        <button className="p-1">
          <Search className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Magazine List */}
      <div className="flex flex-col">
        {STORIES.map((story) => (
          <div 
            key={story.id} 
            className="group cursor-pointer flex flex-col mb-12"
            onClick={() => navigate(`/artisan/a1`)} // 임시 라우팅
          >
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900">
              <img 
                src={story.imageUrl} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                alt={story.title} 
                referrerPolicy="no-referrer"
              />
              {story.isNew && (
                <span className="absolute top-4 left-4 bg-indigo-600 text-[10px] font-bold text-white px-2 py-1 rounded italic">
                  NEW
                </span>
              )}
            </div>

            {/* Text Content */}
            <div className="px-6 py-6 space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase">
                <span className="text-indigo-500">{story.category}</span>
                <span className="text-white/20">•</span>
                <span className="text-white/40">{story.date}</span>
              </div>
              
              <h3 className="text-2xl font-bold serif leading-snug text-white group-hover:text-indigo-200 transition-colors">
                {story.title}
              </h3>
              
              <p className="text-sm text-white/50 leading-relaxed line-clamp-2 font-light">
                {story.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArtisanListPage;
