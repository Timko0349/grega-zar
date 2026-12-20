import { useEffect } from 'react'

function useDokument(naslov, opis) {
  useEffect(() => {
    document.title = naslov

    let meta = document.querySelector('meta[name="description"]')

    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }

    meta.setAttribute('content', opis)
  }, [naslov, opis])
}

export default useDokument
