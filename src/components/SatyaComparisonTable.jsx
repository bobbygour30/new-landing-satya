import React from 'react';

const SatyaComparisonTable = () => {
  const comparisonData = [
    {
      factor: "Who performs the surgery?",
      satya: "Board-certified Dermatologist surgeons personally lead every procedure",
      others: "Often technicians, doctor listed on paper only",
    },
    {
      factor: "Medicine approach",
      satya: "Min-Med Approach — results from skill, not pills",
      others: "Full-dose protocols masking weak technique. Risk: sexual side effects, brain fog",
    },
    {
      factor: "Donor zone protection",
      satya: "MHT™ — safe zone only, donor preserved for life",
      others: "FUE-only overharvesting. Donor depleted after one surgery",
    },
    {
      factor: "Techniques available",
      satya: "FUT + FUE + Body Hair + DSFT™ — combination approach",
      others: "FUE only — one-size-fits-all",
    },
    {
      factor: "Hairline design",
      satya: "Mimic Nature Hairline™ — organic, never detectable as transplanted",
      others: "Generic template hairlines — unnatural, obvious",
    },
    {
      factor: "Result longevity",
      satya: "Balanced Hair Transplant — designed for decades",
      others: "Drug-driven density fades within 12–18 months",
    },
    {
      factor: "True cost",
      satya: "Higher initial. Zero hidden. No lifetime medication. No repair surgeries.",
      others: "Lower quote upfront. Lifetime medication + costly repairs follow",
    },
    {
      factor: "Facility & safety",
      satya: "World-class, sterile OTs. ISHRS member. Full surgical protocols",
      others: "Often converted clinic rooms. Minimal safety infrastructure",
    },
  ];

  return (
    <section className="bg-[#EBE7E0] py-24 px-6 lg:px-20 font-serif">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Header Area */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-[1px] bg-[#D4815E]"></div>
            <span className="text-[10px] tracking-[0.4em] font-bold text-[#D4815E] uppercase font-sans">Side by Side</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2 className="text-5xl lg:text-[64px] font-light text-[#2D231B]">
              Satya vs. <span className="italic text-[#D4815E]">the rest.</span>
            </h2>
            <p className="lg:w-1/3 text-[13px] leading-relaxed text-[#7A7570] font-sans font-light">
              See exactly what you are — and are not — getting when you walk into most hair transplant clinics. The differences are not minor. They are life-altering.
            </p>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-hidden border border-black/5 shadow-sm">
          {/* Table Head */}
          <div className="grid grid-cols-1 md:grid-cols-12 text-center items-stretch uppercase font-sans font-bold tracking-[0.15em] text-[10px]">
            <div className="md:col-span-4 bg-[#1A1612] text-[#938271] p-6 flex flex-col justify-center">
              <span className="opacity-60 mb-1">What you're evaluating</span>
              <span className="text-white text-[12px]">The Factor</span>
            </div>
            <div className="md:col-span-4 bg-[#2D231B] text-[#D4815E] p-6 flex flex-col justify-center border-x border-white/5">
              <span className="opacity-60 mb-1">✦ The Truth</span>
              <span className="text-white text-[12px]">Satya</span>
            </div>
            <div className="md:col-span-4 bg-[#1A1612] text-[#938271] p-6 flex flex-col justify-center">
              <span className="opacity-60 mb-1">The Risk</span>
              <span className="text-[#D4815E] text-[12px]">Most Other Clinics</span>
            </div>
          </div>

          {/* Table Body */}
          <div className="bg-[#F4F1EC]">
            {comparisonData.map((row, idx) => (
              <div 
                key={idx} 
                className="grid grid-cols-1 md:grid-cols-12 border-b border-black/5 last:border-0 hover:bg-white/40 transition-colors"
              >
                {/* Factor Column */}
                <div className="md:col-span-4 p-6 md:px-10 flex items-center text-[13px] font-sans font-medium text-[#2D231B]">
                  {row.factor}
                </div>

                {/* Satya Column */}
                <div className="md:col-span-4 p-6 md:px-10 flex items-start gap-3 text-[13px] font-sans text-[#2D231B] bg-white/20 border-x border-black/5">
                  <span className="text-[#4A724A] mt-1 leading-none">✓</span>
                  <span className="font-light leading-relaxed">{row.satya}</span>
                </div>

                {/* Others Column */}
                <div className="md:col-span-4 p-6 md:px-10 flex items-start gap-3 text-[13px] font-sans text-[#7A7570]">
                  <span className="text-[#A64D4D] mt-1 leading-none">✕</span>
                  <span className="font-light leading-relaxed">{row.others}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-16 flex justify-center">
          <button className="bg-[#D4815E] text-white px-10 py-5 text-[11px] font-bold tracking-[0.3em] uppercase rounded-none hover:bg-[#c27250] transition-all flex items-center gap-4">
            Choose Satya — Book Your Consultation <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default SatyaComparisonTable;