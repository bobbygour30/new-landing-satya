import React from 'react';

const IndustrySecretsGrid = () => {
  const secrets = [
    {
      id: "01",
      title: "Technician-Led",
      accent: "Surgeries",
      description: "Most hair transplant centers are not run by surgeons. Operated by trained technicians, while a \"doctor\" briefly appears on record. Would you accept a technician performing surgery on your heart?"
    },
    {
      id: "02",
      title: "Pills Masking",
      accent: "Weak Skills",
      description: "Full-dose medicine protocols used to compensate for poor surgical technique. Side effects? Sexual dysfunction, brain fog, fatigue, hormonal damage — swept under the rug for a flashy result photo."
    },
    {
      id: "03",
      title: "One Surgery.",
      accent: "Lifetime Damage.",
      description: "Clinics relying exclusively on FUE overharvest the donor zone for maximum density. After one surgery, your donor is depleted forever. Future repair becomes nearly impossible."
    },
    {
      id: "04",
      title: "Results That",
      accent: "Fade Within a Year",
      description: "Drug-driven density looks great at 6 months. Then medicines plateau, hair falls, and you return — repair surgery after repair surgery. Mental and physical torture. Repeat."
    }
  ];

  return (
    <section className="bg-[#EBE7E0] py-24 px-6 lg:px-20 font-serif">
      {/* Header Section */}
      <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row justify-between items-start mb-20 gap-10">
        <div className="lg:w-2/3">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-[#D4815E]"></div>
            <span className="text-[10px] tracking-[0.4em] font-bold text-[#D4815E] uppercase font-sans">
              What nobody tells you
            </span>
          </div>
          <h2 className="text-5xl lg:text-[72px] leading-[1.1] text-[#2D231B] font-light">
            The hair transplant industry <br /> 
            has a <span className="italic text-[#D4815E]">dangerous secret.</span>
          </h2>
        </div>
        
        <div className="lg:w-1/3 pt-4">
          <p className="text-[13px] leading-relaxed text-[#7A7570] font-sans font-light">
            Hair loss is an emotional journey. Predatory clinics know exactly how to exploit that emotion — 
            with glossy results, celebrity endorsements, and promises of instant density. 
            What they don't tell you could cost you your health, your donor hair, and your future options forever.
          </p>
        </div>
      </div>

      {/* Secrets Grid */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 border-t border-black/10">
        {secrets.map((item, index) => (
          <div 
            key={index} 
            className={`p-10 lg:p-16 border-b border-black/10 transition-all duration-500 hover:bg-[#f4f1ec]
              ${index % 2 === 0 ? 'md:border-r' : ''}`}
          >
            {/* Index Number */}
            <span className="text-3xl font-light text-[#D4815E]/40 mb-8 block font-sans">
              {item.id}
            </span>

            {/* Title */}
            <h3 className="text-3xl lg:text-4xl font-light text-[#2D231B] mb-6">
              {item.title} <span className="italic text-[#D4815E]">{item.accent}</span>
            </h3>

            {/* Description */}
            <p className="text-sm leading-relaxed text-[#7A7570] font-sans font-light mb-10 max-w-md">
              {item.description}
            </p>

            {/* Image Placeholder Box */}
            <div className="w-full aspect-[16/7] bg-[#E2DDD3] relative flex items-center justify-center overflow-hidden border border-black/5 group cursor-crosshair">
              <div className="absolute inset-0 bg-[#2D231B]/5 group-hover:bg-transparent transition-colors duration-500" />
              <span className="text-[9px] tracking-[0.3em] uppercase text-[#A67C6A] font-bold relative z-10">
                Insert: {item.title} Analysis Image
              </span>
              {/* Subtle Corner Accents */}
              <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-black/10" />
              <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-black/10" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default IndustrySecretsGrid;