import LoginPage from "@/feature/login/page/LoginPage";
import { TicketPage } from "@/feature/totem/page/TicketPage";
import { Routes, Route } from "react-router-dom";
import { ReindirizzamentoIniziale } from "@/feature/scelta/pages/ReindirizzamentoIniziale";
import { SceltaModalitaPage } from "@/feature/scelta/pages/SceltaModalitaPage";
import TvPage from "@/feature/tv/page/TvPage";

const AppRoutes = () => (
    <Routes>
    <Route path="/" element={<ReindirizzamentoIniziale />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/scelta-modalita" element={<SceltaModalitaPage />} />
    <Route path="/totem" element={<TicketPage />} />
    <Route path="/tv" element={<TvPage />} />
  </Routes>
)

export default AppRoutes;