import { useState } from 'react';
import { Eye, EyeOff, User, Shield, Building } from 'lucide-react';
import logo from '../assets/logo_senassurancevie.png'

interface LoginPageProps {
  bankName: string;
}

export default function LoginPage({ bankName }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', { username, password, bankName });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 items-center">
        <div className="flex-1 justify-center items-center text-center lg:text-left">
          <div className="flex flex-col items-center justify-center ">
            <div className="bg-white shadow-lg px-4 py-8 mb-8 rounded-xl inline-block">
              <img
                  src={logo}
                  alt="Logo Sen Assurance Vie"
                  className="h-28 w-auto object-contain"
                />
            </div>

            <h1 className="text-4xl font-bold mb-4">
              <span className="font-monsterrat text-gray-800">Sen</span>
              <span className="font-monsterrat text-[#2faa5e]">Banc</span>
              <span className="font-monsterrat text--gray-800">Assur</span>
            </h1>

            <p className="font-monsterrat text-gray-600 text-lg mb-8">
              Plateforme de Bancassurance B2B
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full border border-green-200">
                <Shield size={18} />
                <span className="text-sm font-medium">Sécurisé</span>
              </div>
              <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full border border-green-200">
                <Building size={18} />
                <span className="text-sm font-medium">Professionnel</span>
              </div>
            </div>

            <p className="font-monsterrat text-gray-600 italic">
              Connectez-vous pour accéder à votre espace de travail
            </p>
        </div>
      </div>

        <div className="flex-1 w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="bg-white w-28 h-28 flex items-center justify-center mx-auto mb-2">
              <img
                src={logo}
                alt="Logo Sen Assurance Vie"
                className="h-28 w-auto object-contain"
              />
            </div>

            <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">
              Connexion
            </h2>

            <div className="flex items-center justify-center gap-2 mb-8">
              <span className="font-monsterrat text-gray-500">Accédez à votre compte</span>
              <span className="text-gray-400">|</span>
              <span className="font-monsterrat text-gray-700 font-medium">{bankName}</span>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Nom d'utilisateur
                </label>
                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border-b-2 border-gray-300 focus:border-[#8bc34a] focus:outline-none transition-colors bg-transparent"
                    required
                  />
                </div>
              </div>

              <div className="mb-8">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pr-12 py-3 border-b-2 border-gray-300 focus:border-[#8bc34a] focus:outline-none transition-colors bg-transparent"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#4caf50] hover:bg-[#45a049] text-white font-bold py-4 rounded-lg transition-all duration-300 shadow-lg flex items-center justify-center gap-2 group"
              >
                Se connecter
                <span className="transform group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </button>
              <a href="/" className="font-bold">
                <div className="flex mt-4">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" />
                  </svg>
                  <div>
                    &nbsp;&nbsp;&nbsp;<span className='font-monsterrat'>Retour à l'accueil </span>
                  </div>
                </div>
                
              </a>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
