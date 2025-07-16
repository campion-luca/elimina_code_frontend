import { useEffect, useState } from 'react';
import type { Ticket } from '../types/Ticket';
import { fetchPendingTickets } from '../api/tickets';

export const useTickets = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [now, setNow] = useState(new Date());

  // orologio
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // fetch dei ticket ogni secondo
  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await fetchPendingTickets();
        if (!Array.isArray(data)) return;

        setTickets((prev) => {
          const newItems = data.filter(
            (t) => !prev.some((p) => p.idTicket === t.idTicket)
          );
          const combined = [...newItems, ...prev];
          const unique = combined.reduce<Ticket[]>((acc, item) => {
            if (!acc.some((t) => t.idTicket === item.idTicket)) {
              acc.push(item);
            }
            return acc;
          }, []);
          return unique.slice(0, 7);
        });
      } catch (err) {
        console.error("Errore nel recupero dei ticket:", err);
      }
    };

    fetch();
    const intervalId = setInterval(fetch, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return { tickets, now };
};
