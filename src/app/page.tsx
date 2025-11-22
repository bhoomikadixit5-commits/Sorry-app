"use client";

import React from "react";
import { Heart, Sparkles, ArrowRight, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-purple-100 to-blue-200 overflow-hidden relative selection:bg-pink-300">
      {/* Decorative Background Blobs */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
      <div className="absolute top-10 right-10 w-32 h-32 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-700"></div>
      <div className="absolute -bottom-8 left-20 w-56 h-56 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-1000"></div>

      <div className="flex justify-center mb-6 space-x-2">
        <Heart className="w-8 h-8 text-pink-500 fill-pink-500 animate-bounce" />
        <Sparkles className="w-8 h-8 text-blue-400 animate-spin-slow" />
        <Heart className="w-8 h-8 text-pink-500 fill-pink-500 animate-bounce delay-100" />
      </div>
      {/* Main Content Card */}
      <div className="z-10 bg-white/60 backdrop-blur-md p-12 rounded-3xl shadow-xl border border-white/50 text-center max-w-md w-full mx-4 transition-transform hover:scale-105 duration-500">
        <div className="flex flex-col items-center space-y-6">
          <div className="flex flex-col space-y-4 w-full">
            <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-500 mb-8 tracking-tight leading-tight drop-shadow-sm">
              Hi my bubbu mariiiiiiiii
            </h1>
            <button
              onClick={() => router.push("/backstory")}
              className="flex items-center justify-center space-x-2 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full font-medium transition-colors duration-300"
            >
              <span>View my Backstory</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => router.push("/beatMeUp")}
              className="flex items-center justify-center space-x-2 bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-full font-medium transition-colors duration-300"
            >
              <span>Beat Me Up</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* The Message */}
      </div>
      <div className="absolute bottom-6 text-slate-500 text-sm font-medium">
        Made with ❤️ and 🥺
      </div>
    </div>
  );
}
