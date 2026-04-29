import React from 'react';

const SatyaFoundersSection = () => {
  const tags = [
    "MBBS - MD Dermatology",
    "ISHRS Member",
    "46+ Years Combined",
    "MHT™ Pioneer"
  ];

  return (
    <section className="bg-[#EBE7E0] min-h-screen font-serif overflow-hidden">
      <div className="flex flex-col lg:flex-row border-t border-black/5">
        
        {/* LEFT SIDE: DOCTOR PORTRAITS */}
        <div className="lg:w-1/2 flex flex-col border-r border-black/5">
          {/* Dr. Shail Gupta Section */}
          <div className="relative flex-1 bg-[#C2B7A8] min-h-[450px] border-b border-black/5 flex items-center justify-center group overflow-hidden">
            <div className="absolute top-0 left-0 w-full p-4 flex justify-between text-[10px] tracking-widest uppercase font-sans text-white/60">
              <span>Before — Patient 01</span>
              <span>After — Patient 01</span>
            </div>
            
            <div className="text-center opacity-30 group-hover:opacity-50 transition-opacity">
              <div className="w-16 h-16 border border-black/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👤</span>
              </div>
              <p className="text-[10px] tracking-[0.3em] uppercase font-sans">Dr. Shail Gupta</p>
            </div>
            
            <div className="absolute bottom-6 left-8 text-[9px] tracking-[0.2em] uppercase font-sans text-black/40">
              Insert: Dr. Shail Gupta Portrait
            </div>
          </div>

          {/* Dr. Ruchi Agarwal Section */}
          <div className="relative flex-1 bg-[#B8ADA0] min-h-[450px] flex items-center justify-center group overflow-hidden">
             <div className="absolute top-0 left-0 w-full p-4 flex justify-between text-[10px] tracking-widest uppercase font-sans text-white/60">
              <span>Before — Patient 02</span>
              <span>After — Patient 02</span>
            </div>

            <div className="text-center opacity-30 group-hover:opacity-50 transition-opacity">
              <div className="w-16 h-16 border border-black/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👤</span>
              </div>
              <p className="text-[10px] tracking-[0.3em] uppercase font-sans">Dr. Ruchi Agarwal</p>
            </div>

            <div className="absolute bottom-6 left-8 text-[9px] tracking-[0.2em] uppercase font-sans text-black/40">
              Insert: Dr. Ruchi Agarwal Portrait
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: CONTENT */}
        <div className="lg:w-1/2 p-10 lg:p-24 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-8 h-[1px] bg-[#D4815E]"></div>
            <span className="text-[10px] tracking-[0.4em] font-bold text-[#D4815E] uppercase font-sans">
              The Surgeons Behind Satya
            </span>
          </div>

          <h2 className="text-5xl lg:text-[72px] leading-[1.1] font-light text-[#2D231B] mb-12 max-w-lg">
            Surgery done right starts with <span className="italic text-[#D4815E]">who holds the instrument.</span>
          </h2>

          <p className="text-[10px] tracking-[0.2em] font-bold text-[#938271] uppercase font-sans mb-10">
            Dr. Shail Gupta & Dr. Ruchi Agarwal — Co-Founders
          </p>

          <div className="space-y-8 max-w-md mb-12">
            <p className="text-sm leading-relaxed text-[#7A7570] font-sans font-light">
              Not a technician. Not a junior doctor. The founders themselves — with a combined 46+ years of experience — are hands-on in every single procedure at Satya.
            </p>
            <p className="text-sm leading-relaxed text-[#7A7570] font-sans font-light italic">
              Dr. Shail Gupta is the pioneer of MHT™ and DSFT™. Dr. Ruchi Agarwal developed Satya's signature Mimic Nature Hairline™ design — ensuring results that restore not just hair, but confidence.
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-16">
            {tags.map((tag) => (
              <span 
                key={tag} 
                className="bg-[#E2DDD3] text-[#938271] px-5 py-2.5 text-[9px] tracking-widest uppercase font-sans rounded-sm border border-black/5"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-8 border-t border-black/5">
            <button className="w-full sm:w-auto bg-[#D4815E] text-white px-10 py-5 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#c27250] transition-colors">
              Meet the Doctors →
            </button>
            <button className="w-full sm:w-auto bg-transparent border border-black/10 text-[#2D231B] px-10 py-5 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-white/50 transition-colors">
              See Patient Results
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SatyaFoundersSection;