const oblikovalnikCene = new Intl.NumberFormat('sl-SI', {
  style: 'currency',
  currency: 'EUR',
})

export function formatirajCeno(cena) {
  return oblikovalnikCene.format(Number(cena))
}

export function formatirajAlergene(alergeni) {
  if (!alergeni || alergeni.length === 0) {
    return 'Brez navedenih alergenov'
  }

  return alergeni.join(', ')
}
