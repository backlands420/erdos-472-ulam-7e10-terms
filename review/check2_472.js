// Own check for Erdos #472 (Node.js, from the definition): q1=3, q2=5, q_{n+1} = least prime q_n + q_i - 1, i = 1,2,...
// Odd-only sieve up to LIM; computes N terms, prints q_N at powers of 10, the largest index used and the SHA-256 of
// q_1..q_N as little-endian uint32 (to compare with the published hash for N = 10^7).
const N = +process.argv[2], LIM = +process.argv[3];
const bits = new Uint8Array((LIM >> 4) + 1); // bit set = composite, index (m-1)/2
for (let i = 3; i * i <= LIM; i += 2) if (!(bits[(i - 1) >> 4] & (1 << (((i - 1) >> 1) & 7)))) for (let j = i * i; j <= LIM; j += 2 * i) bits[(j - 1) >> 4] |= 1 << (((j - 1) >> 1) & 7);
const isP = m => m === 2 || (m & 1) && m > 2 && !(bits[(m - 1) >> 4] & (1 << (((m - 1) >> 1) & 7)));
const q = new Uint32Array(N + 1); q[1] = 3; q[2] = 5; let S = 0;
for (let n = 2; n < N; n++) { let i = 1; while (!isP(q[n] + q[i] - 1)) { i++; if (i > n) throw 'stops at ' + n; } if (q[n] + q[i] - 1 > LIM) throw 'LIM'; q[n + 1] = q[n] + q[i] - 1; if (i > S) S = i;
  const m = n + 1; if (String(m).match(/^10*$/)) console.log('N=' + m + ' q_N=' + q[m] + ' S=' + S); }
const buf = Buffer.from(q.buffer, 4, N * 4); console.log('SHA256(q_1..q_N, LE uint32) =', require('crypto').createHash('sha256').update(buf).digest('hex'));
