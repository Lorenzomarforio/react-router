import { Link } from 'react-router-dom'

function Errore() {
    return (
        <div >
            <h2>404 - Pagina non trovata!</h2>
            <p>La pagina che stai cercando non esiste o è stata spostata.</p>
            <Link to="/" >
                Torna alla Home
            </Link>
        </div>
    )
}

export default Errore
