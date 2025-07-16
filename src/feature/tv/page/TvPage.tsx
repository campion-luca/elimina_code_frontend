import logo from '../../../assets/AMAG-logo.png';
import TicketDisplay from '../components/TicketDisplay';
import { useTickets } from '../hooks/useTickets';
import { useEffect } from 'react';

const TvPage = () => {
  const { tickets, now } = useTickets();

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
<<<<<<< HEAD
=======
  }, []); // component did mount


  // aggiorna orario ogni secondo
  useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timerId);
>>>>>>> f2da0603dc15b47940ab734622db9611a34f1ac2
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
          <p className="text-8xl font-bold ps-9 text-shadow-lg">Numero</p>
          <p className="text-8xl font-bold ps-25 text-shadow-lg">Sportello</p>
        </div>

        <TicketDisplay tickets={tickets} />
      </div>
    </div>
  );
};

export default TvPage;
