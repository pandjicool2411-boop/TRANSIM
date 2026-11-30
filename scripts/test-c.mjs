import { spawnSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
mkdirSync('.tmp', { recursive:true })
const compiler = process.platform==='win32' ? 'gcc' : 'cc'
const base = ['-std=c11','-Wall','-Wextra','-Werror','-g','-Iengine/include','engine/src/list.c','engine/src/wasm_api.c','engine/tests/test_list.c','-o','.tmp/transim-list-tests']
const sanitizerProbe = spawnSync(compiler, ['-fsanitize=address,undefined','-x','c','-','-o','.tmp/sanitizer-probe'], {input:'int main(void){return 0;}',stdio:['pipe','ignore','ignore']})
const sanitizerFlags = sanitizerProbe.status === 0 ? ['-fsanitize=address,undefined'] : []
rmSync('.tmp/sanitizer-probe', {force:true})
if (!sanitizerFlags.length) console.warn('Sanitizer runtime unavailable; using strict native C compilation without ASan/UBSan.')
const build = spawnSync(compiler, [...sanitizerFlags,...base], {stdio:'inherit'})
if (build.status !== 0) process.exit(build.status ?? 1)
const run = spawnSync('.tmp/transim-list-tests', [], {stdio:'inherit'})
rmSync('.tmp/transim-list-tests', {force:true})
process.exit(run.status ?? 1)
