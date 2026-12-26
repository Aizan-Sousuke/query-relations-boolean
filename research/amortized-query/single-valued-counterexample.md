# A Direct-Sum Counterexample Using Single-Valued Functions: the Density-Gap Function `Gap_n`

Date: 2026-12-23. Continuing `general-profile.md`. This note answers whether multi-output counterexamples can avoid the single-valued restriction: they cannot. Even when the output has only one bit and the function is defined everywhere on the input set, the batch complexity can still be strictly less than `k a(f)`.

## 1. The density-gap task

Take even `n≥4` and set `r=n/2`. Define the finite input set

\[
\mathcal X_n=\{S\subseteq[n]: |S|=0\ \text{or}\ |S|\ge r\},
\]

and the single-valued Boolean function

\[
g_n:\mathcal X_n\to\{0,1\},\qquad
g_n(S)=
\begin{cases}
0,&S=\varnothing,\\
1,&|S|\ge r.
\end{cases}
\tag{1}
\]

The allowed query is the membership query 'Is `j∈S`?'. This is a completely single-valued function on a finite input set, not a multi-output relation.

## 2. Exact zero-error complexity

First consider the empty input `S=∅`. If any zero-error deterministic tree has queried at most `r-1` coordinates when it reaches the end of this all-zero answer path, then at least `n-r+1=r+1` coordinates remain unqueried, and any `r` of them form a valid set `S'`. The set `S'` also answers `0` on all queried coordinates, so it reaches the same leaf as the empty set, but

\[
g_n(\varnothing)=0\ne1=g_n(S'),
\]

a contradiction. Therefore the empty-input path must query at least `r+1` coordinates, so

\[
D(g_n)\ge r+1.
\]

Conversely, fix any `r+1` coordinates and query them: output `1` as soon as a `1` is seen, and output `0` if all are `0`. If, for some valid `S`, all `r+1` coordinates were `0`, then `S` would lie in the remaining `r-1` coordinates, contradicting `|S|≥r`. Thus this deterministic tree is zero-error and makes at most `r+1` queries. Therefore

\[
\boxed{a(g_n)=D(g_n)=r+1=\frac n2+1.}
\tag{2}
\]

Randomization cannot improve the lower bound either: on the empty input, every random-coin outcome corresponds to a deterministic path that must still be correct and must query at least `r+1` bits, so the expectation is also at least `r+1`.

## 3. Small-error upper bound for batches

For each block, independently sample `q` coordinates uniformly with replacement:

- if any `1` is sampled, output `1`;
- otherwise, output `0`.

On the empty input the output is always correct. A nonempty valid input satisfies `|S|≥r=n/2`, so the probability of missing all `1`s is at most

\[
\left(1-\frac{|S|}{n}\right)^q\le 2^{-q}.
\tag{3}
\]

Use the same scheme in parallel on `k` blocks, and set

\[
q=\left\lceil\log_2\frac{k}{\varepsilon}\right\rceil.
\]

By the union bound, the probability that at least one block in the whole batch errs is at most `k 2^{-q}≤epsilon`, and the hard query budget for every random-coin outcome is `kq`. If `q>r+1`, switch directly to the `r+1`-query deterministic strategy above. Therefore

\[
\boxed{
R_\varepsilon(g_n^k)\le
k\min\left\{r+1,\left\lceil\log_2\frac{k}{\varepsilon}\right\rceil\right\}.
}
\tag{4}
\]

## 4. Simultaneous failure of direct sum and the general profile

Set the number of parallel blocks to `k=n`. From equations (2) and (4),

\[
\frac{R_\varepsilon(g_n^n)}{n}
\le
\left\lceil\log_2\frac n\varepsilon\right\rceil,
\qquad
a(g_n)=\frac n2+1.
\]

Thus

\[
\boxed{
\frac{R_\varepsilon(g_n^n)}{n\,a(g_n)}
\le
\frac{\lceil\log_2(n/\varepsilon)\rceil}{n/2+1}
\longrightarrow0.
}
\tag{5}
\]

This is stronger than the multi-output counterexample: the ratio does not merely fail to tend to `1`; it tends to `0`. At the same time, `R_\varepsilon(g_n^n)=O_\varepsilon(n\log n)`, while `ka(g_n)~n^2/2`. Hence

\[
R_\varepsilon(f_n^k)\ge k a(f_n)-O(D(f_n)\sqrt k)
\]

also fails for single-valued Boolean functions (simply take `k=n`).

From the profile perspective, the algorithm that samples a fixed `q` times is correct for each input with probability at least `1-2^{-q}` and makes exactly `q` queries, so

\[
V_{g_n}(t)\ge(1-2^{-q})e^{-qt},
\qquad
K_{g_n}(t)\le qt-\ln(1-2^{-q}).
\]

Take `t=1/n` and `q=\lceil\log_2(n/\varepsilon)\rceil`; then `2^{-q}≤epsilon/n`, and therefore

\[
\frac{K_{g_n}(1/n)}{1/n}
\le
\left\lceil\log_2\frac n\varepsilon\right\rceil+O(\varepsilon)
=O_\varepsilon(\log n),
\]

while `a(g_n)~n/2`. It is precisely the dip of `K_{g_n}(t)/t` at `t=1/n` that makes the necessary-and-sufficient criterion in equation (16) fail.

This also does not contradict the fixed-`n` limit theorem: after `n` is fixed, as `k→∞`, `q(k)=O(log k)` eventually exceeds `r+1`, and equation (4) returns to `R/k≤r+1=a(g_n)`. The transition batch size at which uniform convergence fails is approximately

\[
k\approx 2^{r+1},
\]

which is far larger than the choice `k=n` used here.

## 5. Boundary

Here `g_n` is a single-valued Boolean function defined everywhere on the finite input set `X_n`, so it fits the query model of `report.md` exactly; the input set itself is allowed to consist only of the empty set and sets of size at least half. If the function is additionally required to be defined on every string of the entire cube `{0,1}^n`, that is the stronger 'promise-free total Boolean function' problem, which the construction here does not directly cover.

## 6. Computational checks

- `research/amortized-query/single_valued_counterexample.mjs` enumerates small valid sets, checks the deterministic `r+1`-query certificate, the lower-bound certificate that `r` queries are insufficient, and the sampling miss bound, and produces ratio tables for large `n`;
- Results are in `research/amortized-query/single_valued_results.json`. The current script runs 18,097 assertions in total with zero failures.
