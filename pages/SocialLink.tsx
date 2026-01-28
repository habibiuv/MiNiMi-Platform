
import React, { useState } from 'react';
import { WELFARE_PROGRAMS } from '../constants.tsx';
import { MapPin, Calendar, Users, ChevronRight, Check } from 'lucide-react';

interface Props {
  onApply: (id: string) => void;
  appliedPrograms: string[];
}

const SocialLinkPage: React.FC<Props> = ({ onApply, appliedPrograms }) => {
  const [selectedProgram, setSelectedProgram] = useState<any>(null);
  const [isApplying, setIsApplying] = useState(false);

  if (selectedProgram) {
    const isAlreadyApplied = appliedPrograms.includes(selectedProgram.id);

    return (
      <div className="animate-fadeIn">
        <img src={selectedProgram.imageUrl} className="w-full h-64 object-cover" alt="" />
        <div className="p-6 space-y-8 pb-32">
          <div>
            <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest">{selectedProgram.partner}</span>
            <h2 className="text-3xl font-bold serif mt-2">{selectedProgram.title}</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-5 h-5 text-white/30" />
              <span>{selectedProgram.location}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="w-5 h-5 text-white/30" />
              <span>{selectedProgram.period}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Users className="w-5 h-5 text-white/30" />
              <span>{selectedProgram.target}</span>
            </div>
          </div>

          <div className="h-px bg-white/10"></div>

          <div>
            <h3 className="text-lg font-bold serif mb-4">프로그램 상세 설명</h3>
            <p className="text-white/60 leading-relaxed text-sm">
              {selectedProgram.description}
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl space-y-4">
            <h4 className="font-bold flex items-center gap-2">
              <Check className="w-4 h-4 text-indigo-400" />
              참여 혜택
            </h4>
            <ul className="text-xs text-white/50 space-y-2 list-disc pl-4">
              <li>공방 무상 교육 지원 (주 2회)</li>
              <li>공예 재료 전액 지원</li>
              <li>우수 참여자 MOULD 온라인 샵 입점 기회 제공</li>
            </ul>
          </div>
        </div>

        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-md px-6 py-4 bg-gradient-to-t from-black via-black to-transparent">
          <button 
            onClick={() => {
              if (isAlreadyApplied) return;
              setIsApplying(true);
              setTimeout(() => {
                setIsApplying(false);
                onApply(selectedProgram.id);
              }, 1200);
            }}
            disabled={isAlreadyApplied}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
              isAlreadyApplied ? 'bg-neutral-800 text-white/40' : 'najeon-gradient text-black shadow-lg active:scale-[0.98]'
            }`}
          >
            {isApplying ? '처리 중...' : isAlreadyApplied ? '신청 완료됨' : '프로그램 신청하기'}
          </button>
        </div>

        <button 
          onClick={() => setSelectedProgram(null)}
          className="fixed top-20 left-6 p-2 bg-black/40 backdrop-blur-md rounded-full"
        >
          <ChevronRight className="w-5 h-5 rotate-180" />
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-10">
      <div>
        <h2 className="text-2xl font-bold serif mb-2">MPP (MOULD Partners Program)</h2>
        <p className="text-sm text-white/40 leading-relaxed">
          지자체와 공방을 연결하여 시니어 분들에게<br />
          새로운 일상과 예술적 가치를 선사합니다.
        </p>
      </div>

      <div className="space-y-6">
        {WELFARE_PROGRAMS.map(program => (
          <div 
            key={program.id}
            onClick={() => setSelectedProgram(program)}
            className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer"
          >
            <img src={program.imageUrl} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full mb-3 inline-block ${
                program.status === 'available' ? 'bg-indigo-600' : 'bg-neutral-600'
              }`}>
                {program.status === 'available' ? '신청 가능' : '접수 예정'}
              </span>
              <p className="text-xs text-indigo-300 font-bold tracking-widest mb-1 uppercase">{program.partner}</p>
              <h3 className="text-2xl font-bold serif mb-2">{program.title}</h3>
              <div className="flex items-center gap-2 text-[10px] text-white/60">
                <MapPin className="w-3 h-3" />
                <span>{program.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-10 pb-10">
        <div className="bg-neutral-900 rounded-3xl p-8 border border-white/5 text-center">
          <h4 className="font-bold mb-2">MPP 파트너십 문의</h4>
          <p className="text-xs text-white/40 leading-relaxed mb-6">
            모울드와 함께 시니어 상생 가치를 만들어갈<br />지자체와 공방의 연락을 기다립니다.
          </p>
          <button className="text-sm font-bold border-b border-indigo-400 text-indigo-400 pb-1">
            제휴 제안하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default SocialLinkPage;
