// src/api/ticketApi.ts
import axiosInstance from '@/api/axiosInstance';
import type { Service } from '../types/Service';

export const fetchServizi = async (token: string): Promise<Service> => {
  const response = await axiosInstance.get('/view-services', {
    headers: {
      Authorization: `Bearer ${token}`,
    }
  });
  return response.data;
};

export const creaTicket = async (codiceTipoServizio: string, codiceCoda: number) => {
  const response = await axiosInstance.post(
    '/create-tickets',
    { codiceTipoServizio, codiceCoda }
  );
  return response.data;
};