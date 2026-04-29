import React from 'react';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-10 py-5 bg-[#F2EFE9] border-b border-black/5">
      {/* Left Section: Logo */}
      <div className="flex items-center space-x-3">
        {/* Circle Icon */}
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#D4815E]">
          <span className="text-white text-lg leading-none mt-0.5">✦</span>
        </div>
        
        {/* Brand Name */}
        <div className="flex items-center space-x-2 tracking-[0.15em] text-[#A67C6A]">
          <span className="text-xl font-light">SATYA</span>
          <span className="text-xl italic font-extralight opacity-60">SKIN & HAIR</span>
        </div>
      </div>

      {/* Right Section: Navigation & CTA */}
      <div className="flex items-center space-x-10">
        <div className="flex items-center space-x-8 text-[11px] font-medium tracking-[0.2em] text-[#7A7570]">
          <a href="#" className="hover:text-black transition-colors uppercase">Our Promise</a>
          <a href="#" className="hover:text-black transition-colors uppercase">Stories</a>
          <a href="#" className="hover:text-black transition-colors uppercase">Case Studies</a>
        </div>

        {/* CTA Button */}
        <button className="bg-[#D4815E] text-white px-6 py-3 text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-[#c27250] transition-colors">
          Book Consultation
        </button>
      </div>
    </nav>
  );
};

export default Navbar;