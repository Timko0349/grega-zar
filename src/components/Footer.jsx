import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__ime">Grega Žar</p>
          <p>
            Okrepčevalnica<br />
            Sp. Duplek, Cesta 4. Julija 69<br />
            <a href="tel:+38641267363">041 267 363</a>
          </p>
        </div>
        <nav className="site-footer__nav" aria-label="Navigacija v nogi">
          <ul>
            <li><Link to="/index.html">Domov</Link></li>
            <li><Link to="/dejavnost.html">Dejavnost</Link></li>
            <li><Link to="/ponudba.html">Ponudba</Link></li>
            <li><Link to="/informacije.html">Informacije</Link></li>
            <li><Link to="/kontakt.html">Kontakt</Link></li>
          </ul>
        </nav>
        <p className="site-footer__avtorske"><small>&copy; 2026 Okrepčevalnica Grega Žar</small></p>
      </div>
    </footer>
  )
}

export default Footer
