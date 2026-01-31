
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { STORIES } from '../constants';

const ArtisanListPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen">
      {/* Magazine List */}
      <div className="flex flex-col pt-6">
        {STORIES.map((story) => (
          <div 
            key={story.id} 
            className="group cursor-pointer flex flex-col mb-16"
            onClick={() => navigate(`/artisan/a1`)}
          >
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-50">
              <img 
                src={story.imageUrl} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                alt={story.title} 
                referrerPolicy="no-referrer"
              />
              {story.isNew && (
                <span className="absolute top-6 left-6 bg-indigo-600 text-[10px] font-bold text-white px-3 py-1 rounded-sm italic shadow-lg">
                  NEW STORY
                </span>
              )}
            </div>

            {/* Text Content */}
            <div className="px-6 py-8 space-y-4">
              <div className="flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase">
                <span className="text-indigo-600 px-2 py-0.5 bg-indigo-50 rounded-sm">{story.category}</span>
                <span className="text-gray-300">•</span>
                <span className="text-gray-400">{story.date}</span>
              </div>
              
              <h3 className="text-2xl font-bold serif leading-tight text-black group-hover:text-indigo-600 transition-colors">
                {story.title}
              </h3>
              
              <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 font-light">
                {story.summary}
              </p>
              
              <div className="pt-2 flex items-center gap-2 text-[10px] font-bold text-black uppercase tracking-widest">
                Read More <div className="w-8 h-px bg-black"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArtisanListPage;
