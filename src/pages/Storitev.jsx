import { Link, useParams } from 'react-router-dom'
import useDokument from '../hooks/useDokument.js'
import useStoritev from '../hooks/useStoritev.js'
import Nalaganje from '../components/Nalaganje.jsx'
import Napaka from '../components/Napaka.jsx'
import OznakaRazpolozljivosti from '../components/OznakaRazpolozljivosti.jsx'
import { formatirajCeno, formatirajAlergene } from '../utils/format.js'
import '../css/storitev.css'

function Storitev() {
  const { id } = useParams()
  const { storitev, nalaganje, napaka, neObstaja, ponovi } = useStoritev(id)

  useDokument(
    storitev ? `${storitev.naziv} — Okrepčevalnica Grega Žar` : 'Storitev — Okrepčevalnica Grega Žar',
    storitev ? storitev.opis : 'Podrobnosti izbrane storitve okrepčevalnice Grega Žar.',
  )

  return (
    <div className="container">
      <p className="povezava-nazaj">
        <Link to="/ponudba.html">← Nazaj na ponudbo</Link>
      </p>

      {nalaganje && <Nalaganje besedilo="Nalagam podrobnosti storitve …" />}

      {!nalaganje && neObstaja && (
        <section className="stanje stanje--prazno" aria-labelledby="ne-obstaja-naslov">
          <h1 id="ne-obstaja-naslov">Storitev ne obstaja</h1>
          <p>
            Storitve s številko {id} ni v naši ponudbi. Oglej si celotno
            ponudbo ali se vrni na domačo stran.
          </p>
          <div className="gumbi">
            <Link className="gumb gumb--primarni" to="/ponudba.html">Na ponudbo</Link>
            <Link className="gumb gumb--sekundarni" to="/index.html">Domov</Link>
          </div>
        </section>
      )}

      {!nalaganje && !neObstaja && napaka && (
        <Napaka sporocilo={napaka} naPonovi={ponovi} />
      )}

      {!nalaganje && !neObstaja && !napaka && storitev && (
        <article className="storitev-podrobno" aria-labelledby="storitev-naslov">
          <div className="storitev-podrobno__slika-ovoj">
            <img
              className="storitev-podrobno__slika"
              src={storitev.slika}
              alt={storitev.naziv}
            />
          </div>

          <div className="storitev-podrobno__vsebina">
            <div className="storitev-podrobno__oznake">
              <span className="storitev-podrobno__kategorija">{storitev.kategorija}</span>
              <OznakaRazpolozljivosti razpolozljivost={storitev.razpolozljivost} />
            </div>

            <h1 id="storitev-naslov">{storitev.naziv}</h1>
            <p className="storitev-podrobno__cena">{formatirajCeno(storitev.cena)}</p>
            <p className="storitev-podrobno__opis">{storitev.opis}</p>

            <dl className="storitev-podrobno__podatki">
              <div>
                <dt>Šifra</dt>
                <dd>{storitev.id}</dd>
              </div>
              <div>
                <dt>Kategorija</dt>
                <dd>{storitev.kategorija}</dd>
              </div>
              <div>
                <dt>Cena</dt>
                <dd>{formatirajCeno(storitev.cena)}</dd>
              </div>
              <div>
                <dt>Čas priprave</dt>
                <dd>{storitev.casPriprave} min</dd>
              </div>
              <div>
                <dt>Razpoložljivost</dt>
                <dd>{storitev.razpolozljivost ? 'Na voljo' : 'Ni na voljo'}</dd>
              </div>
              <div>
                <dt>Alergeni</dt>
                <dd>{formatirajAlergene(storitev.alergeni)}</dd>
              </div>
              <div>
                <dt>Pikantno</dt>
                <dd>{storitev.pikantno ? 'Da' : 'Ne'}</dd>
              </div>
            </dl>
          </div>
        </article>
      )}
    </div>
  )
}

export default Storitev
