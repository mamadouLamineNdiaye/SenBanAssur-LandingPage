import { useState, ChangeEvent } from 'react';
import { X } from 'lucide-react';

interface BankModalProps {
  onClose: () => void;
  onSubmit: (bank: string) => void;
}

export default function BankModal({ onClose, onSubmit }: BankModalProps) {
  const [bankName, setBankName] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase();
    setBankName(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bankName.trim()) {
      onSubmit(bankName.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-8 relative animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="font-dela-gothic text-xl font-bold text-gray-800 mb-8">
          IDENTIFICATION
        </h2>
        {/* <p className="text-gray-600 mb-6">
          Saisissez l'abréviation de votre banque
        </p> */}

        <form onSubmit={handleSubmit}>
          <div className="mb-10">
            <label
              htmlFor="bankName"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Saisissez le nom de votre compagnie
            </label>
            <input
              type="text"
              id="bankName"
              value={bankName}
              onChange={handleChange}
              placeholder="Écrivez le sigle de votre compagnie"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#2faa5e] focus:outline-none transition-colors text-lg font-semibold"
              autoFocus
              required
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-2 bg-[#f58f1e] text-white rounded-lg hover:bg-[#2faa5e] transition-colors font-medium shadow-md"
            >
              Continuer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
