import "../app.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { enviosService } from "../services/enviosService";


const ConsultarEnvios = () => {
  const [envios, setEnvios] = useState(null);

  useEffect(() => {
    async function ConsultarEnvios() {
      let envios = await enviosService.getEnvios();
      setEnvios(envios.data);
    }
    ConsultarEnvios();
  }, []); // El array [] dice que se ejecuta solo al comienzo

  return (
    <>
      <nav className="navbar">
        <Link to="/">Inicio</Link>
        <Link to="/envios">Consulta de Envíos</Link>
        <Link to="/nuevo">Registrar Envío</Link>
      </nav>
      {envios ? (
        <table>
          <thead>
            <tr>
              <th></th>
            </tr>
          </thead>
        </table>
      ) : <p>Cargando...</p>}
    </>
  );
};

export default ConsultarEnvios;
