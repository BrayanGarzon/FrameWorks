// Link
import { Link } from "react-router-dom";

export default function Navbar({brand}){
    return(
        <nav className={navStyle}>
            <h2>{brand}</h2>
            <ul style={ulStyle}>
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/contacto">Contacto</Link></li>
            </ul>
        </nav>
    );
}

// Estilos rapidos 
const navStyle = {
    display: 'flex',
    justifyContent: 'space-betwen',
    aligItems: 'center',
    padding: '0.5rem 2rem',
    color: 'White',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
};

const ulStyle = {
    display: 'flex',
    listStyle: 'false',
    gap: '20px',
    margin: '0',
    padding: '0'
}

const brandStyle = {
    margin: 0,
    fontSize: '1.5rem',
    color: '#00d1b2',
};

const liStyle = {
    cursor: 'pointer'
}

const linkStyle = {
    textDecoration: 'none',
    color: 'inherit',
    fontWeight: '500'
}



