
import React, { useState } from 'react';
import { WELFARE_PROGRAMS } from '../constants.tsx';
import { MapPin, Calendar, CheckCircle, ArrowRight } from 'lucide-react';

interface Props {
  onApply: (id: string) => void;
  appliedPrograms: string[];
}

const SocialLinkPage: React.FC<Props> = ({ onApply, appliedPrograms }) => {
  const [activeTab, setActiveTab] = useState<'available' | 'history'>('available');
  const [activeCategory, setActiveCategory] = useState('전체');
  
  const categories = ['전체', '도자기', '전통자수', '목공예'];

  const filteredPrograms = WELFARE_PROGRAMS.filter(p => {
    if (activeCategory === '전체') return true;
    return p.category === activeCategory;
  });

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-32">
      {/* Hero Banner */}
      <div className="relative h-72 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=800&auto=format&fit=crop" 
          className="w-full h-full object-cover scale-110" 
          alt="Hero"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#8B5A16]/60 to-black/20"></div>
        <div className="absolute bottom-12 left-8 text-white">
          <p className="text-[11px] font-bold tracking-[0.4em] text-[#D99026] mb-3 uppercase text-shadow-sm">SOCIAL WELFARE</p>
          <h2 className="text-3xl font-bold leading-tight serif">MPP와 함께하는<br />전통의 가치</h2>
        </div>
      </div>

      {/* Tabs - Floating Style */}
      <div className="px-6 -mt-8 relative z-10">
        <div className="flex bg-white p-1.5 rounded-[24px] shadow-xl shadow-[#D99026]/10 border border-white">
          <button 
            onClick={() => setActiveTab('available')}
            className={`flex-1 py-4 text-[11px] font-bold rounded-[20px] transition-all uppercase tracking-widest ${
              activeTab === 'available' ? 'bg-[#D99026] text-white shadow-lg' : 'text-neutral-400'
            }`}
          >
            모집중
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-4 text-[11px] font-bold rounded-[20px] transition-all uppercase tracking-widest ${
              activeTab === 'history' ? 'bg-[#D99026] text-white shadow-lg' : 'text-neutral-400'
            }`}
          >
            내 신청내역
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-8 flex gap-3 overflow-x-auto no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-full border text-[11px] font-bold flex items-center gap-1 transition-all whitespace-nowrap shadow-sm ${
              activeCategory === cat 
                ? 'bg-neutral-900 text-white border-neutral-900 scale-105' 
                : 'bg-white text-neutral-400 border-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Section Content - Card List */}
      <div className="px-6 space-y-12">
        <div className="flex justify-between items-center mb-2 px-1">
          <h3 className="text-xl font-bold text-neutral-900 serif tracking-tight">추천 프로그램</h3>
          <div className="flex items-center gap-2 text-[10px] text-[#D99026] font-extrabold tracking-widest uppercase bg-[#FFF9F0] px-4 py-1.5 rounded-full border border-[#D99026]/20">
            서울 종로구 <div className="w-1.5 h-1.5 bg-[#D99026] rounded-full animate-pulse"></div>
          </div>
        </div>

        <div className="space-y-14 pb-10">
          {filteredPrograms.map((program) => (
            <div key={program.id} className="bg-white overflow-hidden rounded-[40px] shadow-[0_10px_40px_rgba(217,144,38,0.05)] border border-gray-100 group transition-all hover:shadow-[0_20px_60px_rgba(217,144,38,0.1)]">
              {/* Image Section */}
              <div className="relative aspect-[16/9] overflow-hidden">
                <img 
                  src={program.imageUrl} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                  alt={program.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                <div className="absolute top-6 left-6">
                  <span className={`px-4 py-2 text-[10px] font-black text-white rounded-xl shadow-2xl backdrop-blur-md ${
                    program.badge === 'CLOSING SOON' ? 'bg-rose-500/90' : 'bg-neutral-900/90'
                  }`}>
                    {program.badge || 'RECRUITING'}
                  </span>
                </div>
              </div>

              {/* Info Section */}
              <div className="p-8">
                <div className="flex items-center gap-3 mb-5">
                  <span className="px-2.5 py-1 bg-[#FFF9F0] text-[9px] font-black text-[#D99026] rounded-md uppercase tracking-tighter border border-[#D99026]/10">MPP PARTNER</span>
                  <span className="text-[11px] font-black text-[#D99026] uppercase tracking-widest">
                    {program.partner}
                  </span>
                </div>
                
                <h4 className="text-2xl font-bold text-neutral-900 tracking-tight serif leading-snug mb-8 group-hover:text-[#D99026] transition-colors">
                  {program.title}
                </h4>
                
                <div className="grid grid-cols-1 gap-5 pt-6 border-t border-gray-50 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-[#FFF9F0] flex items-center justify-center shrink-0 border border-[#D99026]/5">
                      <MapPin className="w-5 h-5 text-[#D99026]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em] mb-1">Workshop Location</span>
                      <span className="text-sm font-bold text-[#D99026] leading-tight break-keep">{program.location}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                      <Calendar className="w-5 h-5 text-neutral-400" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em] mb-1">Event Period</span>
                      <span className="text-xs font-semibold text-neutral-600">{program.period}</span>
                    </div>
                  </div>
                </div>

                {/* Redesigned Button - Balanced Proportions */}
                <button 
                  onClick={() => onApply(program.id)}
                  className={`group/btn w-full py-5 rounded-[22px] font-black transition-all text-base uppercase tracking-[0.1em] flex items-center justify-center gap-3 shadow-xl ${
                    appliedPrograms.includes(program.id)
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-100 cursor-default'
                      : 'bg-neutral-900 text-white active:scale-[0.97] hover:bg-black shadow-neutral-200'
                  }`}
                >
                  {appliedPrograms.includes(program.id) ? (
                    <>
                      <CheckCircle className="w-5 h-5" /> 신청 완료
                    </>
                  ) : (
                    <>
                      참가 신청하기
                      <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialLinkPage;
