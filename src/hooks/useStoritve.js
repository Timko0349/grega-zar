import { useCallback, useEffect, useState } from 'react'
import { pridobiStoritve, jePreklicanaNapaka } from '../services/api.js'

function useStoritve() {
  const [storitve, setStoritve] = useState([])
  const [nalaganje, setNalaganje] = useState(true)
  const [napaka, setNapaka] = useState(null)
  const [poskus, setPoskus] = useState(0)

  const ponovi = useCallback(() => {
    setPoskus((vrednost) => vrednost + 1)
  }, [])

  useEffect(() => {
    const krmilnik = new AbortController()
    let aktiven = true

    async function nalozi() {
      setNalaganje(true)
      setNapaka(null)

      try {
        const podatki = await pridobiStoritve(krmilnik.signal)

        if (aktiven) {
          setStoritve(podatki)
        }
      } catch (e) {
        if (!aktiven || jePreklicanaNapaka(e)) {
          return
        }

        setNapaka('Ponudbe trenutno ni mogoče naložiti. Preveri, ali API strežnik teče.')
      } finally {
        if (aktiven) {
          setNalaganje(false)
        }
      }
    }

    nalozi()

    return () => {
      aktiven = false
      krmilnik.abort()
    }
  }, [poskus])

  return { storitve, nalaganje, napaka, ponovi }
}

export default useStoritve
