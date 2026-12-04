import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Byte Count Sprint: count occurrences of each byte value (0-255) in the input,
// write "byte count" lines ascending by byte value, LF-terminated, only for
// values that occur. Input is /input/<id>.in, output is /output/<id>.out.
// Speed: unrolled x16 loop over two striped counter arrays. Striping breaks
// the load-add-store dependency chain when the same byte repeats (skewed /
// NUL-heavy inputs); unrolling cuts loop overhead on random data. The two
// stripes are merged once at the end, and the output lines are collected
// into an array and joined (one allocation) instead of repeated +=, which
// also keeps an empty input producing an empty output with no stray newline.
// The grader mounts the case at /input and /output; under the local process
// driver those mounts are temp dirs named by MAKEFUN_INPUT_DIR /
// MAKEFUN_OUTPUT_DIR, so read the env vars with the mount paths as fallback.
const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const files = readdirSync(INPUT_DIR);
const inName = files[0];
const id = inName.endsWith('.in') ? inName.slice(0, -3) : inName;
const buf = readFileSync(INPUT_DIR + '/' + inName);
const len = buf.length;
const c0 = new Uint32Array(256);
const c1 = new Uint32Array(256);
const len16 = len - (len % 16);
let i = 0;
for (; i < len16; i += 16) {
  c0[buf[i]]++; c1[buf[i + 1]]++; c0[buf[i + 2]]++; c1[buf[i + 3]]++;
  c0[buf[i + 4]]++; c1[buf[i + 5]]++; c0[buf[i + 6]]++; c1[buf[i + 7]]++;
  c0[buf[i + 8]]++; c1[buf[i + 9]]++; c0[buf[i + 10]]++; c1[buf[i + 11]]++;
  c0[buf[i + 12]]++; c1[buf[i + 13]]++; c0[buf[i + 14]]++; c1[buf[i + 15]]++;
}
for (; i < len; i++) c0[buf[i]]++;
const lines: string[] = [];
for (let b = 0; b < 256; b++) {
  const n = c0[b] + c1[b];
  if (n) lines.push(b + ' ' + n);
}
writeFileSync(OUTPUT_DIR + '/' + id + '.out', lines.length ? lines.join('\n') + '\n' : '');
