import logo from '@/assets/logo-AMAG-svg.svg';
import TicketDisplay from '../components/TicketDisplay';
import { useTickets } from '../hooks/useTickets';
import { useEffect } from 'react';
import useSound from 'use-sound';
import tvCall from '../../../assets/sounds/tvCall.mp3'

const TvPage = () => {
  const [play] = useSound(tvCall)
  const { initialTickets, liveTickets, now } = useTickets(play);

  const goFullscreen = () => {
    const elem = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
      msRequestFullscreen?: () => Promise<void>;
    };

    if (elem.requestFullscreen) {
      elem.requestFullscreen();  // standard browser moderni
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();  // Safari e vecchie versioni di Chrome
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();  // Internet Explorer/Edge legacy
    }
    // in alcuni browser potrebbe non funzionare comunque. Necessita di "click" alle volte
  };

  useEffect(() => {
    goFullscreen();
  }, []);

  return (
    <div className="flex h-screen text-sm font-semibold text-black-800">
      <div className="w-1/4 bg-blue-500 text-white flex flex-col items-center justify-between">
        <div className="self-start w-4/6">
          <img src={logo} alt="CADF logo" className=" max-w-[700px] object-contain ps-3" />
        </div>

        <div className="text-center text-6xl uppercase font-bold text-shadow-lg">
          <p>{now.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p>{now.toLocaleTimeString()}</p>
        </div>

        <div />
      </div>

      <div className="w-3/4">
        <div className="grid grid-cols-2 bg-blue-500 text-white text-lg pb-8 pt-10">
          <div className="flex justify-center items-center">
            <p className="text-8xl font-bold text-shadow-lg text-center">Numero</p>
          </div>
          <div className="flex justify-center items-center">
            <p className="text-8xl font-bold text-shadow-lg text-center">Sportello</p>
          </div>
        </div>


        <TicketDisplay  liveTickets={liveTickets} initialTickets={initialTickets} />
      </div>
    </div>
  );
};

export default TvPage;
