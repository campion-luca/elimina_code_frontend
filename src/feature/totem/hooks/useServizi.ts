// src/hooks/useServizi.ts
import { useEffect, useState } from "react";
import { fetchServizi } from "../api/ticketApi";
import type { Servizio } from "../types/Service";

export function useServizi() {
    const [servizi, setServizi] = useState<Servizio[]>([]);
    const [error, setError] = useState<string | null>(null);
  
    const loadServizi = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Token non trovato. Effettua il login.");
        return;
      }
  
      try {
        const data = await fetchServizi(token);
        if (data.esito === "OK") {
          setServizi(data.unitaServizioCode);
        } else {
          setError(data.errorMessage || "Errore nel caricamento dei servizi.");
        }
      } catch (err) {
        setError("Errore durante la richiesta dei servizi.");
      }
    };
  
    useEffect(() => {
      loadServizi();
    }, []);
  
    return { servizi, error, setError, reload: loadServizi };
  }