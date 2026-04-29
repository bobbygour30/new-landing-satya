import React from 'react';

const SatyaTestimonials = () => {
  const testimonials = [
    {
      id: 1,
      videoTitle: "Rahul's 14-Month Journey",
      quote: "I had been to two other clinics before Satya. Both gave impressive before/afters. Neither told me about the donor damage. Satya repaired what others destroyed.",
      name: "RAHUL M., DELHI NCR",
      type: "Corrective Transplant Patient"
    },
    {
      id: 2,
      videoTitle: "Vikram's Recovery Story",
      quote: "I was on full-dose finasteride for 2 years at my previous clinic. The side effects were devastating. Dr. Shail weaned me off, stabilised my hair naturally. I feel like myself again.",
      name: "VIKRAM S., GURUGRAM",
      type: "Post-Medication Recovery & Transplant"
    },
    {
      id: 3,
      videoTitle: "Arjun's 2-Year Follow Up",
      quote: "2 years out and my hair looks completely natural. Friends don't believe I had a transplant. The hairline Satya designed looks exactly like it belonged there all along.",
      name: "ARJUN K., MUMBAI",
      type: "Primary Transplant Patient"
    },
    {
      id: 4,
      videoTitle: "Anil's Corrective Journey",
      quote: "Three repair surgeries in other cities. I had almost given up. Satya studied my donor, designed a rescue plan, and gave me back what I thought was lost forever.",
      name: "ANIL V., BENGALURU",
      type: "Multiple Repair Surgery Patient"
    },
    {
      id: 5,
      videoTitle: "Suresh's Transformation",
      quote: "The transparency at Satya was unlike anything I experienced before. They told me exactly what was possible, and they delivered exactly that. No false promises — just results.",
      name: "SURESH P., HYDERABAD",
      type: "Primary Transplant Patient"
    }
  ];

  return (
    <section className="bg-[#EBE7E0] py-24 font-serif">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-20">
        
        {/* Header Area */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-[1px] bg-[#D4815E]"></div>
            <span className="text-[10px] tracking-[0.4em] font-bold text-[#D4815E] uppercase font-sans">
              Real Patients. Real Results.
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2 className="text-5xl lg:text-[64px] font-light leading-[1.1] text-[#2D231B]">
              What happens when hair transplant <br />
              is done <span className="italic text-[#D4815E]">the way it should be.</span>
            </h2>
            <p className="lg:w-1/3 text-[13px] leading-relaxed text-[#7A7570] font-sans font-light">
              These are not actors. These are people who came to Satya — many after failed procedures elsewhere — and finally got the truth they deserved.
            </p>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-black/10">
          {testimonials.map((item, idx) => (
            <div 
              key={item.id} 
              className={`flex flex-col border-b border-black/10 transition-all group
                ${idx % 3 !== 2 ? 'lg:border-r' : ''} 
                ${idx % 2 !== 1 ? 'md:border-r lg:md:border-r-0' : ''}`} // Logic for 2 vs 3 columns
            >
              {/* Video Placeholder */}
              <div className="relative aspect-square bg-[#1A1612] flex items-center justify-center overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                
                {/* Play Icon */}
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:border-[#D4815E] transition-all duration-500">
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white group-hover:border-l-[#D4815E] border-b-[8px] border-b-transparent ml-1" />
                  </div>
                  <span className="text-[8px] tracking-[0.3em] uppercase text-white/40 font-sans">Patient Testimonial</span>
                  <p className="text-[11px] italic text-[#C6B29C] font-light">{item.videoTitle}</p>
                </div>
              </div>

              {/* Text Review */}
              <div className="p-8 lg:p-10 flex flex-col flex-grow bg-white/20 group-hover:bg-white/40 transition-colors">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#D4815E] text-[10px]">★</span>
                  ))}
                </div>
                
                <p className="text-sm leading-relaxed text-[#7A7570] font-sans font-light italic mb-10">
                  "{item.quote}"
                </p>

                <div className="mt-auto">
                  <p className="text-[10px] tracking-[0.2em] font-bold text-[#2D231B] uppercase font-sans mb-1">
                    {item.name}
                  </p>
                  <p className="text-[9px] tracking-[0.1em] text-[#D4815E] uppercase font-sans">
                    {item.type}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-16 flex justify-center">
           <button className="text-[10px] tracking-[0.3em] font-bold text-[#2D231B] uppercase font-sans border-b border-[#D4815E] pb-2 hover:text-[#D4815E] transition-colors">
             View All Patient Stories
           </button>
        </div>
      </div>
    </section>
  );
};

export default SatyaTestimonials;