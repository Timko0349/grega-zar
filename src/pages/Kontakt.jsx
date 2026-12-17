import { Link } from 'react-router-dom'
import useDokument from '../hooks/useDokument.js'
import '../css/kontakt.css'

function Kontakt() {
  useDokument(
    'Kontakt — Okrepčevalnica Grega Žar',
    'Kontaktni podatki okrepčevalnice Grega Žar v Spodnjem Dupleku in kontaktni obrazec za vprašanja, naročila in sporočila.',
  )

  return (
    <div className="container">
      <header className="glava-strani">
        <p className="kicker">Kontakt</p>
        <h1>Kontakt</h1>
        <p className="uvod">
          Za vprašanja o ponudbi, delovnem času ali naročilih nas lahko
          kontaktirate po telefonu. Na voljo je tudi kontaktni obrazec, s
          katerim lahko sporočilo oddaš kadar koli.
        </p>
      </header>

      <div className="kontakt-mreza">

        <div className="kontakt-podatki">
          <h2 className="kontakt-podatki__naslov">Kontaktni podatki</h2>
          <p>
            Okrepčevalnica Grega Žar<br />
            Sp. Duplek, Cesta 4. Julija 69
          </p>
          <p>
            <a className="kontakt-podatki__telefon" href="tel:+38641267363">041 267 363</a>
          </p>
          <p>
            Okrepčevalnica nima elektronskega naslova ali profilov na
            družbenih omrežjih, zato je telefon edini neposredni kontakt.
            Podatke o odpiralnem času najdeš na podstrani{' '}
            <Link to="/informacije.html">Informacije</Link>.
          </p>
        </div>

        <section aria-labelledby="obrazec-naslov">
          <h2 id="obrazec-naslov">Piši nam</h2>
          <p className="uvod">
            Izpolni obrazec in oddaj sporočilo. Polja, označena z zvezdico,
            so obvezna.
          </p>

          <form className="obrazec" action="#" method="post">
            <fieldset>
              <legend>Tvoji podatki</legend>

              <div className="polje">
                <label htmlFor="ime">Ime in priimek *</label>
                <input type="text" id="ime" name="ime" autoComplete="name"
                       required minLength="2" maxLength="60" />
              </div>

              <div className="polje">
                <label htmlFor="email">E-poštni naslov *</label>
                <input type="email" id="email" name="email" autoComplete="email"
                       required maxLength="120" placeholder="ime@primer.si" />
              </div>

              <div className="polje">
                <label htmlFor="telefon">Telefon (neobvezno)</label>
                <input type="tel" id="telefon" name="telefon"
                       autoComplete="tel" inputMode="tel" maxLength="20"
                       pattern="[0-9+ /()-]{6,20}" placeholder="041 000 000" />
              </div>
            </fieldset>

            <fieldset>
              <legend>Sporočilo</legend>

              <div className="polje">
                <label htmlFor="razlog">Razlog za stik *</label>
                <select id="razlog" name="razlog" required>
                  <option value="">— izberi razlog —</option>
                  <option value="narocilo">Naročilo hrane</option>
                  <option value="ponudba">Vprašanje o ponudbi</option>
                  <option value="delovni-cas">Vprašanje o delovnem času ali lokaciji</option>
                  <option value="pohvale">Pohvala ali pripomba</option>
                  <option value="drugo">Drugo</option>
                </select>
              </div>

              <div className="polje">
                <label htmlFor="sporocilo">Sporočilo *</label>
                <textarea id="sporocilo" name="sporocilo" rows="6"
                          required minLength="10" maxLength="1000"></textarea>
              </div>

              <div className="izbira">
                <input type="checkbox" id="soglasje" name="soglasje" value="da" required />
                <label htmlFor="soglasje">
                  Strinjam se, da se moji podatki uporabijo izključno za odgovor na to sporočilo.
                </label>
              </div>
            </fieldset>

            <div className="gumbi">
              <button className="gumb gumb--primarni" type="submit">Pošlji sporočilo</button>
              <button className="gumb gumb--sekundarni" type="reset">Počisti obrazec</button>
            </div>

            <p className="obrazec__opomba">
              Obrazec nima strežniške obdelave. Če potrebuješ hiter odgovor,
              pokliči na <a href="tel:+38641267363">041 267 363</a>.
            </p>
          </form>
        </section>

      </div>

      <section className="sekcija">
        <h2>Pred obiskom</h2>
        <p>
          Če se odločiš za obisk, preveri še{' '}
          <Link to="/informacije.html">odpiralni čas in lokacijo</Link>.
          Ob nedeljah in praznikih je okrepčevalnica zaprta.
        </p>
      </section>
    </div>
  )
}

export default Kontakt
