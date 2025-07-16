import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api/auth';

export const useLogin = () => {
  const [chiamata, setChiamata] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    const upperChiamata = chiamata.toUpperCase();
    const codiceChiamata = upperChiamata.slice(0, 3) + "_" + upperChiamata.slice(3);

    try {
      const data = await login(codiceChiamata);
      localStorage.setItem('token', data.access_token);
      navigate('/scelta-modalita');
    } catch (err) {
      console.error("Errore:", err);
    }

    setChiamata('');
  };

  return { chiamata, setChiamata, handleSubmit };
};
