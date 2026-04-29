import React from 'react';

const SatyaProTip = () => {
  const checkPoints = [
    {
      question: "Do they ask about your health first?",
      sub: "Or do they jump straight to graft numbers and pricing?"
    },
    {
      question: "Do they mention what could go wrong?",
      sub: "Or only what will look great?"
    },
    {
      question: "Do they explain the medicines they'll prescribe?",
      sub: "Or hand you a protocol without discussion?"
    }
  ];

  return (
    <section className="bg-[#1A1612] py-32 px-6 flex justify-center items-center font-serif">
      <div className="max-w-4xl w-full border border-[#D4815E]/30 p-12 lg:p-24 relative">
        
        {/* Warning Badge */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="bg-[#D4815E] text-white px-5 py-2 flex items-center gap-2 rounded-full">
            <span className="text-[14px]">⚠</span>
            <span className="text-[9px] tracking-[0.2em] font-bold uppercase font-sans">
              Pro Tip — Warning
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-light text-[#EBE7E0] leading-tight mb-8">
            Before you visit <span className="italic text-[#D4815E]">any</span> clinic — <br />
            including ours — <span className="italic">do this one thing.</span>
          </h2>
          
          <div className="max-w-2xl mx-auto border-l-2 border-[#D4815E] pl-8 py-2 text-left mb-16">
            <p className="text-xl lg:text-2xl text-[#EBE7E0] font-light italic leading-relaxed">
              "Whatever clinic you visit — walk in, sit down, and don't open your mouth. 
              Just listen to what the doctor says."
            </p>
          </div>
        </div>

        {/* Bullet Points */}
        <div className="max-w-2xl mx-auto space-y-8 mb-12">
          {checkPoints.map((item, idx) => (
            <div key={idx} className="flex gap-4 items-start group">
              <div className="w-1.5 h-1.5 rounded-full bg-[#D4815E] mt-2 shrink-0" />
              <p className="text-[15px] font-sans text-[#EBE7E0] leading-relaxed">
                <span className="font-bold">{item.question}</span>{' '}
                <span className="text-[#938271] font-light">{item.sub}</span>
              </p>
            </div>
          ))}
          
          <div className="flex gap-4 items-start pt-4 border-t border-white/5">
             <div className="w-1.5 h-1.5 rounded-full bg-[#D4815E] mt-2 shrink-0" />
             <p className="text-[15px] font-sans text-[#938271] leading-relaxed font-light">
               A doctor who leads with <span className="text-[#EBE7E0] font-bold italic">honesty — even uncomfortable honesty —</span> is the only doctor you should trust with your head.
             </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SatyaProTip;