import { useEffect, useState } from 'react';
import type { Ticket } from '../types/Ticket';
import { fetchPendingTickets, fetchLastTickets } from '../api/tickets';

export const useTickets = () => {
  const [initialTickets, setInitialTickets] = useState<Ticket[]>([]);
  const [liveTickets, setLiveTickets] = useState<Ticket[]>([]);
  const [now, setNow] = useState(new Date());

  // orologio
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // fetch iniziale dei 7 ultimi ticket
  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('Token non trovato in localStorage.');
        return;
      }

      try {
        const data = await fetchLastTickets(token);
        setInitialTickets(data.slice(0, 7));
      } catch (error) {
        console.error('Errore nella fetch iniziale dei ticket:', error);
      }
    };

    fetch();
  }, []);

  // fetch dei ticket live ogni secondo
  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('Token non trovato in localStorage.');
        return;
      }

      try {
        const data = await fetchPendingTickets(token);

        setLiveTickets((prev) => {
          const newItems = data.filter(
            (t) => !prev.some((p) => p.idTicket === t.idTicket) &&
                   !initialTickets.some((i) => i.idTicket === t.idTicket)
          );
          const combined = [...newItems, ...prev];
          return combined.slice(0, 7);
        });
      } catch (error) {
        console.error('Errore nella fetch dei ticket live:', error);
      }
    };

    fetch();
    const interval = setInterval(fetch, 1000);
    return () => clearInterval(interval);
  }, [initialTickets]); // Dipendenza importante!

  return {
    initialTickets,
    liveTickets,
    now,
  };
};
