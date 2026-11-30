let instancePromise

export async function loadWasm() {
  if (!instancePromise) instancePromise = (async () => {
    const response = await fetch('/wasm/transim.js')
    if (!response.ok) throw new Error('Build C/WASM belum ditemukan.')
    const blobUrl = URL.createObjectURL(new Blob([await response.text()], { type:'text/javascript' }))
    try {
      const { default: factory } = await import(/* @vite-ignore */ blobUrl)
      return await factory({ locateFile: file => `/wasm/${file}` })
    } finally { URL.revokeObjectURL(blobUrl) }
  })()
  const module = await instancePromise
  const kind = { Single: 1, Double: 2, Circular: 3 }
  return {
    create(type, stops) {
      if (!module._sim_init(kind[type])) throw new Error('Gagal menginisialisasi list.')
      for (const stop of stops) {
        const ptr = module.stringToNewUTF8(stop.id)
        try { if (!module._sim_append(ptr)) throw new Error('Gagal mengalokasikan node C.') }
        finally { module._free(ptr) }
      }
      if (!module._sim_valid()) throw new Error('Validasi pointer C gagal.')
    },
    step(direction) {
      const result = module._sim_step(direction)
      const raw = module.UTF8ToString(module._sim_snapshot())
      const snap = JSON.parse(raw)
      if (!snap.valid) throw new Error(snap.error)
      if (result === -2) return { ...snap, boundary: 'Arah pointer ini tidak tersedia.' }
      if (result === 0 && !snap.completed) return { ...snap, boundary: 'Tidak ada node berikutnya.' }
      return { ...snap, event: result === 0 ? 'NEXT = NULL · perjalanan selesai.' : `Bus tiba di ${snap.nodes[snap.position].id}. NEXT → ${snap.nodes[snap.position].next}.` }
    },
    restore(position, lap, visitedIndexes = []) {
      if (!module._sim_restore(position, lap)) throw new Error('Posisi simulasi tersimpan tidak valid.')
      for (const index of visitedIndexes) if (!module._sim_mark_visited(index)) throw new Error('Status node tersimpan tidak valid.')
    },
    snapshot() { const value = JSON.parse(module.UTF8ToString(module._sim_snapshot())); if (!value.valid) throw new Error(value.error); return value },
    destroy() { module._sim_free() },
  }
}
