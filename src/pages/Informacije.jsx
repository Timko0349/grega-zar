import { useState } from 'react'
import { Link } from 'react-router-dom'
import useDokument from '../hooks/useDokument.js'
import '../css/informacije.css'

const dnevi = [
  { dan: 'Ponedeljek', odprto: '13.00–20.00' },
  { dan: 'Torek', odprto: '11.00–20.00' },
  { dan: 'Sreda', odprto: '11.00–20.00' },
  { dan: 'Četrtek', odprto: '11.00–20.00' },
  { dan: 'Petek', odprto: '11.00–20.00' },
  { dan: 'Sobota', odprto: '13.00–20.00' },
  { dan: 'Nedelja', odprto: 'zaprto', zaprto: true },
  { dan: 'Prazniki', odprto: 'zaprto', zaprto: true },
]

function beriStevilo(vrednost, najmanj, najvec) {
  const ocisceno = String(vrednost).trim()

  if (ocisceno === '') {
    return null
  }

  const stevilo = Number(ocisceno)

  if (!Number.isInteger(stevilo) || stevilo < najmanj || stevilo > najvec) {
    return null
  }

  return stevilo
}

function izracunajCas(narocila, priprava) {
  const minute = narocila * priprava

  let vrednost = minute + ' min'

  if (minute >= 60) {
    const ure = Math.floor(minute / 60)
    const ostalo = minute % 60
    vrednost += ' (' + ure + ' h' + (ostalo > 0 ? ' ' + ostalo + ' min' : '') + ')'
  }

  if (narocila === 0) {
    return {
      vrednost,
      opis: 'Pred tabo ni naročil, zato ni čakanja.',
    }
  }

  return {
    vrednost,
    opis:
      'Število naročil pred tabo: ' + narocila +
      ' · čas priprave enega naročila: ' + priprava + ' min.',
  }
}

function KalkulatorCakanja() {
  const [narocila, setNarocila] = useState('3')
  const [priprava, setPriprava] = useState('5')
  const [rezultat, setRezultat] = useState({
    vrednost: '–',
    opis: 'Vnesi podatke in pritisni »Izračunaj«.',
  })

  function obOddaji(dogodek) {
    dogodek.preventDefault()

    const steviloNarocil = beriStevilo(narocila, 0, 30)
    const casPriprave = beriStevilo(priprava, 1, 60)

    if (steviloNarocil === null || casPriprave === null) {
      setRezultat({
        vrednost: '–',
        opis: 'Vnesi veljavni števili: naročila med 0 in 30, čas priprave med 1 in 60 minut.',
      })
      return
    }

    setRezultat(izracunajCas(steviloNarocil, casPriprave))
  }

  return (
    <>
      <form className="obrazec" id="kalkulator" onSubmit={obOddaji}>
        <fieldset>
          <legend>Podatki o naročilu</legend>

          <div className="polje">
            <label htmlFor="narocila">Število naročil pred tabo</label>
            <input type="number" id="narocila" name="narocila"
                   min="0" max="30" step="1" value={narocila}
                   onChange={(dogodek) => setNarocila(dogodek.target.value)}
                   inputMode="numeric" required />
          </div>

          <div className="polje">
            <label htmlFor="priprava">Povprečni čas priprave enega naročila (min)</label>
            <input type="number" id="priprava" name="priprava"
                   min="1" max="60" step="1" value={priprava}
                   onChange={(dogodek) => setPriprava(dogodek.target.value)}
                   inputMode="numeric" required />
          </div>
        </fieldset>

        <div className="gumbi">
          <button className="gumb gumb--primarni" type="submit">Izračunaj</button>
        </div>
      </form>

      <div className="poudarek" aria-live="polite">
        <p className="poudarek__oznaka">Predvideni čas čakanja</p>
        <p className="poudarek__vrednost" id="rezultat">{rezultat.vrednost}</p>
        <p className="poudarek__opomba" id="rezultat-opis">
          {rezultat.opis}
        </p>
      </div>
    </>
  )
}

function Informacije() {
  useDokument(
    'Informacije — Okrepčevalnica Grega Žar',
    'Odpiralni čas, lokacija in pot do okrepčevalnice Grega Žar na bencinski črpalki INA v Spodnjem Dupleku. Odprto od ponedeljka do sobote, ob nedeljah in praznikih zaprto.',
  )

  return (
    <div className="container">
      <header className="glava-strani">
        <p className="kicker">Informacije</p>
        <h1>Odpiralni čas, lokacija in pot do nas</h1>
        <p className="uvod">
          Vse, kar potrebuješ pred obiskom: kdaj je odprto, kje stoji
          okrepčevalnica in kako do nje.
        </p>
      </header>

      <section className="sekcija">
        <h2>Odpiralni čas</h2>

        <div className="poudarek">
          <p className="poudarek__oznaka">Odprto</p>
          <p className="poudarek__vrednost">Pon–sob</p>
          <p className="poudarek__opomba">Ob nedeljah in praznikih je zaprto.</p>
        </div>

        <div className="tabela-ovoj" role="region" aria-label="Odpiralni čas, drsna tabela" tabIndex="0">
          <table>
            <caption>Odpiralni čas okrepčevalnice Grega Žar</caption>
            <thead>
              <tr>
                <th scope="col">Dan</th>
                <th scope="col">Odprto</th>
              </tr>
            </thead>
            <tbody>
              {dnevi.map((dan) => (
                <tr key={dan.dan} className={dan.zaprto ? 'zaprto' : undefined}>
                  <th scope="row">{dan.dan}</th>
                  <td>{dan.odprto}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="2">Za morebitne spremembe pokliči{' '}
                  <a href="tel:+38641267363">041 267 363</a>.</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      <section className="sekcija">
        <h2>Lokacija</h2>

        <ul className="podatki">
          <li className="podatek">
            <span className="podatek__oznaka">Naslov</span>
            <span className="podatek__vrednost">Sp. Duplek, Cesta 4. Julija 69</span>
          </li>
          <li className="podatek">
            <span className="podatek__oznaka">Telefon</span>
            <span className="podatek__vrednost"><a href="tel:+38641267363">041 267 363</a></span>
          </li>
          <li className="podatek">
            <span className="podatek__oznaka">Kje</span>
            <span className="podatek__vrednost">Ob bencinskem servisu INA</span>
          </li>
        </ul>

        <figure className="foto foto--siroko">
          <img src="slike/bencinska-crpalka.svg"
               alt="Satelitski posnetek okolice z označeno lokacijo okrepčevalnice v Spodnjem Dupleku."
               width="1123" height="633" />
        </figure>

        <p>
          Okrepčevalnica se nahaja neposredno ob bencinskem servisu INA v
          Spodnjem Dupleku, zato jo najlažje najdeš skupaj z bencinsko
          črpalko.
        </p>
      </section>

      <section className="sekcija">
        <h2>Kako do nas</h2>

        <ul className="seznam-markirji">
          <li><strong>Z avtomobilom:</strong> na glavni cesti relacija Maribor–Ptuj.</li>
          <li><strong>S parkirišča:</strong> parkiraj na parkirišču tik ob okrepčevalnici.</li>
          <li><strong>Z navigacijo:</strong> točen prikaz lokacije in poti je na{' '}
            <a href="https://zemljevid.najdi.si/podjetje/3682706001/grega-zar-gregor-kokol-sp"
               target="_blank" rel="noopener">zemljevidu Najdi.si</a>.</li>
        </ul>
      </section>

      <section className="sekcija">
        <h2>Izračun čakanja</h2>
        <p className="uvod">
          Vnesi, koliko naročil je pred tabo, in povprečni čas priprave
          enega naročila. Izračunamo predvideni čas čakanja.
        </p>

        <KalkulatorCakanja />
      </section>

      <section className="sekcija">
        <h2>Način vključitve</h2>
        <p>
          Za obisk ni potrebna predhodna prijava ali rezervacija. Dovolj je,
          da prideš v času obratovanja in naročilo oddaš osebju. Če želiš
          kaj preveriti pred obiskom, pokliči ali oddaj sporočilo prek{' '}
          <Link to="/kontakt.html">kontaktnega obrazca</Link>.
        </p>
      </section>
    </div>
  )
}

export default Informacije
