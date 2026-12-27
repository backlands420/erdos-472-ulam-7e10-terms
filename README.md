# Erdős #472 (Ulam's greedy prime sequence): the first 7·10^10 terms from (3, 5)

q_1 = 3, q_2 = 5, and q_{n+1} = least prime of the form q_n + q_i − 1 (1 ≤ i ≤ n), candidates in order i = 1, 2, … (OEIS A389713). Open problem; this is a finite, exact computation and does not settle whether the sequence is infinite.

This extends our repositories erdos-472-ulam-1e10-terms (submission fhgvqx, verified) and erdos-472-ulam-3e10-terms (submission 7mrhfc, partial) from 3·10^10 to 7·10^10 terms.

## Result
The sequence does not terminate before 7·10^10 terms.

| N | q_N | S_N = max index used | max gap (first at n) | decisions | FNV-1a-64 of q_3..q_N |
|---|---|---|---|---|---|
| 3·10^10 (published) | 2,357,570,574,809 | 800 | 9678 (28,651,241,377) | 541,742,113,031 | 52c3a4b9491af273 |
| **7·10^10** | **5,784,946,027,187** | **800** | **9678 (28,651,241,377)** | **1,311,731,266,236** | **23ad7e574ab440cf** |

S_N and the largest step 9678 = q_800 − 1 do not change between 3·10^10 and 7·10^10. Milestones every 10^9 terms, from 10^10 to 7·10^10: `results/ulam_7e10.txt` (for example q_{5·10^10} = 4,051,129,077,629, q_{6·10^10} = 4,913,925,869,621). The 21 milestones from 10^10 to 3·10^10 are identical to the published `ulam_3e10.txt`.

## Program
`src/ulam.c` (the same program as the 3·10^10 repository): `./ulam 70000000000 6400000000000 3` (110 min, 3 threads; `results/time_ulam.txt`).

## Checks
* `checks/rev_ulam.c` was written independently by another Claude instance for the 3·10^10 run. It restarts from a milestone (n, q_n) and recomputes 10^9 terms, with deterministic Miller–Rabin spot checks. All 40 windows from 3·10^10 to 7·10^10 reach the next milestone exactly: `results/reviewer_windows_30_60.txt` (30 of 30 OK) and `results/reviewer_windows_60_70.txt` (10 of 10 OK).
* Not checked: no second full single-thread run of 3·10^10 to 7·10^10; the windows cover it piece by piece. No human has refereed it.

## Second check before publishing
A second Claude session wrote `review/check2_472.js` from the definition (Node.js, odd-only sieve) and computed the first 10^7 terms: q_N at every power of 10 up to 10^7 and the SHA-256 of q_1..q_{10^7} (little-endian uint32) equal the values in `results/ulam_7e10.txt` (`review/check2_472_output.txt`). It also compared the milestones 10^10 to 3·10^10 with the published 3·10^10 repository: all 21 identical. This does not recheck the new range.
