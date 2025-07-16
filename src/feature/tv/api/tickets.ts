import axiosInstance from '@/api/axiosInstance';
import type { Ticket } from '../types/Ticket';

export const fetchPendingTickets = async (): Promise<Ticket[]> => {
  const res = await axiosInstance.get<Ticket[]>('/pending-tickets');
  return res.data;
};
