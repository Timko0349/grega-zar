import { Link, NavLink } from 'react-router-dom'

const povezave = [
  { pot: '/index.html', naziv: 'Domov' },
  { pot: '/dejavnost.html', naziv: 'Dejavnost' },
  { pot: '/ponudba.html', naziv: 'Ponudba' },
  { pot: '/informacije.html', naziv: 'Informacije' },
  { pot: '/kontakt.html', naziv: 'Kontakt' },
]

function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <p className="brand">
          <Link className="brand__name" to="/index.html">Grega Žar</Link>
          <span className="brand__meta">Okrepčevalnica · Sp. Duplek<br />Cesta 4. Julija 69</span>
        </p>
        <nav className="site-nav" aria-label="Glavna navigacija">
          <ul className="site-nav__list">
            {povezave.map((povezava) => (
              <li key={povezava.pot}>
                <NavLink className="site-nav__link" to={povezava.pot}>
                  {povezava.naziv}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
