function FiltriStoritev({
  filtri,
  kategorije,
  steviloPrikazanih,
  steviloVseh,
  naSpremembo,
  naPonastavitev,
}) {
  return (
    <section className="filtri" aria-label="Iskanje in filtriranje ponudbe">
      <div className="filtri__mreza">
        <div className="polje filtri__iskanje">
          <label htmlFor="iskanje">Iskanje po nazivu</label>
          <input
            type="search"
            id="iskanje"
            value={filtri.iskanje}
            onChange={(dogodek) => naSpremembo('iskanje', dogodek.target.value)}
            placeholder="Npr. burger"
          />
        </div>

        <div className="polje">
          <label htmlFor="kategorija">Kategorija</label>
          <select
            id="kategorija"
            value={filtri.kategorija}
            onChange={(dogodek) => naSpremembo('kategorija', dogodek.target.value)}
          >
            <option value="vse">Vse kategorije</option>
            {kategorije.map((kategorija) => (
              <option key={kategorija} value={kategorija}>{kategorija}</option>
            ))}
          </select>
        </div>

        <div className="polje">
          <label htmlFor="cena-od">Cena od (EUR)</label>
          <input
            type="number"
            id="cena-od"
            min="0"
            step="0.5"
            value={filtri.cenaOd}
            onChange={(dogodek) => naSpremembo('cenaOd', dogodek.target.value)}
            placeholder="0"
          />
        </div>

        <div className="polje">
          <label htmlFor="cena-do">Cena do (EUR)</label>
          <input
            type="number"
            id="cena-do"
            min="0"
            step="0.5"
            value={filtri.cenaDo}
            onChange={(dogodek) => naSpremembo('cenaDo', dogodek.target.value)}
            placeholder="20"
          />
        </div>

        <div className="polje">
          <label htmlFor="razpolozljivost">Razpoložljivost</label>
          <select
            id="razpolozljivost"
            value={filtri.razpolozljivost}
            onChange={(dogodek) => naSpremembo('razpolozljivost', dogodek.target.value)}
          >
            <option value="vse">Vse</option>
            <option value="da">Na voljo</option>
            <option value="ne">Ni na voljo</option>
          </select>
        </div>

        <div className="polje">
          <label htmlFor="sortiranje">Razvrsti po</label>
          <select
            id="sortiranje"
            value={filtri.sortiranje}
            onChange={(dogodek) => naSpremembo('sortiranje', dogodek.target.value)}
          >
            <option value="privzeto">Privzeto</option>
            <option value="naziv-asc">Naziv (A–Ž)</option>
            <option value="naziv-desc">Naziv (Ž–A)</option>
            <option value="cena-asc">Cena (naraščajoče)</option>
            <option value="cena-desc">Cena (padajoče)</option>
          </select>
        </div>
      </div>

      <div className="filtri__noga">
        <p className="filtri__stevec" aria-live="polite">
          Prikazanih <strong>{steviloPrikazanih}</strong> od <strong>{steviloVseh}</strong> storitev
        </p>
        <button className="gumb gumb--sekundarni" type="button" onClick={naPonastavitev}>
          Ponastavi filtre
        </button>
      </div>
    </section>
  )
}

export default FiltriStoritev
