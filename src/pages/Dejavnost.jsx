import { Link } from 'react-router-dom'
import useDokument from '../hooks/useDokument.js'
import '../css/dejavnost.css'

const ponudba = [
  {
    naslov: 'Hamburger',
    opis: 'Sveže pečen kruhek, meso z žara, solata in hišna omaka.',
    priprava: '5–7 min',
    prostaMesta: 8,
  },
  {
    naslov: 'Cheeseburger',
    opis: 'Enako kot hamburger, a s sirom in rezino paradižnika.',
    priprava: '5–7 min',
    prostaMesta: 5,
  },
  {
    naslov: 'Cordon bleu',
    opis: 'Paniran zrezek, polnjen s sirom in šunko, s prilogo.',
    priprava: '8–10 min',
    prostaMesta: 0,
  },
  {
    naslov: 'Pommes',
    opis: 'Porcija ocvrtega krompirčka, pripravljena sproti.',
    priprava: '3–4 min',
    prostaMesta: 12,
  },
  {
    naslov: 'Puranji zrezek',
    opis: 'Puranji file z žara s prilogo pommesa.',
    priprava: '8–10 min',
    prostaMesta: 3,
  },
  {
    naslov: 'Hot dog',
    opis: 'Hrenovka v žemlji z kečapom, gorčico ali majonezo.',
    priprava: '4–6 min',
    prostaMesta: 0,
  },
]

function dvomestno(stevilo) {
  return String(stevilo).padStart(2, '0')
}

function Dejavnost() {
  useDokument(
    'Dejavnost — Okrepčevalnica Grega Žar',
    'Kaj pripravlja okrepčevalnica Grega Žar, komu je namenjena in kako poteka obisk. Hitra hrana, pripravljena sproti, na bencinski črpalki INA v Spodnjem Dupleku.',
  )

  return (
    <div className="container">
      <header className="glava-strani">
        <p className="kicker">Dejavnost</p>
        <h1>Kaj pripravljamo in kako poteka obisk</h1>
        <p className="uvod">
          Osnovna dejavnost okrepčevalnice Grega Žar je priprava hitre hrane.
          Ponudba je zasnovana tako, da gostje dobijo pripravljen obrok v
          kratkem času, brez naročanja vnaprej in brez rezervacije.
        </p>
      </header>

      <section className="razdelek">
        <div className="razdelek__glava">
          <span className="razdelek__stevilka" aria-hidden="true">01</span>
          <h2>Hitra hrana, pripravljena sproti</h2>
        </div>

        <div className="dvojcek">
          <figure className="foto">
            <img src="slike/hitra-hrana.svg"
                 alt="Krožnik s hitro hrano: pomfrit, ocvrte krogce, hrenovke in meso."
                 width="756" height="655" />
          </figure>

          <div className="dvojcek__besedilo">
            <p>
              Jedi pripravimo po naročilu, tik preden jih gost prevzame. Prav
              zato je obrok sveže pripravljen, hkrati pa postopek ostaja
              dovolj hiter za ljudi, ki so na poti. Ponudba je prilagojena
              temu, da jo je mogoče pripraviti in postreči v enem samem
              kratkem obisku.
            </p>
          </div>
        </div>
      </section>

      <section className="razdelek">
        <div className="razdelek__glava">
          <span className="razdelek__stevilka" aria-hidden="true">02</span>
          <h2>Kako poteka obisk</h2>
        </div>

        <p>Postopek je preprost in ne zahteva predhodne prijave:</p>

        <div className="koraki-ovoj">
          <ol className="koraki">
            <li>
              Pridi v okrepčevalnico v času obratovanja — odpiralni čas je
              objavljen na podstrani <Link to="/informacije.html">Informacije</Link>.
            </li>
            <li>Izberi jed in naročilo oddaj osebju okrepčevalnice.</li>
            <li>Počakaj, da je obrok pripravljen.</li>
            <li>Obrok prevzemi in ga pojej na kraju samem ali ga vzemi s seboj.</li>
          </ol>
        </div>

        <p>
          Če te zanima več o ponudbi ali želiš preveriti kaj pred obiskom,
          pokliči na <a href="tel:+38641267363">041 267 363</a> ali uporabi{' '}
          <Link to="/kontakt.html">kontaktni obrazec</Link>.
        </p>
      </section>

      <section className="razdelek">
        <div className="razdelek__glava">
          <span className="razdelek__stevilka" aria-hidden="true">03</span>
          <h2>Kje nas najdeš</h2>
        </div>

        <p>
          Okrepčevalnica Grega Žar je v Spodnjem Dupleku. Najhitrejši način,
          da preveriš lokacijo in pot, je zemljevid na portalu Najdi.si.
        </p>

        <p>
          <a className="gumb gumb--sekundarni"
             href="https://zemljevid.najdi.si/podjetje/3682706001/grega-zar-gregor-kokol-sp"
             target="_blank" rel="noopener">Grega Žar na zemljevidu Najdi.si</a>
        </p>
      </section>

      <section className="razdelek">
        <div className="razdelek__glava">
          <span className="razdelek__stevilka" aria-hidden="true">04</span>
          <h2>Dnevna ponudba</h2>
        </div>

        <p>
          Ponudba se pripravi po naročilu. Spodaj je pregled jedi in
          števila prostih porcij.
        </p>

        <ul className="kartice" id="seznam-dejavnosti">
          {ponudba.map((jed, indeks) => (
            <li className="kartica" key={jed.naslov}>
              <span className="kartica__stevilka" aria-hidden="true">{dvomestno(indeks + 1)}</span>
              <h3>{jed.naslov}</h3>
              <p>{jed.opis}</p>
              <p className="kartica__priprava">Priprava: {jed.priprava}</p>
              <p className={jed.prostaMesta === 0 ? 'kartica__mesta kartica__mesta--zasedeno' : 'kartica__mesta'}>
                Na voljo še: {jed.prostaMesta}
              </p>
            </li>
          ))}
        </ul>

        {ponudba.length === 0 && (
          <p className="uvod">Trenutno ni objavljene ponudbe.</p>
        )}
      </section>
    </div>
  )
}

export default Dejavnost
