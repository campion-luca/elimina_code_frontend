import { useEffect, useState } from 'react';
import type { Ticket } from '../types/Ticket';
import { fetchPendingTickets, fetchLastTickets } from '../api/tickets';
import useSound from 'use-sound';
import tvCall from '../../../assets/sounds/TvCall.mp3'


export const useTickets = () => {
  const [liveTickets, setLiveTickets] = useState<Ticket[]>([]);
  const [initialTickets, setInitialTickets] = useState<Ticket[]>([]);
  const [now, setNow] = useState(new Date());
  const [play] = useSound(tvCall); // DEVE ESSERE FATTO COSI DA DOCUMENTAZIONE


  // orologio
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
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

          if (newItems.length > 0) {
            play();
            console.log('RUMORE');
          }
          
          const combined = [...newItems, ...prev];
          return combined
        });
      } catch (error) {
        console.error('Errore nella fetch dei ticket live:', error);
      }
    };

    fetch();
    const interval = setInterval(fetch, 1000);
    return () => clearInterval(interval);
  }, []);


    // fetch iniziale dei 7 ticket ultimi
  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('Token non trovato in localStorage.');
        return;
      }

      try {
        const data = await fetchLastTickets(token);
        setInitialTickets(data.slice(0, 6));
      } catch (error) {
        console.error('Errore nella fetch iniziale dei ticket:', error);
      }
    };

    fetch();
  }, []);

  return {
    liveTickets,
    initialTickets,
    now,
  };
};


// play()
// console.log('RUMORE')