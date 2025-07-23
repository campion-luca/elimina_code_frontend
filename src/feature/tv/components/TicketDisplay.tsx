import type { Ticket } from "../types/Ticket";

interface Props {
  initialTickets: Ticket[];
  liveTickets: Ticket[];
}

const TicketDisplay = ({liveTickets, initialTickets}: Props) => {
  const allTickets = [...liveTickets, ...initialTickets]
  .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
  .reverse()
  .slice(0, 6);
// .sort() -> per ordinarlo
// .reverse() -> per metterlo in senso giusto FIFO
// (a, b) -> perchè ho "2 array"
// li unisce per mettere tutto in ordine dal più recente al più "vecchio"


  return (
    <div className="divide-y text-8xl">
      {allTickets.map((item) => (
        <div key={item.idTicket} className="grid grid-cols-2 odd:bg-blue-300 pb-8 pt-10">
          <p className="flex justify-center items-center">{item.lettTipoServ}{item.numero}</p>
          <p className="flex justify-center items-center">{item.numCoda}</p>
        </div>
      ))}
    </div>
  );
};

export default TicketDisplay;