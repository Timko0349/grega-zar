import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Domov from './pages/Domov.jsx'
import Dejavnost from './pages/Dejavnost.jsx'
import Ponudba from './pages/Ponudba.jsx'
import Storitev from './pages/Storitev.jsx'
import Informacije from './pages/Informacije.jsx'
import Kontakt from './pages/Kontakt.jsx'
import StranNeObstaja from './pages/StranNeObstaja.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/index.html" replace />} />
        <Route path="/index.html" element={<Domov />} />
        <Route path="/dejavnost.html" element={<Dejavnost />} />
        <Route path="/ponudba.html" element={<Ponudba />} />
        <Route path="/ponudba" element={<Navigate to="/ponudba.html" replace />} />
        <Route path="/ponudba/:id" element={<Storitev />} />
        <Route path="/informacije.html" element={<Informacije />} />
        <Route path="/kontakt.html" element={<Kontakt />} />
        <Route path="*" element={<StranNeObstaja />} />
      </Route>
    </Routes>
  )
}

export default App
