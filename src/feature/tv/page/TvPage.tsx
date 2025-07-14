import { useState, useEffect } from 'react';
import logo from '../../../assets/AMAG-logo.png'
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

type ApiResponse = {
  data: Ticket[];
};

const TvPage = () => {

  const [code, setCode] = useState<Ticket[]>([]);
  // const [loading, setLoading] = useState<boolean>(true);
  const [now, setNow] = useState(new Date());

  // orario aggiornato
  useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timerId); // ferma il timer, per evitare che giri in background
  }, []);


  // chiamata API function
  useEffect(() => {

    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get<ApiResponse>(
          "http://localhost:3000/api/pending-tickets",
          {
            headers: {
              Authorization: `Bearer ${token}`
            },
          }
        );
        if (Array.isArray(response.data.data)) {
          setCode(response.data.data);
        } else {
          alert('ERRORE UNDEFINED')
          setCode([]);
        }
        console.log('Ritorno della fetch', response.data.data);

      } catch (error) {
        console.error("Errore durante il recupero utenti:", error);

      } finally {
        // setLoading(false);
      }
    };

    fetchUsers();
    const intervalId = setInterval(fetchUsers, 1000);

    return () => clearInterval(intervalId);
  }, []);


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

        {/* MT-10 O ZERO ??? */}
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
  )
}


export default TvPage;