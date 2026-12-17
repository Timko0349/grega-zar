import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

function Layout() {
  return (
    <>
      <a className="skip-link" href="#vsebina">Preskoči na vsebino</a>
      <Header />
      <main id="vsebina">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
