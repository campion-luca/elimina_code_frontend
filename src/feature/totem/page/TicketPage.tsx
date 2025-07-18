// src/pages/TicketPage.tsx
import { useState, useEffect, useRef } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { TicketCard } from "../components/TicketCard";
import { useServizi } from "../hooks/useServizi";
import { creaTicket } from "../api/ticketApi";
import type { TicketResponse } from "@/types";

export function TicketPage() {
  const { servizi, error, setError, reload  } = useServizi();
  const [ticketGenerato, setTicketGenerato] = useState<TicketResponse | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleTicketClick = async (codiceTipoServizio: string, codiceCoda: number) => {
    setError(null);
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Token non trovato. Effettua il login.");
      return;
    }
// CREA TICKET PRENDI SPUNTO
    try {
      const data = await creaTicket(codiceTipoServizio, codiceCoda);
      if (data.esito === "OK") {
        setTicketGenerato(data);
        reload();

        if(timeoutRef.current) clearTimeout(timeoutRef.current)

        timeoutRef.current = setTimeout(() => {
          setTicketGenerato(null)
        },4000);
      } else {
        setError(data.errorMessage || "Errore nella generazione del ticket.");
      }
    } catch (err: any) {
      setError("Errore durante la creazione del ticket.");
      console.error(err?.response?.data || err);
    }
  };

   // Pulisci il timeout quando il componente viene smontato
  useEffect(() => {
    return() => {
      if(timeoutRef.current) clearTimeout(timeoutRef.current)
   };
  },[])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-6 text-center">Seleziona un servizio</h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded mb-4 text-center">
            {error}
          </div>
        )}

        {ticketGenerato && (
          <div className="bg-green-100 text-green-700 p-4 rounded mb-4 text-center font-semibold">
            Ticket generato: {ticketGenerato.letteraTipoServizio}
            {ticketGenerato.numeroTicket}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servizi.map((servizio) => (
            <TicketCard
              key={servizio.codiceTipoServizio}
              servizio={servizio}
              onClick={(codice, codiceCoda) =>
                handleTicketClick(codice.toString().padStart(2, '0'), codiceCoda)
              }
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
