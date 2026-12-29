'use client';

import { useEffect, useState } from 'react';

export default function IntroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4AF6A] rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D4A574] rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      {/* Content */}
      <div className={`relative z-10 text-center max-w-2xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Decorative top */}
        <div className="mb-8 text-4xl">✨</div>

        {/* Main heading */}
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#D4A574] mb-4">
          Elena & Marco
        </h1>

        {/* Subtitle */}
        <p className="font-inter text-xl md:text-2xl text-[#B88647] mb-8 font-light">
          Request the honor of your presence
        </p>

        {/* Quranic Verse */}
        <div className="my-12 py-8 px-6 bg-white bg-opacity-50 backdrop-blur rounded-lg border border-[#D4AF6A] border-opacity-30">
          <p className="font-arabic text-xl md:text-2xl text-[#8B7355] leading-relaxed">
            "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً"
          </p>
          <p className="font-inter text-sm text-[#A89968] mt-4">
            Quran 30:21
          </p>
        </div>

        {/* Description */}
        <p className="font-inter text-lg text-[#4A4A4A] mb-12 leading-relaxed">
          Join us for an evening of elegance and celebration as we unite our hearts and families in the bonds of marriage.
        </p>

        {/* Scroll indicator */}
        <div className="mt-16 flex justify-center">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-[#D4AF6A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
