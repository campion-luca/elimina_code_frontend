// src/api/ticketApi.ts
import axiosInstance from '@/api/axiosInstance';

export const fetchServizi = async () => {
  const response = await axiosInstance.get('/view-services');
  return response.data;
};

export const creaTicket = async (codiceTipoServizio: string) => {
  const response = await axiosInstance.post(
    '/create-tickets',
    { codiceTipoServizio }
  );
  return response.data;
};
