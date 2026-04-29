import React from 'react';

const SatyaCaseStudies = () => {
  const cases = [
    {
      id: "01",
      tag: "DIAGNOSIS & REPAIR",
      title: "The Depleted Donor Crisis",
      videoSub: "Corrective FUT After FUE Overharvesting — A Full Rescue",
      description: "A 34-year-old patient arrived with a severely overharvested donor zone after two FUE procedures at different clinics. Dr. Gupta employed MHT™ combined with body hair extraction to restore both donor integrity and frontal density."
    },
    {
      id: "02",
      tag: "MEDICATION WITHDRAWAL & TRANSPLANT",
      title: "The Finasteride Side Effect Case",
      videoSub: "Side Effect Recovery — Off Medication, Into Restoration",
      description: "Patient presented with severe sexual side effects from prolonged high-dose finasteride prescribed by a previous clinic. Satya's Min-Med protocol stabilised the patient's health before DSFT™ surgery. Full density retention at 18 months."
    },
    {
      id: "03",
      tag: "HAIRLINE REDESIGN",
      title: "The Doll-Like Hairline Repair",
      videoSub: "Repairing an Unnatural Hairline — Nature Restored",
      description: "A previous surgeon created a perfectly straight, plug-like hairline. Satya's Mimic Nature Hairline™ redesign — adding density variation, micro-irregularities, and angle correction — made the result completely undetectable."
    },
    {
      id: "04",
      tag: "ADVANCED ALOPECIA",
      title: "The Combination Technique Approach",
      videoSub: "Grade VI Hair Loss — Combination Technique Solution",
      description: "Grade VI hair loss with limited donor availability. Satya utilised FUT + body hair extraction + DSFT™ in a staged approach — where every other clinic had told this patient nothing could be done."
    }
  ];

  return (
    <section className="bg-[#1A1612] py-24 font-serif border-t border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-20">
        
        {/* Section Header */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-[1px] bg-[#D4815E]"></div>
              <span className="text-[10px] tracking-[0.4em] font-bold text-[#D4815E] uppercase font-sans">
                Documented Case Studies
              </span>
            </div>
            <h2 className="text-5xl lg:text-[64px] font-light leading-[1.1] text-[#EBE7E0]">
              How Satya <span className="italic text-[#D4815E]">rescued</span> <br />
              patients from botched transplants.
            </h2>
          </div>
          <button className="text-[10px] tracking-[0.2em] font-bold text-[#938271] uppercase font-sans border-b border-[#938271]/30 pb-1 hover:text-[#D4815E] hover:border-[#D4815E] transition-all">
            View All Cases →
          </button>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
          {cases.map((item) => (
            <div key={item.id} className="flex flex-col group">
              {/* Video Thumbnail Area */}
              <div className="relative aspect-video bg-[#2D231B]/50 overflow-hidden mb-8 border border-white/5">
                {/* Case ID Tag */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-[#D4815E] text-white text-[8px] font-bold tracking-widest px-3 py-1 uppercase font-sans">
                    Case Study #{item.id}
                  </span>
                </div>

                {/* Video Play Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 group-hover:bg-black/0 transition-all duration-700">
                  <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-[#D4815E] transition-all">
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white group-hover:border-l-[#D4815E] border-b-[8px] border-b-transparent ml-1" />
                  </div>
                  <p className="text-[10px] italic text-[#C6B29C] font-light tracking-wide">
                    {item.videoSub}
                  </p>
                </div>
              </div>

              {/* Content Area */}
              <div className="flex flex-col">
                <span className="text-[9px] tracking-[0.2em] font-bold text-[#D4815E] uppercase font-sans mb-3">
                  {item.tag}
                </span>
                <h3 className="text-3xl font-light text-[#EBE7E0] mb-4">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#938271] font-sans font-light max-w-xl">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 flex justify-center">
          <button className="bg-[#D4815E] text-white px-12 py-5 text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-[#c27250] transition-all">
            Book a Consultation to Review Your Case →
          </button>
        </div>
      </div>
    </section>
  );
};

export default SatyaCaseStudies;