import { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'login'>('landing');
  const [bankName, setBankName] = useState<string>('');

  useEffect(() => {
    const path = window.location.pathname;
    const loginMatch = path.match(/^\/login\/([A-Z]+)$/);

    if (loginMatch) {
      setBankName(loginMatch[1]);
      setCurrentPage('login');
    } else {
      setCurrentPage('landing');
    }
  }, []);

  const handleBankSubmit = (bank: string) => {
    const upperBank = bank.toUpperCase();
    setBankName(upperBank);
    window.history.pushState({}, '', `/login/${upperBank}`);
    setCurrentPage('login');
  };

  if (currentPage === 'login' && bankName) {
    return <LoginPage bankName={bankName} />;
  }

  return <LandingPage onBankSubmit={handleBankSubmit} />;
}

export default App;
