export type Service = {
  unitaServizioCode: {
    codiceCentroServizio: string;
    descrizioneCentroServizio: string;
    codiceCanaleServizio: string;
    descrizioneCanaleServizio: string;
    codiceTipoServizio: string;
    codiceCoda: number;
    descrizioneTipoServizio: string;
    descrizioneCoda: string;
    letteraTipoServizio: string;
    numUtentiAttesa: number;
    timestampChiamata: string;
  }[];
  errorMessage: string | null;
  errorType: string | null;
  errorCode: string | null;
  esito: string;
};