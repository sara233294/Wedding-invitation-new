'use client';

import { useState } from 'react';

interface EnvelopeOpeningProps {
  onOpen: () => void;
}

export default function EnvelopeOpening({ onOpen }: EnvelopeOpeningProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 800);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-b from-[#F8F6F1] to-[#E8D7B8]">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-[#D4AF6A] rounded-full mix-blend-multiply filter blur-3xl opacity-15"></div>
        <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-[#D4A574] rounded-full mix-blend-multiply filter blur-3xl opacity-15"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-md w-full">
        {/* Envelope */}
        <div
          className={`cursor-pointer transition-all duration-700 transform ${
            isOpening ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
          }`}
          onClick={handleOpen}
        >
          {/* Envelope container */}
          <div className="bg-gradient-to-b from-[#F8F6F1] to-[#E8DFD0] rounded-lg shadow-2xl overflow-hidden border-2 border-[#D4AF6A]">
            {/* Envelope flap */}
            <div
              className={`relative h-32 bg-gradient-to-b from-[#D4AF6A] to-[#C9A961] flex items-center justify-center overflow-hidden transition-all duration-700 ${
                isOpening ? '-translate-y-full' : 'translate-y-0'
              }`}
            >
              <div className="text-center">
                <div className="text-5xl mb-2">💌</div>
                <p className="font-serif text-[#F8F6F1] text-lg">Open Me</p>
              </div>
            </div>

            {/* Envelope body */}
            <div className="p-8 text-center bg-white">
              <div className="text-6xl mb-4">💍</div>
              <h2 className="font-serif text-3xl text-[#D4A574] mb-3">
                Elena & Marco
              </h2>
              <p className="font-inter text-[#B88647]">
                Click to reveal your invitation
              </p>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className={`mt-12 text-center transition-opacity duration-700 ${isOpening ? 'opacity-0' : 'opacity-100'}`}>
          <p className="font-inter text-sm text-[#8B7355]">
            Click anywhere on the envelope to continue
          </p>
        </div>
      </div>
    </section>
  );
}
