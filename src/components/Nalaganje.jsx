function Nalaganje({ besedilo = 'Nalagam podatke …' }) {
  return (
    <div className="stanje" role="status" aria-live="polite">
      <span className="stanje__vrtavka" aria-hidden="true"></span>
      <p>{besedilo}</p>
    </div>
  )
}

export default Nalaganje
