import React from 'react';

const SatyaLandingSection = () => {
  return (
    <>
      {/* Import the specific fonts used in the design */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Inter:wght@300;400;600&display=swap');
          .font-cormorant { font-family: 'Cormorant Garamond', serif; }
          .font-inter { font-family: 'Inter', sans-serif; }
        `}
      </style>

      <div className="bg-[#3C2A1A] text-[#C6B29C] min-h-screen relative overflow-hidden font-inter">
        {/* Subtle top divider */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-[#523F2F] opacity-50" />

        <div className="max-w-[1600px] mx-auto px-10 lg:px-20 pt-20 pb-16 relative">
          
          {/* Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* LEFT COLUMN: Content */}
            <div className="lg:col-span-6 flex flex-col pt-4">
              {/* Brand Label */}
              <div className="flex items-center mb-16">
                <span className="text-[10px] tracking-[0.4em] font-semibold text-[#D9A183] uppercase">
                  Satya Skin & Hair Solutions
                </span>
                <div className="ml-4 flex-grow h-[1px] bg-[#523F2F] max-w-[200px]" />
              </div>

              {/* Main Headline */}
              <div className="mb-14">
                <h1 className="text-6xl lg:text-[88px] leading-[0.95] font-light font-cormorant text-[#C6B29C]">
                  Hair Transplant <br />
                  is a <br />
                  <span className="italic text-[#D9A183]">Journey,</span>
                </h1>
                
                <div className="h-10" /> {/* Exact spacing between headline blocks */}

                <h2 className="text-6xl lg:text-[88px] leading-[0.95] font-light font-cormorant text-[#C6B29C]">
                  Plan it Right <br />
                  to Get it Right.
                </h2>
              </div>

              {/* Sub-headline */}
              <p className="text-xl italic font-cormorant text-[#D9A183] mb-8">
                We Monitor & Mentor with Responsibility & Care.
              </p>

              {/* Body Text */}
              <p className="text-[13px] leading-relaxed text-[#A38E79] font-light max-w-[420px] mb-12">
                Before you sign anything, before you pay anything — you need to know what’s really happening in the hair transplant industry. And why most clinics will never tell you.
              </p>

              {/* Tags Section */}
              <div className="flex flex-wrap gap-2 mb-24">
                {['Non-Med Approach', 'MHT™ Technique', 'DSFT™', 'ISHRS Member'].map((tag) => (
                  <span key={tag} className="border border-[#523F2F] rounded-full px-5 py-2 text-[9px] tracking-[0.2em] uppercase text-[#A38E79] font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Stats Footer */}
              <div className="grid grid-cols-3 gap-12 pt-10 border-t border-[#523F2F] max-w-[500px]">
                <div>
                  <p className="text-[9px] tracking-[0.2em] font-bold text-[#A38E79] uppercase mb-4">Experience</p>
                  <p className="text-5xl font-light font-cormorant text-[#C6B29C]">40<span className="text-2xl align-top">+</span></p>
                  <p className="text-[10px] text-[#A38E79] mt-2 font-light">Years Combined</p>
                </div>
                <div>
                  <p className="text-[9px] tracking-[0.2em] font-bold text-[#A38E79] uppercase mb-4">Surgeons</p>
                  <p className="text-5xl font-light font-cormorant text-[#C6B29C]">2</p>
                  <p className="text-[10px] text-[#A38E79] mt-2 font-light">Board-Certified</p>
                </div>
                <div>
                  <p className="text-[9px] tracking-[0.2em] font-bold text-[#A38E79] uppercase mb-4">Speciality</p>
                  <p className="text-5xl font-light font-cormorant text-[#C6B29C]">#1</p>
                  <p className="text-[10px] text-[#A38E79] mt-2 font-light">Repair Specialist</p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Visuals */}
            <div className="lg:col-span-6 relative flex flex-col items-end">
              
              {/* Floating Status UI */}
              <div className="absolute top-4 right-0 flex items-center space-x-10 text-[10px] tracking-[0.3em] font-semibold">
                <div className="flex items-center opacity-30">
                  <div className="w-1.5 h-1.5 rounded-full border border-[#C6B29C] mr-2" />
                  <span>BEFORE</span>
                </div>
                <div className="flex items-center text-[#D9A183]">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D9A183] mr-2" />
                  <span>AFTER</span>
                </div>
              </div>

              {/* Main Image Block (Before) */}
              <div className="w-full h-[550px] bg-[#342416] mt-20 relative overflow-hidden group">
                <div className="absolute top-1/2 left-0 -translate-x-1/2 -rotate-90 origin-center">
                  <span className="text-[9px] tracking-[0.5em] text-[#D9A183]/30 uppercase whitespace-nowrap">Insert Before Image</span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center border-l border-t border-[#523F2F]">
                   <div className="flex flex-col items-center opacity-10">
                     <svg className="w-10 h-10 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                     <p className="text-[11px] tracking-[0.2em] uppercase">Patient Photo — Before</p>
                   </div>
                </div>
              </div>

              {/* Offset Image Block (After) */}
              <div className="w-[85%] h-[400px] bg-[#342416] mt-12 relative border border-[#523F2F]">
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-10">
                  <p className="text-[11px] tracking-[0.2em] uppercase">Patient Photo — After</p>
                </div>
                <div className="absolute top-0 left-0 p-4">
                  <span className="text-[9px] tracking-[0.5em] text-[#D9A183]/30 uppercase">Insert After Image</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating CTA Button */}
        <div className="fixed bottom-12 right-12 z-50">
          <button className="bg-[#D9A183] text-white px-10 py-5 rounded-none flex items-center group overflow-hidden transition-all hover:bg-[#c68c6d]">
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase mr-4">
              Book Free Consultation
            </span>
            <div className="w-5 h-[1px] bg-white transform transition-transform group-hover:translate-x-2" />
            <svg className="w-3 h-3 ml-1 transform transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Vertical Grid Lines (Background Decor) */}
        <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-[#523F2F] opacity-20 pointer-events-none" />
        <div className="absolute right-[5%] top-0 bottom-0 w-[1px] bg-[#523F2F] opacity-20 pointer-events-none" />
      </div>
    </>
  );
};

export default SatyaLandingSection;