import { Phone, MessageCircle, Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-[#0f1110] text-white min-h-screen flex items-center px-6 md:px-16 lg:px-24">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <div className="max-w-xl">
          <p className="text-xs tracking-[0.2em] text-[#c47c5a] mb-4">
            — THE ONLY CHOICE LEFT
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight text-[#e7d3c5]">
            Do you really think <br />
            you have any other <br />
            option left other <br />
            than the <span className="italic text-[#c47c5a]">Truth?</span>
          </h1>

          <h2 className="text-6xl mt-6 font-serif text-[#c47c5a] tracking-widest">
            SATYA.
          </h2>

          <p className="text-xs tracking-[0.3em] text-gray-400 mt-2">
            — SATYA — TRUTH
          </p>

          <p className="text-sm text-gray-400 mt-6 leading-relaxed">
            Your hair. Your health. Your donor. Your future. These are not
            things to gamble with for a slightly lower quote. Hair transplant is
            a journey — plan it right to get it right.
          </p>

          {/* VIDEO CARDS */}
          <div className="mt-10 space-y-4">
            {/* Main video */}
            <div className="border border-gray-700 p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#c47c5a] transition">
              <div className="w-10 h-10 flex items-center justify-center border border-[#c47c5a] rounded-full mb-4">
                <Play size={16} className="text-[#c47c5a]" />
              </div>
              <p className="text-xs text-gray-400 tracking-wider">
                "LIFE AT SATYA VS. LIFE BEFORE SATYA" — PATIENT PANEL
              </p>
            </div>

            {/* Small videos */}
            <div className="grid grid-cols-2 gap-4">
              {[
                "DR. SHAIL: 'THE QUESTION I ASK FIRST'",
                "DR. RUCHI: 'WHY WE SAY NO'",
              ].map((text, i) => (
                <div
                  key={i}
                  className="border border-gray-700 p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#c47c5a] transition"
                >
                  <div className="w-8 h-8 flex items-center justify-center border border-[#c47c5a] rounded-full mb-3">
                    <Play size={14} className="text-[#c47c5a]" />
                  </div>
                  <p className="text-[10px] text-gray-400 tracking-wider">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col items-start lg:items-end gap-4">
          {/* CTA Buttons */}
          <button className="bg-[#c47c5a] text-white px-6 py-3 text-xs tracking-widest hover:opacity-90 transition flex items-center gap-2">
            BOOK FREE CONSULTATION →
          </button>

          <button className="border border-gray-600 px-6 py-3 text-xs flex items-center gap-2 hover:border-[#c47c5a] transition">
            <Phone size={14} /> CALL NOW
          </button>

          <button className="border border-gray-600 px-6 py-3 text-xs flex items-center gap-2 hover:border-[#c47c5a] transition">
            <MessageCircle size={14} /> WHATSAPP US
          </button>

          {/* Info Box */}
          <div className="border border-gray-700 p-6 mt-6 text-xs text-gray-400 max-w-xs">
            <p className="mb-4 tracking-widest text-gray-500">
              FREE ASSESSMENT INCLUDES
            </p>

            <div className="grid grid-cols-2 gap-3">
              {[
                "Donor Zone Evaluation",
                "Graft Estimation",
                "Hair Loss Staging",
                "Honest Cost Breakdown",
                "Medicine Review",
                "Personalised Plan",
              ].map((item, i) => (
                <p key={i} className="flex items-center gap-2">
                  <span className="text-[#c47c5a]">✦</span> {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}