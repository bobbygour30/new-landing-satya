import React from 'react';

const SatyaSevenPrinciples = () => {
  const principles = [
    {
      id: "01",
      title: "We Protect Your",
      highlight: "Health",
      suffix: "at Any Cost",
      tagline: "SKILL > PILL — MIN-MED APPROACH",
      desc: "Our Min-Med Approach means we prescribe the minimum medically necessary. Results come from surgical skill, not pharmaceutical props.",
      desc2: "Other clinics prescribe full-dose regimens to mask weak technique — resulting in sexual side effects, brain fog, hormonal imbalance, and long-term systemic damage. At Satya, your health is not a trade-off.",
      placeholder: "INSERT: HEALTH OUTCOME IMAGE"
    },
    {
      id: "02",
      title: "We Protect Your",
      highlight: "Donor",
      suffix: "at Any Cost",
      tagline: "MHT™ — MAXIMUM HARVESTING TECHNIQUE",
      desc: "We harvest only from the safe donor zone using our proprietary MHT™ — extracting fewer grafts while achieving maximum graft numbers. More results, less depletion.",
      desc2: "We also deploy FUT, Body Hair Extraction, and our revolutionary DSFT™ (Direct Stimulated Follicular Transplant) — scientifically optimised for superior graft survival, unlike conventional DHI.",
      placeholder: "INSERT: SAFE DONOR ZONE DIAGRAM"
    },
    {
      id: "03",
      title: "Mimic Nature",
      highlight: "Hairline™",
      tagline: "COMBINATION OF ARTISTRY, HONESTY, LOVE & CARE",
      desc: "An artificial-looking hairline is worse than no hairline. Our Mimic Nature Hairline™ creates a hairline that looks like it was never lost — organically placed, age-appropriate, and built to grow with you for decades.",
      desc2: "No cookie-cutter templates. No obviously transplanted lines. It is not just a technique — it is an act of artistry, honesty, love and care for every patient we serve.",
      placeholder: "INSERT: NATURAL HAIRLINE COMPARISON IMAGE"
    },
    {
      id: "04",
      title: "Longest Lasting",
      highlight: "Results",
      suffix: "in the Industry",
      tagline: "BALANCED HAIR TRANSPLANT™",
      desc: "Our Balanced Hair Transplant™ philosophy respects your donor while delivering results designed to last decades, not months.",
      desc2: "Other clinics dazzle with instant results powered by heavy medication. Within a year, as medicines plateau and follicles falter, you return for repair. The cycle is intentional at those clinics. Ours is not.",
      placeholder: "INSERT: LONG-TERM RESULT TIMELINE"
    },
    {
      id: "05",
      title: "We Charge for",
      highlight: "Skill.",
      suffix: "Not for the Pill.",
      tagline: "TRUE COST TRANSPARENCY",
      desc: "Our initial pricing may appear higher. But calculate the true cost of the alternative:",
      desc2: "Medicines for life. Repair surgery after surgery. Health complications from overmedication. The emotional cost of repeated failure. Net-net, Satya costs a fraction. And your health is still intact.",
      placeholder: "INSERT: COST COMPARISON INFOGRAPHIC"
    },
    {
      id: "06",
      title: "Safe Procedures.",
      highlight: "Every Single Time.",
      tagline: "DR. SHAIL GUPTA & DR. RUCHI AGARWAL — 46+ YEARS COMBINED",
      desc: "Satya is founded by Dr. Shail Gupta & Dr. Ruchi Agarwal — board-certified Dermatologists with 46+ years of combined experience and proud members of the ISHRS.",
      desc2: "World-class OTs. Every procedure personally led by a qualified surgeon — never delegated to technicians. Many clinics you're considering are run by technicians wearing doctor's coats.",
      placeholder: "INSERT: CLINIC OT / SURGERY IMAGE"
    },
    {
      id: "07",
      title: "Advanced Technology &",
      highlight: "Innovation —",
      suffix: "Always.",
      tagline: "WHILE OTHERS WERE BUSY OVERPRESCRIBING, WE BUILT TECHNOLOGY",
      desc: "While other clinics were busy overharvesting donor hair and over-prescribing medications to achieve density, Satya was investing in technology to achieve that density more safely.",
      desc2: "Our proprietary techniques — MHT™, DSFT™, Mimic Nature Hairline™, and Balanced Hair Transplant — are the result of years of research, innovation, and thousands of patient outcomes. We didn't just adopt technology. We built it.",
      placeholder: null // Full width text block as per image 7
    }
  ];

  return (
    <section className="bg-[#1A1612] text-[#C6B29C] py-24 font-serif">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-20">
        
        {/* Section Header */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-[1px] bg-[#D4815E]"></div>
            <span className="text-[10px] tracking-[0.4em] font-bold text-[#D4815E] uppercase font-sans">
              Our Commitment to You
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2 className="text-5xl lg:text-[68px] font-light leading-[1.1] text-[#EBE7E0]">
              Satya's Promise — <br />
              <span className="italic text-[#D4815E]">seven principles</span> <br />
              we never compromise.
            </h2>
            <p className="lg:w-1/3 text-[13px] leading-relaxed text-[#938271] font-sans font-light">
              Every promise below is backed by 46+ years of combined expertise, published research, and hundreds of patient outcomes. These are not marketing lines. They are non-negotiable principles that define who we are.
            </p>
          </div>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#523F2F]">
          {principles.map((item, idx) => (
            <div 
              key={idx} 
              className={`p-10 lg:p-16 border-b border-[#523F2F] flex flex-col 
                ${idx % 2 === 0 ? 'md:border-r' : ''} 
                ${item.id === "07" ? 'md:col-span-2 md:border-r-0' : ''}`}
            >
              <span className="text-3xl font-light text-[#D4815E]/30 mb-8 block font-sans">{item.id}</span>
              
              <h3 className="text-3xl lg:text-4xl font-light text-[#EBE7E0] mb-2 leading-tight">
                {item.title} <span className="italic text-[#D4815E]">{item.highlight}</span> {item.suffix}
              </h3>
              
              <p className="text-[9px] tracking-[0.2em] font-bold text-[#938271] uppercase font-sans mb-8">
                {item.tagline}
              </p>

              <div className="space-y-6 mb-10 max-w-xl">
                <p className="text-sm leading-relaxed text-[#C6B29C] font-sans font-light">
                  {item.desc}
                </p>
                <p className="text-sm leading-relaxed text-[#938271] font-sans font-light italic">
                  {item.desc2}
                </p>
              </div>

              {item.placeholder && (
                <div className="mt-auto w-full h-48 bg-[#241C16] border border-[#523F2F] relative flex items-center justify-center grayscale opacity-40 hover:opacity-100 transition-opacity">
                  <span className="text-[9px] tracking-[0.3em] uppercase text-[#938271] font-bold">
                    {item.placeholder}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SatyaSevenPrinciples;