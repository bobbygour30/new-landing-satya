import React from 'react';

const SatyaTransformationBanner = () => {
  return (
    <section className="bg-[#D4815E] py-20 lg:py-32 px-6 lg:px-24 relative overflow-hidden font-serif">
      {/* Decorative Quote Mark Background */}
      <div className="absolute top-10 left-10 text-[200px] leading-none text-white/10 select-none font-serif pointer-events-none">
        “
      </div>

      <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
        
        {/* Testimonial Text */}
        <div className="lg:w-2/3">
          <h2 className="text-3xl lg:text-5xl lg:leading-[1.4] text-white font-light italic">
            "I had lost hope before coming to Satya. What they did, no one else could in years. 
            I look in the mirror now and feel like myself again — 
            <span className="not-italic font-normal"> younger, confident, whole."</span>
          </h2>
        </div>

        {/* Patient Profile Card */}
        <div className="flex flex-col items-center text-center">
          {/* Portrait Container */}
          <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full border border-white/20 p-3 mb-8">
            <div className="w-full h-full rounded-full bg-[#2D231B]/30 flex flex-col items-center justify-center group overflow-hidden relative">
              {/* Overlay with subtle instruction */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-40 group-hover:opacity-60 transition-opacity">
                 <div className="w-12 h-12 border border-white/30 rounded-full flex items-center justify-center mb-3">
                   <span className="text-white text-xl">👤</span>
                 </div>
                 <p className="text-[10px] tracking-[0.3em] uppercase font-sans text-white">Patient Photo</p>
              </div>
              
              {/* Optional: Actual image would go here */}
              {/* <img src="..." className="w-full h-full object-cover rounded-full" /> */}
            </div>
          </div>

          {/* Profile Details */}
          <div>
            <p className="text-xl text-white font-light mb-1">Rahul, 36</p>
            <p className="text-[9px] tracking-[0.2em] text-white/60 uppercase font-sans font-bold">
              Delhi NCR • Corrective Surgery
            </p>
          </div>
        </div>

      </div>

      {/* Optional: Subtle Bottom Border or Decorative line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10" />
    </section>
  );
};

export default SatyaTransformationBanner;