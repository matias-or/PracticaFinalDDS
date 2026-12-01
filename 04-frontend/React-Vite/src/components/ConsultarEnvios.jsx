import "../app.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { enviosService } from "../services/enviosService";


const ConsultarEnvios = () => {
  const [envios, setEnvios] = useState(null);

  useEffect(() => {
    async function ConsultarEnvios() {
      let envios = await enviosService.getEnvios();
      setEnvios(envios.data); // envios toma los envios existentes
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
              <th>Id</th>
              <th>Fecha</th>
              <th>DNI</th>
              <th>Dirección</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {envios.map((envios)=>(
              <tr key={envios.id}>
                <td>{envios.id}</td>
                <td>{envios.fecha}</td>
                <td>{envios.dni}</td>
                <td>{envios.direccion}</td>
                <td>{envios.estado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p>Cargando...</p>}
    </>
  );
};

export default ConsultarEnvios;
