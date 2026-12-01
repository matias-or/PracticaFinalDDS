import "./app.css";
import { Link, Route, Routes } from "react-router-dom";

import Menu from "./components/Menu.jsx";
import ConsultarEnvios from "./components/ConsultarEnvios.jsx";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <h1>Inicio</h1>
            <Link to="/menu">Ir al menú</Link>
          </>
        }
      />
      <Route path="/menu" element={<Menu />} />
      <Route path="/envios" element={<ConsultarEnvios />} />
    </Routes>
  );
}
