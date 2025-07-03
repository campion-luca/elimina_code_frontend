// src/pages/TicketPage.tsx
import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { TicketCard } from "../components/TicketCard";
import type { Servizio, TicketResponse } from "../types";
import axios from "axios";

export function TicketPage() {
  // Stato per contenere i servizi da mostrare nei ticket
  const [servizi, setServizi] = useState<Servizio[]>([]);
  // Stato per errori o messaggi
  const [error, setError] = useState<string | null>(null);
  // Stato per tenere traccia del ticket appena generato
  const [ticketGenerato, setTicketGenerato] = useState<TicketResponse | null>(null);

  // useEffect viene eseguito al montaggio del componente per fetchare i servizi
  useEffect(() => {
    const fetchServizi = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Token non trovato. Effettua il login.");
          return;
        }

        const response = await axios.get(`${import.meta.env.VITE_API_URL}/view-services`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

        const data = response.data;

        if (data.esito === "OK") {
          setServizi(data.unitaServizio);
        } else {
          setError(data.errorMessage || "Errore nel caricamento dei servizi.");
        }
      } catch (err) {
        setError("Errore durante la richiesta dei servizi.");
      }
    };

    fetchServizi();
  }, []); // l'array vuoto significa che viene eseguito solo una volta

  // Funzione chiamata quando clicco un TicketCard
  const handleTicketClick = async (codiceTipoServizio: string) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Token non trovato. Effettua il login.");
        return;
      }

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/create-tickets`,
        { codiceTipoServizio },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      

      const data = response.data;

      if (data.esito === "OK") {
        setTicketGenerato(data);
        setError(null); // resetto eventuali errori precedenti
      } else {
        setError(data.errorMessage || "Errore nella generazione del ticket.");
      }
    } catch (err) {
      setError("Errore durante la creazione del ticket.");
    }
  };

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

        {/* Mostra messaggio del ticket generato */}
        {ticketGenerato && (
          <div className="bg-green-100 text-green-700 p-4 rounded mb-4 text-center font-semibold">
            Ticket generato: {ticketGenerato.letteraTipoServizio}{ticketGenerato.numeroTicket}
          </div>
        )}

        {/* Griglia dei servizi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servizi.map((servizio) => (
            <TicketCard
              key={servizio.codiceTipoServizio}
              servizio={servizio}
              onClick={handleTicketClick}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
