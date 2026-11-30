import { useMemo, useState } from 'react'
import { Check, Copy, RotateCw } from 'lucide-react'
import listHeader from '../../engine/include/list.h?raw'
import listImplementation from '../../engine/src/list.c?raw'
import wasmFacade from '../../engine/src/wasm_api.c?raw'

const modes = [
  { name: 'Single', label: 'SINGLE LINKED LIST', description: 'NEXT menghubungkan node; NEXT pada TAIL adalah NULL.', value: 'LL_SINGLE' },
  { name: 'Double', label: 'DOUBLE LINKED LIST', description: 'NEXT dan PREV menghubungkan node; kedua ujung tidak melingkar.', value: 'LL_DOUBLE' },
  { name: 'Circular', label: 'CIRCULAR LINKED LIST', description: 'NEXT pada TAIL kembali ke HEAD untuk membentuk putaran.', value: 'LL_CIRCULAR' },
]

const operationNotes = [
  ['Inisialisasi', 'll_init(&list, LL_KIND)', 'Memulai struktur dengan jenis list yang dipilih.'],
  ['Buat node', 'll_insert_at(...)', 'Node dibuat internal memakai malloc saat penyisipan; tidak ada fungsi create-node publik.'],
  ['Insert First', 'll_insert_at(&list, 0, stop_id)', 'Posisi 0 menjadi HEAD.'],
  ['Insert Last', 'll_insert_tail(&list, stop_id)', 'Wrapper memakai ll_insert_at pada posisi size.'],
  ['Insert After', 'll_insert_at(&list, index + 1, stop_id)', 'Sisipkan di posisi sesudah indeks node yang dituju.'],
  ['Delete First', 'll_remove(&list, 0)', 'Menghapus node pada posisi HEAD.'],
  ['Delete Last', 'll_remove(&list, ll_size(&list) - 1)', 'Hapus posisi terakhir setelah memastikan list tidak kosong.'],
  ['Delete Node', 'll_find(...) lalu ll_remove(...)', 'Cari stop_id dan hapus indeks yang dikembalikan.'],
  ['Search', 'll_find(&list, stop_id)', 'Mengembalikan indeks atau -1 jika tidak ditemukan.'],
  ['Traversal', 'll_move(&list, 1)', 'Memajukan current; snapshot membaca urutan node yang dikelola engine.'],
  ['Bersihkan memori', 'll_clear(&list)', 'Melepas seluruh node dengan free dan mengosongkan struktur.'],
]

const cToken = /(\s*#\s*(?:include|define|ifndef|endif)\b[^\n]*|\/\/.*$|\/\*.*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:typedef|struct|enum|static|const|void|int|char|unsigned|return|if|else|for|while|sizeof|NULL)\b|\b(?:size_t|LLNode|LinkedList|LLKind)\b|\b[A-Za-z_]\w*(?=\s*\()|\b\d+\b)/g

function highlightLine(line) {
  return line.split(cToken).map((part, index) => {
    if (!part) return null
    let className = ''
    if (part.startsWith('#')) className = 'c-preproc'
    else if (part.startsWith('//') || part.startsWith('/*')) className = 'c-comment'
    else if (/^["']/.test(part)) className = 'c-string'
    else if (/^\d+$/.test(part)) className = 'c-number'
    else if (/^(typedef|struct|enum|static|const|return|if|else|for|while|sizeof)$/.test(part)) className = 'c-keyword'
    else if (/^(size_t|LLNode|LinkedList|LLKind)$/.test(part)) className = 'c-type'
    else if (/^[A-Za-z_]\w*$/.test(part)) className = 'c-function'
    return <span className={className} key={index}>{part}</span>
  })
}

export default function LinkedListFullCode({ notify }) {
  const [selected, setSelected] = useState('Single')
  const [copied, setCopied] = useState(false)
  const mode = modes.find(item => item.name === selected)
  const source = useMemo(() => [
    `/* Mode dipilih di halaman Pembelajaran: ${mode.value} (${mode.name}). */`,
    '/* Bundle berikut menggabungkan file C aktual; pisahkan mengikuti penanda file. */',
    `/* ===== engine/include/list.h ===== */\n${listHeader.trimEnd()}`,
    `/* ===== engine/src/list.c ===== */\n${listImplementation.trimEnd()}`,
    `/* ===== engine/src/wasm_api.c ===== */\n${wasmFacade.trimEnd()}`,
  ].join('\n\n'), [mode])

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(source)
      setCopied(true)
      notify('Full code C berhasil disalin.')
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      notify('Clipboard tidak tersedia di browser ini.')
    }
  }

  return <section className="panel lesson-content full-code-panel">
    <div className="full-code-title">
      <div><span className="eyebrow">OPERASI DASAR · ENGINE C/WASM AKTUAL</span><h3>Full program syntax</h3></div>
      <span className="full-code-kind"><RotateCw size={14}/>{mode.label}</span>
    </div>
    <p className="full-code-description">{mode.description} Engine TRANSIM memakai satu implementasi bersama; pilihan ini menyorot LLKind dan aturan pointer untuk jenis list aktif.</p>
    <div className="full-code-types" role="group" aria-label="Pilih jenis Linked List">
      {modes.map(item => <button key={item.name} type="button" className={`full-code-type ${selected === item.name ? 'selected' : ''}`} aria-pressed={selected === item.name} onClick={() => setSelected(item.name)}>{item.label}</button>)}
    </div>
    <div className="full-code-notes">
      {operationNotes.map(([name, call, description]) => <div className="full-code-note" key={name}><b>{name}</b><code>{call.replace('LL_KIND', mode.value)}</code><small>{description}</small></div>)}
    </div>
    <div className="code-box full-code-box">
      <div className="code-head full-code-head"><b><Copy size={14}/> engine/include/list.h + engine/src/list.c + engine/src/wasm_api.c</b><button type="button" className="button secondary small" onClick={copyCode}>{copied ? <Check size={14}/> : <Copy size={14}/>} Copy Full Code</button></div>
      <pre aria-label={`Full C source untuk ${mode.label}`}><code>{source.split('\n').map((line, index) => <span className={`code-line ${line.includes(mode.value) ? 'selected-mode-line' : ''}`} key={index}><i>{String(index + 1).padStart(3, ' ')}</i><span className="code-content">{highlightLine(line)}</span></span>)}</code></pre>
      <div className="full-code-footer"><b>{mode.value}</b><span>Entry point browser: <code>sim_init(kind)</code> di <code>engine/src/wasm_api.c</code>, dipanggil oleh <code>src/lib/wasm.js</code>. Proyek WASM ini tidak memakai <code>main()</code>.</span></div>
    </div>
  </section>
}
