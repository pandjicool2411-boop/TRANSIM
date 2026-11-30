export const STORAGE_KEY = 'transim:data:v1'
export const emptyData = () => ({ version: 1, routes: [], stops: [], usedRouteCodes: [], usedStopCodes: [], history: [], quizzes: {}, learning: {}, theme: 'light' })

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyData()
    const parsed = JSON.parse(raw)
    if (parsed?.version !== 1 || !Array.isArray(parsed.routes) || !Array.isArray(parsed.stops) || !Array.isArray(parsed.history)) throw new Error('Struktur data tidak dikenali.')
    validateImport(parsed)
    return { ...emptyData(), ...parsed }
  } catch (error) {
    console.error('TRANSIM storage:', error)
    return { ...emptyData(), storageError: error.message || 'Data tersimpan tidak bisa dibaca.' }
  }
}

export function saveData(data) {
  if (data.storageError) return true
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); return true }
  catch (error) { console.error('TRANSIM storage write:', error); return false }
}

export function validateImport(data) {
  if (!data || data.version !== 1) throw new Error('Versi file tidak didukung.')
  for (const key of ['routes', 'stops', 'history']) if (!Array.isArray(data[key])) throw new Error(`Bagian ${key} harus berupa daftar.`)
  if (!data.quizzes || typeof data.quizzes !== 'object' || Array.isArray(data.quizzes)) throw new Error('Bagian quizzes tidak valid.')
  const stopIds = new Set(data.stops.map(s => s.id))
  if (stopIds.size !== data.stops.length) throw new Error('ID halte duplikat.')
  if (data.stops.some(s => typeof s.id !== 'string' || !s.id || typeof s.name !== 'string' || !/^ST-\d{3,}$/.test(s.code))) throw new Error('Data halte atau kode halte tidak valid.')
  const routeIds = new Set(data.routes.map(r => r.id))
  if (routeIds.size !== data.routes.length) throw new Error('ID rute duplikat.')
  if (data.routes.some(r => typeof r.id !== 'string' || !r.id || typeof r.name !== 'string' || !/^TR-\d{3,}$/.test(r.code))) throw new Error('Data rute atau kode rute tidak valid.')
  const codes = data.routes.map(r => r.code)
  if (new Set(codes).size !== codes.length) throw new Error('Kode rute duplikat.')
  const stopCodes = data.stops.map(s => s.code)
  if (new Set(stopCodes).size !== stopCodes.length) throw new Error('Kode halte duplikat.')
  for (const route of data.routes) {
    if (!Array.isArray(route.stopIds) || route.stopIds.some(id => !stopIds.has(id))) throw new Error(`Relasi halte pada ${route.name || route.code} tidak valid.`)
    if (new Set(route.stopIds).size !== route.stopIds.length) throw new Error(`Rute ${route.code} memiliki ID halte berulang.`)
    if (route.stopIds.length < 2) throw new Error(`Rute ${route.code} harus memiliki minimal dua halte.`)
  }
  if (data.history.some(h => !h || typeof h.id !== 'string' || typeof h.routeName !== 'string' || !['Single','Double','Circular'].includes(h.type) || !['completed','stopped'].includes(h.status) || !Array.isArray(h.log))) throw new Error('Data riwayat simulasi tidak valid.')
  if (data.usedRouteCodes && data.routes.some(r => !data.usedRouteCodes.includes(r.code))) throw new Error('Register kode rute tidak lengkap.')
  if (data.usedStopCodes && data.stops.some(s => !data.usedStopCodes.includes(s.code))) throw new Error('Register kode halte tidak lengkap.')
  return true
}

export function nextCode(prefix, used) {
  let n = 1
  while (used.includes(`${prefix}-${String(n).padStart(3, '0')}`)) n++
  return `${prefix}-${String(n).padStart(3, '0')}`
}
