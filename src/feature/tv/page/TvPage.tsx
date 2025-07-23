import { useState } from 'react';
import logo from '@/assets/logo-AMAG-svg.svg';
import TicketDisplay from '../components/TicketDisplay';
import { useTickets } from '../hooks/useTickets';
import { playSound } from '../utils/audio';

const TvPage = () => {
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const { initialTickets, liveTickets, now, lastCalledId } = useTickets(playSound);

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

  const handleStart = () => {
    playSound();
    goFullscreen(); // va in fullscreen
    setAudioUnlocked(true);
  };

  if (!audioUnlocked) {
    return (
        <div className="flex items-center justify-center h-screen bg-blue-500 text-white text-4xl">
          <button onClick={handleStart} className="px-10 py-6 bg-white text-blue-600 font-bold rounded-xl shadow-xl hover:scale-105 transition">
            Avvia lo schermo
          </button>
        </div>
    );
  }

  return (
      <div className="flex h-screen text-sm font-semibold text-black-800">
        <div className="w-1/4 bg-blue-500 text-white flex flex-col items-center justify-between">
          <div className="self-start w-4/6">
            <img src={logo} alt="CADF logo" className="max-w-[700px] object-contain ps-3" />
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

          <TicketDisplay
              liveTickets={liveTickets}
              initialTickets={initialTickets}
              lastCalledId={lastCalledId}
          />
        </div>
      </div>
  );
};

export default TvPage;
