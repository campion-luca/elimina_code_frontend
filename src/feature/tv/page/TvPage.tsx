import { useState, useEffect } from 'react';
import logo from '../../../assets/AMAG-logo.png';
import axios from 'axios';

// -------------------------------------------------------------------------------
type Ticket = {
  idTicket: string;
  codiceAzienda: string;
  codServ: string;
  canServ: string;
  codTipoServ: string;
  lettTipoServ: string; // es: "A"
  descTipoServ: string;
  numero: string;       // es: "42"
  numCoda: string;      // sportello: es. "2"
  chiamato: boolean;
};

const TvPage = () => {

  const [code, setCode] = useState<Ticket[]>([]);
  const [now, setNow] = useState(new Date());

  // full screen automatico all'avvio
  const goFullscreen = () => {
    const elem = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
      msRequestFullscreen?: () => Promise<void>;
    };

    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }
  };

  useEffect(() => {
    goFullscreen();
  }, []); // component did mount


  // aggiorna orario ogni secondo
  useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  // chiamata API ogni secondo
  useEffect(() => {
    // Funzione asincrona per recuperare i ticket pendenti dal backend
    const fetchUsers = async () => {
      try {
        // Recupera il token di autenticazione salvato nel localStorage
        const token = localStorage.getItem("token");
  
        // Effettua una chiamata HTTP GET all'endpoint dei ticket pendenti
        const response = await axios.get<Ticket[]>(
          "http://localhost:3000/api/pending-tickets",
          {
            headers: {
              // Inserisce il token nell'intestazione Authorization
              Authorization: `Bearer ${token}`,
            },
          }
        );
  
        // Verifica che la risposta sia un array (per evitare errori se il server risponde con altro)
        if (Array.isArray(response.data)) {
  
          // Se l'array contiene almeno un elemento
          if (response.data.length > 0) {
  
            // Aggiorna lo stato `code` con i nuovi ticket
            setCode((prev) => {
              // Filtra solo i ticket nuovi (che non sono già nello stato precedente)
              const newTickets = response.data.filter(
                (newItem) =>
                  !prev.some((oldItem) => oldItem.idTicket === newItem.idTicket)
              );
  
              // Crea un nuovo array mettendo i ticket nuovi davanti ai vecchi
              const updated = [...newTickets, ...prev];
  
              // Rimuove i duplicati dall'array combinato, tenendo solo un ticket per idTicket
              const unique = updated.reduce<Ticket[]>((acc, item) => {
                // Aggiunge il ticket solo se non è già presente
                if (!acc.some((t) => t.idTicket === item.idTicket)) {
                  acc.push(item);
                }
                return acc; // ritorna l'accumulatore aggiornato
              }, []);
  
              // Ritorna solo i primi 7 ticket (per esempio per limitarne la visualizzazione)
              return unique.slice(0, 7);
            });
          }
        } else {
          // Se il server non ha restituito un array, avvisa tramite console
          console.warn("Risposta inattesa dal server (non è un array)");
        }
  
        // Logga in console i dati ricevuti (utile per debug)
        console.log("Ritorno della fetch", response.data);
  
      } catch (error) {
        // Se si verifica un errore durante la chiamata HTTP, lo stampa in console
        console.error("Errore durante il recupero utenti:", error);
      }
    };
  
    // Chiamata iniziale della funzione appena il componente viene montato
    fetchUsers();
  
    // Imposta un intervallo per richiamare la funzione ogni 1 secondo (1000 ms)
    const intervalId = setInterval(fetchUsers, 1000);
  
    // Quando il componente viene smontato, cancella l'intervallo per evitare memory leak
    return () => clearInterval(intervalId);
  }, []); // L'array vuoto fa sì che useEffect venga eseguito solo al primo render
  
  return (
    <div className="flex h-screen text-sm font-semibold text-black-800">
      <div className="w-1/4 bg-sky-700 text-white flex flex-col items-center justify-between">
        <div className="self-start w-4/6">
          <img src={logo} alt="CADF logo" className="w-full max-w-[700px] object-contain ps-3" />
        </div>

        <div className="text-center text-6xl uppercase font-bold text-shadow-lg">
          <p>{now.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p>{now.toLocaleTimeString()}</p>
        </div>

        <div />
      </div>

      <div className="w-3/4">
        <div className="grid grid-cols-2 bg-sky-700 text-white text-lg ps-14 pb-8 pt-10">
          <p className="text-8xl font-bold ps-9 text-shadow-lg">Prenotazione</p>
          <p className="text-8xl font-bold ps-25 text-shadow-lg">Sportello</p>
        </div>

        <div className="divide-y text-8xl">
          {(code ?? []).slice(0, 8).map((item) => (
            <div key={item.idTicket} className="grid grid-cols-2 px-7 py-6 odd:bg-blue-300">
              <p className='ms-50'>{item.lettTipoServ}{item.numero}</p>
              <p className='ms-71'>{item.numCoda}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TvPage;
