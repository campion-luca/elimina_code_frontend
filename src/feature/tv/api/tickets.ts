import axiosInstance from '@/api/axiosInstance';
import type { Ticket } from '../types/Ticket';

// RITORNA TUTTI I TICKETS
export const fetchPendingTickets = async (token: string): Promise<Ticket[]> => {
  const res = await axiosInstance.get<Ticket[]>('/pending-tickets', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};


// RITORNA ULTIMI 7 TICKETS DAL PIU RECENTE
export const fetchLastTickets = async (token: string): Promise<Ticket[]> => {
  const res = await axiosInstance.get<Ticket[]>('/last-tickets', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};