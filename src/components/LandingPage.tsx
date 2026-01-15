import { useState } from 'react';
import BankModal from './BankModal';
import logo from '../assets/logo_senassurancevie.png'
import backgroundImage from '../assets/landing_page_background.jpg'

interface LandingPageProps {
  onBankSubmit: (bank: string) => void;
}

export default function LandingPage({ onBankSubmit }: LandingPageProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e5631]/60 to-[#3d7949]/70" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-start min-h-screen px-4">
        <div className="mt-8 mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="text-white text-5xl font-bold">
              {/* <span className="text-white">SEN </span>
              <span className="text-[#8bc34a]">ASSURANCE VIE</span> */}
              <img
                src={logo}
                alt="Logo Sen Assurance Vie"
                className="h-28 w-auto object-contain"
              />
            </div>
          </div>
          <p className="text-white text-lg">L'assureur de l'innovation !</p>
        </div>

        <div className="text-center mt-12 mb-16">
          <h1 className="font-montserrat text-6xl md:text-7xl font-light text-white mb-8">
            Bienvenue sur
          </h1>
          <h2 className="font-monsterrat text-6xl md:text-8xl font-bold text-[#2faa5e] mb-24">
            SenBancAssur
          </h2>
          <div className="w-full max-w-3xl mx-auto border-t-4 border-white"></div>
        </div>

        {/* <div className="mb-8">
          <h3 className="text-white text-3xl font-light mb-8">
            Sélectionnez une langue
          </h3>
        </div> */}

        {/* <div className="flex flex-col md:flex-row gap-6 mb-12">
          <button className="bg-white hover:bg-gray-50 text-gray-800 font-semibold py-4 px-10 rounded-xl shadow-lg transition-all duration-300 flex items-center gap-3 text-xl">
            <span className="text-2xl">🇫🇷</span>
            Français
          </button>
          <button className="bg-white hover:bg-gray-50 text-gray-800 font-semibold py-4 px-10 rounded-xl shadow-lg transition-all duration-300 flex items-center gap-3 text-xl">
            <span className="text-2xl">🇬🇧</span>
            English
          </button>
        </div> */}

        <button
          onClick={() => setShowModal(true)}
          className="mt-8 bg-[#f58f1e] hover:bg-[#2faa5e] text-white font-bold py-4 px-12 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 text-lg"
        >
          S'AUTHENTIFIER
        </button>
      </div>

      {showModal && (
        <BankModal
          onClose={() => setShowModal(false)}
          onSubmit={onBankSubmit}
        />
      )}
    </div>
  );
}
