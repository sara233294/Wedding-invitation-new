'use client';

import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#F8F6F1] to-[#E8D7B8]">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#D4AF6A] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#D4A574] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center">
        {/* Ring Emoji */}
        <div className="mb-8 text-7xl animate-bounce">💍</div>

        {/* Title */}
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#D4A574] mb-4">
          Elena & Marco
        </h1>

        {/* Subtitle */}
        <p className="font-inter text-lg text-[#B88647] mb-8">
          A Luxury Wedding Invitation
        </p>

        {/* Loading animation */}
        <div className="flex justify-center gap-2">
          <div className="w-3 h-3 bg-[#D4AF6A] rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-[#D4AF6A] rounded-full animate-pulse delay-100"></div>
          <div className="w-3 h-3 bg-[#D4AF6A] rounded-full animate-pulse delay-200"></div>
        </div>

        {/* Loading text */}
        <p className="mt-8 font-inter text-sm text-[#8B7355]">
          Preparing your invitation...
        </p>
      </div>
    </div>
  );
}
