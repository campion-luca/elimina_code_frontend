import type { Ticket } from "../types/Ticket";

interface Props {
  initialTickets: Ticket[];
  liveTickets: Ticket[];
}

const TicketDisplay = ({ initialTickets, liveTickets }: Props) => {
  const allTickets = [...initialTickets, ...liveTickets].slice(0, 8);

  return (
    <div className="divide-y text-8xl">
      {allTickets.map((item) => (
        <div key={item.idTicket} className="grid grid-cols-2 px-7 py-6 odd:bg-blue-300">
          <p className="ms-50">{item.lettTipoServ}{item.numero}</p>
          <p className="ms-71">{item.numCoda}</p>
        </div>
      ))}
    </div>
  );
};

export default TicketDisplay;
