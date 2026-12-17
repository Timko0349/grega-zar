import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useDokument from '../hooks/useDokument.js'
import '../css/index.css'

function dvomestno(stevilo) {
  return String(stevilo).padStart(2, '0')
}

function pozdravZaUro(h) {
  if (h < 12) {
    return 'Dobro jutro'
  }
  if (h < 18) {
    return 'Dober dan'
  }
  return 'Dober večer'
}

function formatirajUro(zdaj) {
  return (
    dvomestno(zdaj.getHours()) + ':' +
    dvomestno(zdaj.getMinutes()) + ':' +
    dvomestno(zdaj.getSeconds())
  )
}

function PozdravInUra() {
  const [zdaj, setZdaj] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => {
      setZdaj(new Date())
    }, 1000)

    return () => window.clearInterval(id)
  }, [])

  return (
    <p className="hero__pozdrav">
      <span id="pozdrav">{pozdravZaUro(zdaj.getHours())}</span> — <time id="ura">{formatirajUro(zdaj)}</time>
    </p>
  )
}

function Domov() {
  useDokument(
    'Okrepčevalnica Grega Žar — hitra hrana v Sp. Dupleku',
    'Okrepčevalnica Grega Žar pripravlja hitro hrano za vse obiskovalce bencinske črpalke INA v Spodnjem Dupleku. Odprto od ponedeljka do sobote.',
  )

  return (
    <>
      <section className="hero" aria-labelledby="naslov-strani">
        <div className="container hero__inner">
          <div className="hero__besedilo">
            <PozdravInUra />
            <p className="kicker">Hitra hrana · ob glavni cesti Maribor - Ptuj</p>
            <h1 className="hero__naslov" id="naslov-strani">Okrepčevalnica Grega Žar</h1>
            <p className="hero__uvod">
              Okrepčevalnica Grega Žar je majhna gostinska točka ob bencinski
              črpalki INA v Spodnjem Dupleku. Ukvarjamo se s pripravo hitre hrane,
              ki jo pripravimo sproti in jo lahko pojeste na kraju samem ali
              vzamete s seboj na pot.
            </p>
            <div className="hero__cta">
              <a className="gumb gumb--primarni" href="tel:+38641267363">Pokliči 041 267 363</a>
              <Link className="gumb gumb--sekundarni" to="/informacije.html">Odpiralni čas in lokacija</Link>
            </div>
          </div>

          <figure className="foto hero__foto">
            <img src="slike/okrepcevalnica-zunanjost.svg"
                 alt="Rdeč napis Grega Žar na rumeni fasadi okrepčevalnice."
                 width="756" height="641" />
          </figure>
        </div>
      </section>

      <section className="sekcija">
        <div className="container">
          <h2>Trije razlogi za postanek</h2>
          <p className="uvod">Kratek obrok, ki ne vzame več kot nekaj minut.</p>

          <ul className="kartice">
            <li className="kartica">
              <span className="kartica__stevilka" aria-hidden="true">01</span>
              <h3>Sproti pripravljeno</h3>
              <p>
                Jedi pripravimo po naročilu, tik preden jih prevzamete.
                Obrok je zato svež, postopek pa ostane dovolj hiter za
                kratek postanek.
              </p>
            </li>
            <li className="kartica">
              <span className="kartica__stevilka" aria-hidden="true">02</span>
              <h3>Za ljudi na poti</h3>
              <p>
                Nahajamo se ob bencinskem servisu INA v Spodnjem Dupleku,
                na relaciji Maribor–Ptuj, zato se ustavite med tankanjem
                ali na poti.
              </p>
            </li>
            <li className="kartica">
              <span className="kartica__stevilka" aria-hidden="true">03</span>
              <h3>Brez rezervacije</h3>
              <p>
                Za obisk ni potrebna predhodna prijava. Dovolj je, da
                pridete v času obratovanja in naročilo oddate osebju.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="sekcija">
        <div className="container sekcija--razdeljena">
          <div className="sekcija__blok">
            <h2>O okrepčevalnici</h2>
            <p>
              Gre za manjšo okrepčevalnico, ki jo vodi lastnik osebno. Ponudba
              je osredotočena na hitro pripravljene jedi, ki jih gostje
              naročijo in prevzamejo brez dolgega čakanja. Takšna ponudba je
              še posebej priročna za ljudi, ki so na poti in imajo za postanek
              na voljo le nekaj minut.
            </p>
            <p>
              Okrepčevalnica se nahaja v bližini bencinske črpalke INA, zato jo
              obiskovalci zlahka opazijo med tankanjem goriva in krajšim
              počitkom. Natančen opis ponudbe najdeš na podstrani{' '}
              <Link to="/dejavnost.html">Dejavnost</Link>.
            </p>
          </div>

          <div className="sekcija__blok">
            <h2>Komu je namenjena</h2>
            <p>
              Okrepčevalnica je namenjena vsem, ne glede na to, ali se ustavijo
              le za nekaj minut ali pa si vzamejo daljši odmor. Najpogosteje
              jo obiščejo:
            </p>
            <ul className="seznam-kljukice">
              <li>vozniki in potniki, ki so na poti in si želijo topel obrok,</li>
              <li>domačini iz Spodnjega Dupleka in okolice,</li>
              <li>vsi, ki si želijo hitro pripravljeno hrano brez rezervacije.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sekcija">
        <div className="container">
          <h2>Kam naprej</h2>

          <ul className="povezave-kartice">
            <li>
              <Link to="/dejavnost.html">
                <span className="povezave-kartice__naslov">Dejavnost</span>
                <span className="povezave-kartice__opis">Kaj pripravljamo in kako poteka obisk.</span>
                <span className="povezave-kartice__puscica" aria-hidden="true">→</span>
              </Link>
            </li>
            <li>
              <Link to="/informacije.html">
                <span className="povezave-kartice__naslov">Informacije</span>
                <span className="povezave-kartice__opis">Odpiralni čas, lokacija in pot do nas.</span>
                <span className="povezave-kartice__puscica" aria-hidden="true">→</span>
              </Link>
            </li>
            <li>
              <Link to="/kontakt.html">
                <span className="povezave-kartice__naslov">Kontakt</span>
                <span className="povezave-kartice__opis">Telefonska številka in kontaktni obrazec.</span>
                <span className="povezave-kartice__puscica" aria-hidden="true">→</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="trak" aria-label="Kontaktni podatki">
        <div className="container trak__inner">
          <p>Sp. Duplek, Cesta 4. Julija 69 · odprto od ponedeljka do sobote</p>
          <a className="gumb gumb--sekundarni" href="tel:+38641267363">Pokliči: 041 267 363</a>
        </div>
      </section>
    </>
  )
}

export default Domov
