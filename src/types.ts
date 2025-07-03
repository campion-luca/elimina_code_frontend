// src/types.ts
export interface Servizio {
    codiceCentroServizio: string;
    descrizioneCentroServizio: string;
    codiceCanaleServizio: string;
    descrizioneCanaleServizio: string;
    codiceTipoServizio: string;
    descrizioneTipoServizio: string;
    letteraTipoServizio: string;
    numUtentiAttesa: number;
    timestampChiamata: string;
  }
  
  export interface TicketResponse {
    idTicket: string;
    numeroTicket: string;
    letteraTipoServizio: string;
  }
  