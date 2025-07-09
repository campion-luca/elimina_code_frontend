import { useState, useEffect } from 'react';
import logo from '../../../assets/AMAG-logo.png'
import axios from 'axios';

// TypeScript VUOLE la tippizzazione totale, dunque anche la risposta API
// questo è un test, basta cambiare in base ai dati che tornano dalla "reale futura"
// -------------------------------------------------------------------------------

type User = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
};

type SupportInfo = {
  url: string;
  text: string;
};

type ApiResponse = {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
  support: SupportInfo;
};

const TvPage = () => {

  const [code, setCode] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);


  // chiamata API function
  useEffect(() => {

   const fetchUsers = async () => {
      try {
        const response = await axios.get<ApiResponse>(
          "https://reqres.in/api/users?page=2",
          {
            headers: {
              'x-api-key': 'reqres-free-v1'
            }
          }
        );
        setCode(response.data.data);

      } catch (error) {
        console.error("Errore durante il recupero utenti:", error);

      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); // ogni quanto la eseguiamo?


  return (

    <div className="flex h-screen text-sm font-semibold text-neutral-800">

      <div className="w-1/4 bg-blue-600 text-white flex flex-col items-center justify-between">

        {/* PER MODIFICARE IL LOGO , aggiungere "w-full" */}
        <div className="self-start w-4/6">
          <img src={logo} alt="CADF logo" className="w-full max-w-[700px] object-contain" />
        </div>

        <div className="text-center text-6xl uppercase font-bold mb-10">
          <p>6 Maggio 2025</p>
          <p>13:27</p>
        </div>


        <div />
      </div>

      <div className="w-3/4 bg-white">

        <div className="grid grid-cols-2 bg-blue-600 text-white text-lg ps-14 pb-6 pt-10">
          <p className="text-8xl font-bold">Prenotazione</p>
          <p className="text-8xl font-bold ps-25">Sportello</p>
        </div>

        <div className="divide-y text-8xl">

          {code.slice(0, 7).map((item) => (
            <div key={item.id} className="grid grid-cols-2 px-7 py-2 odd:bg-gray-200">
              <p className='ms-50'>{item.first_name}</p>
              <p className='ms-70'>{item.id}</p>
            </div>
          ))}

        </div>
      </div>
    </div>
  )
}


export default TvPage;