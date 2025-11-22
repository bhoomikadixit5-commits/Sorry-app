"use client";

import React, { useState } from "react";
import { Cat, Ghost, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BeatMeUpPage() {
  const [count, setCount] = useState(0);
  const [ghosts, setGhosts] = useState<
    { id: number; left: string; animationDuration: string }[]
  >([]);
  const [isSquished, setIsSquished] = useState(false);
  const router = useRouter();

  const handleCatClick = () => {
    // Increment hits
    setCount((prev) => prev + 1);

    // Squish animation trigger
    setIsSquished(true);
    setTimeout(() => setIsSquished(false), 150);

    // Create a new ghost with random trajectory
    const newGhost = {
      id: Date.now() + Math.random(),
      left: 50 + (Math.random() * 40 - 20) + "%", // Random horizontal spread
      animationDuration: 1 + Math.random() * 0.5 + "s", // Random speed
    };

    setGhosts((prev) => [...prev, newGhost]);

    // Cleanup ghost after animation
    setTimeout(() => {
      setGhosts((prev) => prev.filter((g) => g.id !== newGhost.id));
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-purple-100 to-blue-200 relative overflow-hidden">
      {/* Back Button (optional, goes to previous page) */}
      <button
        onClick={() => router.back()}
        className="absolute top-8 left-8 p-3 bg-white/50 backdrop-blur-sm rounded-full hover:bg-white/80 transition-all text-slate-600 shadow-sm z-50"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      {/* Main Card */}
      <div className="z-10 bg-white/60 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-xl border border-white/50 max-w-md w-full mx-4 text-center relative">
        <h1 className="text-3xl font-bold text-slate-700 mb-2">
          Sorry Mudamma 🥺
        </h1>
        {/* Counter Board */}
        <div className="bg-slate-100 rounded-xl p-4 mb-4 shadow-inner border border-slate-200">
          <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">
            Punishment Counter
          </p>
          <p className="text-5xl font-black text-pink-500">{count}</p>
          <p className="text-xs text-slate-400 mt-1">
            each tap = one “I&apos;m sorry” 🥺
          </p>
        </div>

        {/* The Interactive Area */}
        <div className="relative h-48 w-full flex items-center justify-center select-none">
          {/* Flying Ghosts Layer */}
          {ghosts.map((ghost) => (
            <div
              key={ghost.id}
              className="absolute pointer-events-none z-0"
              style={{
                left: ghost.left,
                top: "50%",
                animation: `flyUp ${ghost.animationDuration} ease-out forwards`,
              }}
            >
              <Ghost className="w-8 h-8 text-slate-300 opacity-80" />
            </div>
          ))}

          {/* The Cute Cat Character */}
          <button
            onClick={handleCatClick}
            className={`relative z-10 transition-transform duration-100 ease-in-out outline-none ${
              isSquished ? "scale-90 translate-y-2" : "hover:scale-105"
            }`}
          >
            <div className="relative">
              {/* Tiny pulse dot */}
              <div className="absolute -top-2 -right-2 bg-red-400 w-4 h-4 rounded-full animate-ping opacity-75"></div>

              {/* Cat Icon */}
              <Cat
                className="w-32 h-32 text-slate-700 fill-slate-200 drop-shadow-lg"
                strokeWidth={1.5}
              />

              {/* Cute Blush */}
              <div className="absolute top-16 left-6 w-4 h-2 bg-pink-300 rounded-full opacity-60"></div>
              <div className="absolute top-16 right-6 w-4 h-2 bg-pink-300 rounded-full opacity-60"></div>

              {/* Ouch Bubble */}
              {isSquished && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-red-500 bg-white px-2 py-0.5 rounded-full shadow-sm -mt-16">
                    Ouch!
                  </span>
                </div>
              )}
            </div>
          </button>
        </div>

        {/* Submit button to send count to email */}
        <button
          onClick={async () => {
            try {
              const res = await fetch("/api/submit-clicks", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ count }),
              });

              if (!res.ok) {
                alert("Could not send yet, please try again later.");
                return;
              }

              alert("I got my punishment result. I am sorry 😔");
            } catch (e) {
              alert("Something went wrong while sending. Please try again.");
            }
          }}
          className="mt-4 w-full bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full font-medium transition-colors duration-300"
        >
          Send my pusnishment result 
        </button>
      </div>

      {/* CSS Animation Keyframes for Ghosts */}
      <style jsx>{`
        @keyframes flyUp {
          0% {
            transform: translateY(0) scale(0.5) rotate(0deg);
            opacity: 0;
          }
          20% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-200px) scale(1.5) rotate(20deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
