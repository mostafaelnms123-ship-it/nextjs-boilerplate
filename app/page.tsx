"use client";

import { useRef } from "react";

export default function RomanticSite() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleButtonClick = () => {
    const password = prompt("ادخلي الباسورد 💖");
    if (password === "19.5.2003") {
      if (audioRef.current) {
        audioRef.current.play();
      }
      alert("أهلًا بأجمل أروى 💗");
    } else {
      alert("الباسورد غلط 😢");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-300 to-rose-400 overflow-hidden relative flex items-center justify-center p-4">
      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-100 animate-float"
            style={{
              left: `${(i * 17) % 100}%`,
              top: `${(i * 23) % 100}%`,
              fontSize: `${(i % 3) * 10 + 15}px`,
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${3 + (i % 4)}s`,
            }}
          >
            ❤
          </div>
        ))}
      </div>

      <div className="backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl rounded-3xl max-w-2xl w-full p-6 md:p-10 relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-4">
          Arwa ❤
        </h1>

        <p className="text-white text-lg md:text-xl mb-6 opacity-90">
          19.5.2003
        </p>

        <div className="flex justify-center gap-4 mb-8">
          <div className="w-36 h-36 md:w-48 md:h-48 rounded-3xl shadow-2xl border-4 border-white bg-gradient-to-br from-pink-300 to-rose-400 flex items-center justify-center hover:scale-105 transition duration-500">
            <span className="text-6xl md:text-7xl">💕</span>
          </div>
          <div className="w-36 h-36 md:w-48 md:h-48 rounded-3xl shadow-2xl border-4 border-white bg-gradient-to-br from-rose-300 to-pink-400 flex items-center justify-center hover:scale-105 transition duration-500">
            <span className="text-6xl md:text-7xl">🌹</span>
          </div>
        </div>

        <div className="bg-white/20 rounded-3xl p-6 text-white text-lg leading-9 shadow-xl border border-white/20">
          <p className="text-right" dir="rtl">
            أروى... كل كلام حبي ليكي خلاص قولتلو 💗
            <br />
            بس أحب أقولك متزعليش مني.
            <br />
            أنا بحبك جدًا، وكل عيد وإنتِ عيدي 🎀
            <br />
            ومتبعيديش عني تاني ✨
          </p>
        </div>

        <div className="mt-8">
          <button
            onClick={handleButtonClick}
            className="bg-white text-pink-500 font-bold px-8 py-4 rounded-full shadow-2xl hover:scale-110 hover:bg-pink-50 transition duration-300 text-lg cursor-pointer"
          >
            اضغطي هنا يا أروى 💕
          </button>
        </div>

        <div className="mt-10 text-white/80 text-sm">
          Made with love by Mostafa 💗
        </div>
      </div>

      <audio ref={audioRef} loop>
        <source src="/song.m4a" type="audio/mp4" />
      </audio>
    </div>
  );
}
