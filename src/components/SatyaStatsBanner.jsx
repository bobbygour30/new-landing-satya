import React from 'react';

const SatyaStatsBanner = () => {
  const stats = [
    {
      value: "46⁺",
      label: "YEARS COMBINED",
      subLabel: "EXPERIENCE",
    },
    {
      value: "2",
      label: "BOARD-CERTIFIED",
      subLabel: "DERMATOLOGISTS",
    },
    {
      value: "ISHRS",
      label: "INTERNATIONAL SOCIETY",
      subLabel: "MEMBER",
    },
    {
      value: "5★",
      label: "PATIENT VERIFIED",
      subLabel: "RESULTS",
    },
    {
      value: "#1",
      label: "REPAIR HAIR TRANSPLANT",
      subLabel: "SPECIALIST",
    },
  ];

  return (
    <div className="w-full bg-[#D4815E] py-16">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-stretch justify-center px-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`flex-1 flex flex-col items-center justify-center text-center px-4 py-8 md:py-0 ${
              index !== stats.length - 1 ? 'md:border-r border-white/20' : ''
            }`}
          >
            {/* Value: Elegant Serif */}
            <h3 className="text-white text-2xl lg:text-3xl font-light font-serif mb-4 tracking-tight">
              {stat.value}
            </h3>
            
            {/* Labels: Clean Sans with wide tracking */}
            <div className="flex flex-col space-y-1">
              <p className="text-white/90 text-[10px] lg:text-[11px] font-bold tracking-[0.25em] leading-tight uppercase font-sans">
                {stat.label}
              </p>
              <p className="text-white/90 text-[10px] lg:text-[11px] font-bold tracking-[0.25em] leading-tight uppercase font-sans">
                {stat.subLabel}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SatyaStatsBanner;