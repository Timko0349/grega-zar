import { useCallback, useEffect, useState } from 'react'
import { pridobiStoritev, jePreklicanaNapaka } from '../services/api.js'

function useStoritev(id) {
  const [storitev, setStoritev] = useState(null)
  const [nalaganje, setNalaganje] = useState(true)
  const [napaka, setNapaka] = useState(null)
  const [neObstaja, setNeObstaja] = useState(false)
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
      setNeObstaja(false)
      setStoritev(null)

      try {
        const podatki = await pridobiStoritev(id, krmilnik.signal)

        if (aktiven) {
          setStoritev(podatki)
        }
      } catch (e) {
        if (!aktiven || jePreklicanaNapaka(e)) {
          return
        }

        if (e.response?.status === 404) {
          setNeObstaja(true)
        } else {
          setNapaka('Podatkov o storitvi trenutno ni mogoče naložiti. Preveri, ali API strežnik teče.')
        }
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
  }, [id, poskus])

  return { storitev, nalaganje, napaka, neObstaja, ponovi }
}

export default useStoritev
