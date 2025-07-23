import { motion } from 'framer-motion';
import type { Ticket } from "../types/Ticket";

interface Props {
  initialTickets: Ticket[];
  liveTickets: Ticket[];
  lastCalledId: string | null;
}

const TicketDisplay = ({ liveTickets, initialTickets, lastCalledId }: Props) => {
  const allTickets = [...liveTickets, ...initialTickets]
      .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
      .reverse()
      .slice(0, 6);

  return (
      <div className="divide-y text-8xl">
        {allTickets.map((item) => {
          const isNew = item.idTicket === lastCalledId;

          const Wrapper = isNew ? motion.div : 'div';

          return (
              <Wrapper
                  key={item.idTicket}
                  className={`grid grid-cols-2 pb-8 pt-10 ${
                      isNew ? 'bg-yellow-300' : 'odd:bg-blue-300'
                  }`}
                  animate={isNew ? { scale: [1, 1.2, 1] } : undefined}
                  transition={isNew ? { duration: 2 } : undefined}
              >
                <p className="flex justify-center items-center">
                  {item.lettTipoServ}
                  {item.numero}
                </p>
                <p className="flex justify-center items-center">
                  {item.numCoda}
                </p>
              </Wrapper>
          );
        })}
      </div>
  );
};

export default TicketDisplay;
