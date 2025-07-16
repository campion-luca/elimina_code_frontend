import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const login = async (code: string) => {
  const response = await axios.post(`${API_URL}/auth/login`, {
    code
  });
  return response.data;
};
