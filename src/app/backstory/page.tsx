"use client";
import { useRouter } from "next/navigation";
import {  ArrowLeft } from "lucide-react";
export default function BackstoryPage() {
    const router = useRouter();
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-purple-100 to-blue-200">
      <button
        onClick={() => router.back()}
        className="absolute top-8 left-8 p-3 bg-white/50 backdrop-blur-sm rounded-full hover:bg-white/80 transition-all text-slate-600 shadow-sm z-50"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>
      <div className="z-10 bg-white/60 backdrop-blur-md p-12 rounded-3xl shadow-xl border border-white/50 max-w-md w-full mx-4">
        <p className="text-sm text-gray-800 font-medium">I know I made a mistake Hulla. I was already feeling so low and my periods were absolutely destroying me. And I know you hate it when I even mention another man… I just couldn’t help it.
Sometimes I get so sad and frustrated, like when you don’t stand up for me or don’t take my side, it hurts a lot. I didn’t bring Rohan because I like him. I brought him just to make you jealous… I know I am stupid.
I can’t live without you. Please come back. I’m really, really sorry. I love you so much.</p>
      </div>
    </div>
  );
}
