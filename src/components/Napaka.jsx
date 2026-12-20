function Napaka({ sporocilo, naPonovi }) {
  return (
    <div className="stanje stanje--napaka" role="alert">
      <p>{sporocilo}</p>
      {naPonovi && (
        <button className="gumb gumb--sekundarni" type="button" onClick={naPonovi}>
          Poskusi znova
        </button>
      )}
    </div>
  )
}

export default Napaka
