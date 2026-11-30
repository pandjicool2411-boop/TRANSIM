import { spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'

const emcc = process.platform === 'win32' ? 'emcc.exe' : 'emcc'
const check = spawnSync(emcc, ['--version'], { stdio: 'inherit', shell: process.platform === 'win32' })
if (check.error || check.status !== 0) {
  console.error('Emscripten (emcc) tidak ditemukan. Install dan aktifkan emsdk terlebih dahulu; lihat DEPLOYMENT.md.')
  process.exit(1)
}
mkdirSync('public/wasm', { recursive: true })
const args = ['engine/src/list.c','engine/src/wasm_api.c','-Iengine/include','-O2','-sMODULARIZE','-sEXPORT_ES6','-sENVIRONMENT=web','-sALLOW_MEMORY_GROWTH','-sEXPORTED_FUNCTIONS=_sim_init,_sim_append,_sim_insert_at,_sim_remove,_sim_find,_sim_step,_sim_restore,_sim_mark_visited,_sim_snapshot,_sim_valid,_sim_position,_sim_lap,_sim_completed,_sim_free,_malloc,_free','-sEXPORTED_RUNTIME_METHODS=UTF8ToString,stringToNewUTF8','-o','public/wasm/transim.js']
const result = spawnSync(emcc, args, { stdio:'inherit', shell:process.platform==='win32' })
process.exit(result.status ?? 1)
