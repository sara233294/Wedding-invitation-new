'use client';

import { useEffect, useState } from 'react';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownSection() {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const weddingDate = new Date(process.env.NEXT_PUBLIC_WEDDING_DATE || '2026-08-31T19:00:00').getTime();
      const now = new Date().getTime();
      const difference = weddingDate - now;

      if (difference > 0) {
        setTimeRemaining({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 1000);

    return () => clearInterval(interval);
  }, []);

  const CountdownBox = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-[#D4AF6A] to-[#C9A961] rounded-lg flex items-center justify-center mb-3 shadow-lg border-2 border-[#E0D3C0]">
        <span className="font-serif text-3xl md:text-4xl font-bold text-white">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <p className="font-inter text-sm md:text-base text-[#8B7355] font-semibold">
        {label}
      </p>
    </div>
  );

  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-[#F0EAE0] to-[#E8DFD0]">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-10 w-40 h-40 bg-[#D4AF6A] rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#D4A574] mb-4">
            Countdown to Love
          </h2>
          <p className="font-inter text-[#B88647] text-lg">
            August 31, 2026 • 7:00 PM
          </p>
        </div>

        {/* Countdown boxes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
          <CountdownBox value={timeRemaining.days} label="Days" />
          <CountdownBox value={timeRemaining.hours} label="Hours" />
          <CountdownBox value={timeRemaining.minutes} label="Minutes" />
          <CountdownBox value={timeRemaining.seconds} label="Seconds" />
        </div>

        {/* Message */}
        <div className="text-center">
          <p className="font-inter text-[#8B7355] text-base md:text-lg">
            The countdown has begun. We can't wait to celebrate with you!
          </p>
        </div>
      </div>
    </section>
  );
}
