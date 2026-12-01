import "../app.css";
import { Link } from 'react-router-dom';

export default function Menu() {
    return (
        <div>
            <nav className="navbar">
                {/* esto hace que Route rediriga esto a los componentes */}
                <Link to="/">Inicio</Link>
                <Link to="/envios">Consulta de Envíos</Link>
                <Link to="/nuevo">Registrar Envío</Link>
            </nav>
            <h1>hola</h1>
        </div>
    )
}