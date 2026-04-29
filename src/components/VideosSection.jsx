import React from 'react';

const VideosSection = () => {
  const secondaryVideos = [
    { id: 1, title: "The question we ask before every surgery" },
    { id: 2, title: "Why we say no to some patients" },
    { id: 3, title: "Skill vs Pill — The core of Satya" },
  ];

  return (
    <div className="bg-[#1A1612] text-[#C6B29C] font-serif min-h-screen">
      
      {/* --- FOUNDER'S VIDEO SECTION --- */}
      <section className="py-20">
        {/* Header Section */}
        <div className="px-6 lg:px-12 mb-10 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-8 h-[1px] bg-[#D4815E]"></div>
            <span className="text-[10px] tracking-[0.4em] font-bold text-[#D4815E] uppercase font-sans">Founders Speak</span>
          </div>
          <div className="flex items-center gap-2 group cursor-pointer">
             <span className="text-[9px] tracking-[0.2em] uppercase font-sans text-[#938271] group-hover:text-[#D4815E] transition-colors">View All Videos</span>
             <span className="text-[#938271] group-hover:text-[#D4815E] transition-transform group-hover:translate-x-1">→</span>
          </div>
        </div>

        {/* --- MAIN BIG VIDEO --- */}
        <div className="px-6 lg:px-12 mb-px">
          <div className="relative aspect-[21/9] w-full bg-[#241C16] border border-[#523F2F] flex flex-col items-center justify-center group cursor-pointer overflow-hidden">
            {/* Play Button Icon */}
            <div className="w-20 h-20 rounded-full border border-[#D4815E] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-500">
              <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-[#D4815E] border-b-[10px] border-b-transparent ml-1"></div>
            </div>
            
            <div className="text-center space-y-4">
              <p className="text-[10px] tracking-[0.3em] text-[#D4815E] uppercase font-sans font-semibold">Watch Now</p>
              <h2 className="text-2xl lg:text-3xl italic font-light max-w-2xl px-4">
                "Why We Started Satya — The Hard Truth About Hair Transplants"
              </h2>
              <p className="text-[10px] tracking-[0.2em] text-[#938271] uppercase font-sans">
                Dr. Shail Gupta & Dr. Ruchi Agarwal
              </p>
            </div>
          </div>
        </div>

        {/* --- SECONDARY THREE-VIDEO GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#523F2F]">
          {secondaryVideos.map((video, idx) => (
            <div 
              key={idx} 
              className={`group relative aspect-video bg-[#241C16] flex flex-col items-center justify-center p-8 cursor-pointer transition-colors hover:bg-[#2D231B] 
                ${idx !== 2 ? 'md:border-r border-[#523F2F]' : ''} 
                border-b md:border-b-0 border-[#523F2F]`}
            >
              {/* Play Button Icon */}
              <div className="w-12 h-12 rounded-full border border-[#D4815E]/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-[#D4815E] border-b-[6px] border-b-transparent ml-1"></div>
              </div>
              <p className="text-[10px] tracking-[0.2em] text-[#938271] uppercase font-sans text-center px-4 leading-relaxed group-hover:text-[#C6B29C] transition-colors">
                "{video.title}"
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default VideosSection;