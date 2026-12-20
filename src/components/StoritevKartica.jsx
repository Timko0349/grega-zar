import { Link } from 'react-router-dom'
import OznakaRazpolozljivosti from './OznakaRazpolozljivosti.jsx'
import { formatirajCeno } from '../utils/format.js'

function StoritevKartica({ storitev }) {
  return (
    <article className="storitev-kartica">
      <Link className="storitev-kartica__povezava" to={`/ponudba/${storitev.id}`}>
        <img
          className="storitev-kartica__slika"
          src={storitev.slika}
          alt={storitev.naziv}
          loading="lazy"
        />
        <div className="storitev-kartica__vsebina">
          <div className="storitev-kartica__vrh">
            <span className="storitev-kartica__kategorija">{storitev.kategorija}</span>
            <OznakaRazpolozljivosti razpolozljivost={storitev.razpolozljivost} />
          </div>
          <h3>{storitev.naziv}</h3>
          <p>{storitev.opis}</p>
          <div className="storitev-kartica__noga">
            <strong className="storitev-kartica__cena">{formatirajCeno(storitev.cena)}</strong>
            <span className="storitev-kartica__cas">Priprava: {storitev.casPriprave} min</span>
          </div>
        </div>
      </Link>
    </article>
  )
}

export default StoritevKartica
