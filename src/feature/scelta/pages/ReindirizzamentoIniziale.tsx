import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function ReindirizzamentoIniziale() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const modalita = localStorage.getItem("modalita");

    if (!token) {
      navigate("/login");
    } else if (!modalita) {
      navigate("/scelta-modalita");
    } else if (modalita === "totem") {
      navigate("/totem");
    } else if (modalita === "tv") {
      navigate("/tv");
    }
  }, [navigate]);

  return null;
}
