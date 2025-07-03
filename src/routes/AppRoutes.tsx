import LoginPage from "@/feature/login/page/LoginPage";
import { TicketPage } from "@/feature/totem/page/TicketPage";
import { Routes, Route } from "react-router-dom";

const AppRoutes = () => (
<Routes>
<Route path="/" element={<LoginPage />} />
<Route path="/totem" element={<TicketPage/>}/>
</Routes>
)

export default AppRoutes;