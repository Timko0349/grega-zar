import { useMemo, useState } from 'react'
import useDokument from '../hooks/useDokument.js'
import useStoritve from '../hooks/useStoritve.js'
import FiltriStoritev from '../components/FiltriStoritev.jsx'
import StoritevKartica from '../components/StoritevKartica.jsx'
import Nalaganje from '../components/Nalaganje.jsx'
import Napaka from '../components/Napaka.jsx'
import '../css/ponudba.css'

const zacetniFiltri = {
  iskanje: '',
  kategorija: 'vse',
  cenaOd: '',
  cenaDo: '',
  razpolozljivost: 'vse',
  sortiranje: 'privzeto',
}

function pretvoriCeno(vrednost) {
  if (vrednost.trim() === '') {
    return null
  }

  const stevilo = Number(vrednost)

  return Number.isFinite(stevilo) ? stevilo : null
}

function Ponudba() {
  useDokument(
    'Ponudba — Okrepčevalnica Grega Žar',
    'Preglej ponudbo okrepčevalnice Grega Žar: burgerje, glavne jedi, priloge in pijače. Išči, filtriraj in razvrsti storitve.',
  )

  const { storitve, nalaganje, napaka, ponovi } = useStoritve()
  const [filtri, setFiltri] = useState(zacetniFiltri)

  const kategorije = useMemo(() => {
    return [...new Set(storitve.map((storitev) => storitev.kategorija))]
  }, [storitve])

  const filtriraneStoritve = useMemo(() => {
    const iskanje = filtri.iskanje.trim().toLowerCase()
    const cenaOd = pretvoriCeno(filtri.cenaOd)
    const cenaDo = pretvoriCeno(filtri.cenaDo)

    const rezultat = storitve.filter((storitev) => {
      if (iskanje && !storitev.naziv.toLowerCase().includes(iskanje)) {
        return false
      }

      if (filtri.kategorija !== 'vse' && storitev.kategorija !== filtri.kategorija) {
        return false
      }

      if (cenaOd !== null && storitev.cena < cenaOd) {
        return false
      }

      if (cenaDo !== null && storitev.cena > cenaDo) {
        return false
      }

      if (filtri.razpolozljivost === 'da' && !storitev.razpolozljivost) {
        return false
      }

      if (filtri.razpolozljivost === 'ne' && storitev.razpolozljivost) {
        return false
      }

      return true
    })

    switch (filtri.sortiranje) {
      case 'naziv-asc':
        return [...rezultat].sort((a, b) => a.naziv.localeCompare(b.naziv, 'sl'))
      case 'naziv-desc':
        return [...rezultat].sort((a, b) => b.naziv.localeCompare(a.naziv, 'sl'))
      case 'cena-asc':
        return [...rezultat].sort((a, b) => a.cena - b.cena)
      case 'cena-desc':
        return [...rezultat].sort((a, b) => b.cena - a.cena)
      default:
        return rezultat
    }
  }, [storitve, filtri])

  function spremeniFilter(polje, vrednost) {
    setFiltri((prejsnji) => ({
      ...prejsnji,
      [polje]: vrednost,
    }))
  }

  function ponastaviFiltre() {
    setFiltri(zacetniFiltri)
  }

  return (
    <div className="container">
      <header className="glava-strani">
        <p className="kicker">Ponudba</p>
        <h1>Naša ponudba</h1>
        <p className="uvod">
          Preglej vse jedi in pijače okrepčevalnice Grega Žar. Poišči jed po
          nazivu, filtriraj po kategoriji, ceni in razpoložljivosti ter
          razvrsti rezultate.
        </p>
      </header>

      {nalaganje && <Nalaganje besedilo="Nalagam ponudbo …" />}

      {!nalaganje && napaka && <Napaka sporocilo={napaka} naPonovi={ponovi} />}

      {!nalaganje && !napaka && storitve.length === 0 && (
        <p className="stanje">Trenutno ni objavljenih storitev.</p>
      )}

      {!nalaganje && !napaka && storitve.length > 0 && (
        <>
          <FiltriStoritev
            filtri={filtri}
            kategorije={kategorije}
            steviloPrikazanih={filtriraneStoritve.length}
            steviloVseh={storitve.length}
            naSpremembo={spremeniFilter}
            naPonastavitev={ponastaviFiltre}
          />

          {filtriraneStoritve.length === 0 ? (
            <div className="stanje stanje--prazno">
              <p>Za izbrane pogoje ni najdenih storitev.</p>
              <button className="gumb gumb--sekundarni" type="button" onClick={ponastaviFiltre}>
                Ponastavi filtre
              </button>
            </div>
          ) : (
            <div className="storitve-mreza">
              {filtriraneStoritve.map((storitev) => (
                <StoritevKartica key={storitev.id} storitev={storitev} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Ponudba
