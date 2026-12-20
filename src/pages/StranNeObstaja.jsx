import { Link } from 'react-router-dom'
import useDokument from '../hooks/useDokument.js'

function StranNeObstaja() {
  useDokument(
    'Stran ne obstaja — Okrepčevalnica Grega Žar',
    'Iskana stran na spletni strani okrepčevalnice Grega Žar ne obstaja.',
  )

  return (
    <div className="container">
      <header className="glava-strani">
        <p className="kicker">404</p>
        <h1>Stran ne obstaja</h1>
        <p className="uvod">
          Iskane strani ni mogoče najti. Morda je bila povezava napačna ali pa
          je bila stran premaknjena. Poglej našo ponudbo ali se vrni na domačo
          stran.
        </p>
        <div className="gumbi">
          <Link className="gumb gumb--primarni" to="/index.html">Domov</Link>
          <Link className="gumb gumb--sekundarni" to="/ponudba.html">Na ponudbo</Link>
        </div>
      </header>
    </div>
  )
}

export default StranNeObstaja
