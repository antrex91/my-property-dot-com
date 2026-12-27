"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const ROOMS = [
  { name: "🏡 Front View", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=80", text: "This is how your dream house welcomes you from the gate. Proud, beautiful, and yours." },
  { name: "🛋️ Living Room", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=80", text: "Step inside. Bright space for family, visitors, laughter and rest." },
  { name: "🍳 Kitchen", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=80", text: "Your kitchen, where good food and good memories will be made." },
  { name: "🛏️ Master Bedroom", img: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1400&q=80", text: "Your private rest place. Wake up here and thank God for the journey." },
  { name: "🛁 Bathroom", img: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1400&q=80", text: "Clean, calm and classy, just the way you imagined it." },
  { name: "🌿 Compound", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1400&q=80", text: "Outside space to breathe, park, play and enjoy your own land." },
];

function DreamHouseInner() {
  const router = useRouter();
  const params = useSearchParams();
  const [dream, setDream] = useState("");
  const [style, setStyle] = useState("Modern");
  const [bedrooms, setBedrooms] = useState("4");
  const [phase, setPhase] = useState<"form" | "building" | "tour">("form");
  const [step, setStep] = useState(0);
  const [room, setRoom] = useState(0);

  useEffect(() => { setDream(params.get("dream") || ""); }, [params]);

  const build = () => {
    if (!dream.trim()) { alert("Please describe your dream house first 🏡"); return; }
    setPhase("building"); setStep(0); setRoom(0);
    const steps = ["Listening to your dream...", "Drawing the front view...", "Arranging your rooms...", "Adding finishing touches...", "Opening your front door..."];
    steps.forEach((_, i) => setTimeout(() => setStep(i), i * 900));
    setTimeout(() => setPhase("tour"), steps.length * 900 + 400);
  };
  const steps = ["Listening to your dream...", "Drawing the front view...", "Arranging your rooms...", "Adding finishing touches...", "Opening your front door..."];

  return (
    <main className="min-h-screen bg-[#F8F7FF] px-3 py-6">
      <div className="max-w-[980px] mx-auto">
        <button onClick={() => router.push("/")} className="text-[13px] font-black text-purple-700 mb-4">← Back to Home</button>
        <div className="text-center mb-5">
          <span className="inline-block bg-[#7C3AED] text-white text-[10px] font-black px-3 py-1 rounded-full tracking-wide">✨ AI DREAM HOUSE TOUR</span>
          <h1 className="font-black text-[28px] sm:text-[38px] leading-tight text-[#2e1065] mt-3">Your Dream House, Brought To Life 🏡</h1>
          <p className="italic font-bold text-purple-700 text-[13px] sm:text-[15px] mt-2">"Dare to believe in your dream house, soon it will be real in your hands."</p>
        </div>

        {phase === "form" && (
          <div className="bg-white border border-purple-100 rounded-3xl shadow-[0_12px_40px_rgba(124,58,237,0.12)] p-5 sm:p-7">
            <label className="font-black text-[14px] text-gray-900">Describe the house in your heart</label>
            <textarea value={dream} onChange={e => setDream(e.target.value)} rows={4} placeholder="e.g. A white 4 bedroom duplex in Abuja with big balcony, swimming pool, green compound and a cinema room..." className="w-full mt-2 border border-purple-200 rounded-2xl p-4 text-[14px] outline-none focus:border-[#7C3AED]" />
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <div>
                <p className="font-black text-[12px] mb-2">House style</p>
                <div className="flex flex-wrap gap-2">{["Modern", "Luxury", "Classic", "Bungalow", "Smart House"].map(s => <button key={s} onClick={() => setStyle(s)} className={`px-3 py-1.5 rounded-full text-[12px] font-black border ${style === s ? "bg-[#7C3AED] text-white border-[#7C3AED]" : "bg-white text-gray-700 border-gray-200"}`}>{s}</button>)}</div>
              </div>
              <div>
                <p className="font-black text-[12px] mb-2">Bedrooms</p>
                <div className="flex flex-wrap gap-2">{["2", "3", "4", "5", "6+"].map(b => <button key={b} onClick={() => setBedrooms(b)} className={`w-10 h-9 rounded-full text-[12px] font-black border ${bedrooms === b ? "bg-black text-white border-black" : "bg-white text-gray-700 border-gray-200"}`}>{b}</button>)}</div>
              </div>
            </div>
            <button onClick={build} className="w-full mt-6 bg-[#7C3AED] hover:bg-black text-white font-black py-4 rounded-full text-[15px] transition active:scale-[0.98]">✨ Build My Dream House & Start Tour →</button>
            <p className="text-center text-[11px] text-gray-500 mt-3">Free preview tour. AI images are illustrative to help you picture your dream.</p>
          </div>
        )}

        {phase === "building" && (
          <div className="bg-white border border-purple-100 rounded-3xl p-10 text-center shadow-[0_12px_40px_rgba(124,58,237,0.12)]">
            <div className="text-[64px] animate-bounce">🏡</div>
            <p className="font-black text-[20px] text-[#2e1065] mt-3">{steps[step]}</p>
            <p className="text-[13px] text-gray-600 mt-2 max-w-[560px] mx-auto">"{dream}" • {style} • {bedrooms} bedrooms</p>
            <div className="max-w-[420px] mx-auto h-2 bg-purple-100 rounded-full mt-6 overflow-hidden"><div className="h-full bg-[#7C3AED] rounded-full transition-all duration-700" style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>
          </div>
        )}

        {phase === "tour" && (
          <div className="bg-white border border-purple-100 rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(124,58,237,0.14)]">
            <div className="relative">
              <img src={ROOMS[room].img} alt={ROOMS[room].name} className="w-full h-[320px] sm:h-[480px] object-cover" />
              <span className="absolute top-4 left-4 bg-black/70 text-white text-[12px] font-black px-3 py-1.5 rounded-full">{room + 1} / {ROOMS.length} • {ROOMS[room].name}</span>
            </div>
            <div className="p-5 sm:p-7">
              <h2 className="font-black text-[22px] text-[#2e1065]">{ROOMS[room].name}</h2>
              <p className="text-[14px] text-gray-700 mt-1 leading-relaxed">{ROOMS[room].text}</p>
              <p className="text-[12px] text-purple-700 font-bold mt-3">Your dream: "{dream}" • {style} • {bedrooms} bedrooms</p>
              <div className="flex gap-2 mt-5 overflow-x-auto pb-1">{ROOMS.map((r, i) => <button key={r.name} onClick={() => setRoom(i)} className={`shrink-0 px-3 py-2 rounded-full text-[11px] font-black border ${room === i ? "bg-[#7C3AED] text-white border-[#7C3AED]" : "bg-white text-gray-700 border-gray-200"}`}>{r.name}</button>)}</div>
              <div className="flex flex-col sm:flex-row gap-3 mt-5">
                <button disabled={room === 0} onClick={() => setRoom(room - 1)} className="flex-1 border border-gray-300 font-black py-3 rounded-full text-[13px] disabled:opacity-40">← Previous Room</button>
                {room < ROOMS.length - 1 ? <button onClick={() => setRoom(room + 1)} className="flex-1 bg-[#7C3AED] text-white font-black py-3 rounded-full text-[13px]">Next Room →</button> : <button onClick={() => router.push("/")} className="flex-1 bg-black text-white font-black py-3 rounded-full text-[13px]">🏡 Find Real Houses Like This</button>}
              </div>
              <button onClick={() => setPhase("form")} className="w-full text-center text-[12px] font-black text-purple-700 mt-4">✏️ Change my dream and build again</button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default function DreamHousePage() {
  return <Suspense fallback={<div className="p-10 text-center font-black">Loading your dream house... 🏡</div>}><DreamHouseInner /></Suspense>;
}