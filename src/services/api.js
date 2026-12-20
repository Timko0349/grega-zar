import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3001',
  timeout: 10000,
})

export async function pridobiStoritve(signal) {
  const odgovor = await api.get('/storitve', { signal })
  return odgovor.data
}

export async function pridobiStoritev(id, signal) {
  const odgovor = await api.get(`/storitve/${encodeURIComponent(id)}`, { signal })
  return odgovor.data
}

export function jePreklicanaNapaka(napaka) {
  return axios.isCancel(napaka) || napaka?.code === 'ERR_CANCELED'
}
