import {
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";

import { FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#2b1a14] to-[#4a2a1d] text-[#e7d3c5] px-6 md:px-16 lg:px-24 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* LEFT */}
        <div>
          <h2 className="text-lg font-serif tracking-wide flex items-center gap-2">
            <span className="text-[#c47c5a]">✦</span>
            SATYA
            <span className="text-sm italic text-gray-400">
              skin & hair solutions
            </span>
          </h2>

          <p className="text-sm text-gray-400 mt-4 leading-relaxed max-w-sm">
            Founded by Dr. Shail Gupta & Dr. Ruchi Agrawal. 46+ years of
            combined experience. ISHRS Member Clinic. The only promise we make
            is the truth.
          </p>
        </div>

        {/* CENTER */}
        <div>
          <h3 className="text-xs tracking-[0.3em] text-gray-400 mb-4">
            OUR TECHNIQUES
          </h3>

          <ul className="space-y-2 text-sm text-gray-300">
            <li>MHT™ — Maximum Harvesting</li>
            <li>DSFT™ — Stimulated Transplant</li>
            <li>Mimic Nature Hairline™</li>
            <li>Balanced Hair Transplant</li>
            <li>Body Hair Extraction</li>
            <li>FUT Technique</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div>
          <h3 className="text-xs tracking-[0.3em] text-gray-400 mb-4">
            CONNECT
          </h3>

          <ul className="space-y-3 text-sm text-gray-300">

            <li className="flex items-center gap-2 hover:text-white transition">
              <MapPin size={14} className="text-[#c47c5a]" />
              Gurugram, Haryana
            </li>

            <li className="flex items-center gap-2 hover:text-white transition cursor-pointer">
              <Phone size={14} className="text-[#c47c5a]" />
              Book Free Consultation
            </li>

            <li className="flex items-center gap-2 hover:text-white transition cursor-pointer">
              <MessageCircle size={14} className="text-[#c47c5a]" />
              WhatsApp
            </li>

            <li className="flex items-center gap-2 hover:text-white transition cursor-pointer">
              <FaInstagram className="text-[#c47c5a]" size={14} />
              Instagram
            </li>

            <li className="flex items-center gap-2 hover:text-white transition cursor-pointer">
              <FaYoutube className="text-[#c47c5a]" size={14} />
              YouTube
            </li>

            <li className="text-gray-400 hover:text-white transition cursor-pointer">
              Privacy Policy
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#6b4a3a] mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

        <p className="text-xs text-gray-400">
          © 2025 Satya Skin & Hair Solutions. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <p className="text-xs text-gray-400">
            ISHRS Member · Board-Certified
          </p>

         
        </div>
      </div>
    </footer>
  );
}