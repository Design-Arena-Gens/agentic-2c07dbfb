'use client';

import { useState } from 'react';
import VideoCreator from '@/components/VideoCreator';
import Header from '@/components/Header';
import Features from '@/components/Features';

export default function Home() {
  const [showCreator, setShowCreator] = useState(false);

  return (
    <main className="min-h-screen">
      <Header />

      {!showCreator ? (
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-16 animate-slide-up">
            <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              Product Video Creator
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Transform your product images into stunning cinematic videos with professional effects,
              smooth animations, and Hollywood-grade presentation
            </p>
            <button
              onClick={() => setShowCreator(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl"
            >
              Start Creating Your Video
            </button>
          </div>

          <Features />
        </div>
      ) : (
        <VideoCreator onBack={() => setShowCreator(false)} />
      )}
    </main>
  );
}
