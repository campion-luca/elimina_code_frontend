import type { Servizio } from "../types/Service";

type TicketCardProps = {
  servizio: Servizio;
  onClick: (codiceTipoServizio: string, codiceCoda: number) => void;
};

export function TicketCard({ servizio, onClick }: TicketCardProps) {
  const {
    letteraTipoServizio,
    descrizioneCoda,
    numUtentiAttesa,
    codiceTipoServizio,
    codiceCoda,
  } = servizio;

  return (
    <button
      onClick={() => onClick(codiceTipoServizio, codiceCoda)}
      className="relative bg-blue-600 text-white flex items-center rounded-lg overflow-hidden p-8 my-4 cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
    >
      <span className="absolute w-10 h-10 bg-white rounded-full top-1/2 -left-5 transform -translate-y-1/2 z-10" />
      <span className="absolute w-10 h-10 bg-white rounded-full top-1/2 -right-5 transform -translate-y-1/2 z-10" />

      <div className="text-[80px] px-6 font-extrabold font-sans z-20">
        {letteraTipoServizio}
      </div>

      <div className="flex-grow z-20 text-center">
        <h3 className="text-2xl font-semibold mb-2 font-sans">
          {/* MEGLIO USARE QUESTO PIUTTOSTO CHE "descrizioneTipoServizio" */}
          {descrizioneCoda}
        </h3>

        <ul className="list-none pl-0">
          <li>
            {" "}
            {numUtentiAttesa > 0
              ? `${numUtentiAttesa} in attesa`
              : "Nessuno in attesa"}
          </li>
          <li> Aspetta il tuo turno</li>
        </ul>
      </div>
    </button>
  );
}