// src/api/ticketApi.ts
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchServizi = async (token: string) => {
  const response = await axios.get(`${API_URL}/view-services`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const creaTicket = async (token: string, codiceTipoServizio: string) => {
  const response = await axios.post(
    `${API_URL}/create-tickets`,
    { codiceTipoServizio },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    }
  );
  return response.data;
};
