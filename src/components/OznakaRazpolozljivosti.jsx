function OznakaRazpolozljivosti({ razpolozljivost }) {
  const razred = razpolozljivost
    ? 'oznaka-razpolozljivosti oznaka-razpolozljivosti--da'
    : 'oznaka-razpolozljivosti oznaka-razpolozljivosti--ne'

  return (
    <span className={razred}>
      {razpolozljivost ? 'Na voljo' : 'Ni na voljo'}
    </span>
  )
}

export default OznakaRazpolozljivosti
