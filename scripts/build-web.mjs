// Compiles the Blood code to WebAssembly and puts it inside web/index.html, so dist/index.html is
// one file that opens anywhere. Needs `blood` on PATH (or BLOOD), and clang and wasm-ld.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const blood = process.env.BLOOD ?? 'blood'
mkdirSync('dist', { recursive: true })
execFileSync(blood, ['build', 'checkout.web', '--target', 'wasm32-unknown-unknown', '--emit', 'cdylib', '-o', 'dist/checkout.wasm'], { stdio: 'inherit' })
const wasm = readFileSync('dist/checkout.wasm')
writeFileSync('dist/index.html', readFileSync('web/index.html', 'utf8').replace('__WASM__', wasm.toString('base64')))
console.log(`dist/index.html, with ${(wasm.length / 1024).toFixed(0)} KB of WebAssembly`)
