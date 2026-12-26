# Amortized Query Complexity of Fixed Finite Query Tasks: A Limit Theorem and Two Explicit Instances

Date: 2026-12-23. This document uses only the new computations under `research/amortized-query/`; it does not involve the project's original workflows or scripts.

## Abstract

For any **fixed finite** query task (a single function, a relation, or a finite family of functions) and any fixed error `0 < epsilon < 1`, let `R_epsilon(f^k)` denote the worst-case query budget for solving `k` independent instances in parallel, and let `a(f)` denote the single-instance zero-error worst-case expected randomized query complexity. We prove

\[
\lim_{k\to\infty}\frac{R_\epsilon(f^k)}{k}=a(f).
\tag{1}
\]

This completely determines the amortized limit for "fixed finite functions and fixed constant error," and gives an explicit non-asymptotic error band of order `O(k^{-1/2})`. For two concrete tasks, the weight function and constructive dynamic programming also yield quantitative upper and lower bounds for finite `k`:

- `Search_n` (a nonempty subset `S ⊆ [n]`, membership queries, output one element of `S`): `a_n = (n-1)(n+2)/(2n)`; for `n=4,8,16`, the amortized limits are `2.25, 4.375, 8.4375`, respectively.
- `Majority_3`: `a = 8/3`, variance `2/9`; the amortized limit is `2.666...`.

For example, when `epsilon=0.1`:

| Task | `k` | Constructive upper bound B | Weighted lower bound | Upper bound B/k | Lower bound/k |
|---|---:|---:|---:|---:|---:|
| `Search_4` | 200 | 464 | 444.603 | 2.3200 | 2.2230 |
| `Search_8` | 400 | 1803 | 1730.545 | 4.5075 | 4.3264 |
| `Search_16` | 800 | 6913 | 6691.390 | 8.6412 | 8.3642 |
| `Majority_3` | 200 | 540 | 530.262 | 2.7000 | 2.6513 |

Here the lower bound is a real number, and an integer budget must be rounded up. The complete tables and reproduction instructions appear below.

> Boundary: Equation (1) is a statement for **fixed finite tasks with `k → infinity`**. It does not resolve the uniform-constant direct-sum problem when `n` grows simultaneously, nor does it concern communication complexity or tensor rank.

## 1. Model

Let `X` be a finite input set, and let `f(x) ⊆ Y` with `f(x) ≠ ∅` be a total relation; a single-valued function is a special case. An algorithm may query binary information about `x` and must finally output `y ∈ f(x)`. The input to `f^k` is `(x_1,...,x_k) ∈ X^k`, and it must output all `k` valid answers at once.

Definitions:

- `R_epsilon(f^k)`: the smallest integer `B` such that a public-coin randomized algorithm makes at most `B` queries **on every input and every outcome of its random coins** and outputs all answers correctly with probability at least `1-epsilon` on every input.
- `a(f)`: the worst-case expected query complexity of a zero-error randomized algorithm,
  \[
  a(f)=\inf_{\text{zero-error algorithm }A}\ \max_{x\in X}\ \mathbb E_{\text{coins}}[Q_A(x)].
  \tag{2}
  \]

After removing duplicate queries, the depth is at most the finite upper bound `D`, so there are only finitely many deterministic zero-error decision trees. Therefore the infimum in (2) is attained by a probability distribution over finitely many zero-error trees.
Here `R_epsilon` is a **hard budget** (all random-coin outcomes are subject to the same budget), which differs from models that constrain only expected query complexity; in the expected-cost model, constant error permits giving up with some probability, and the amortized limit need not equal `a(f)` directly.

## 2. Weight product bound and general limit theorem

### Lemma 1 (Weight product bound)

For any distribution `mu` on `X` and `t>0`, define

\[
W_\mu(t)=\max_T\ \mathbb E_{x\sim\mu}
\bigl[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ valid}\}\bigr],
\tag{3}
\]

where the maximum ranges over all deterministic decision trees (which may guess an answer before finishing all queries). Then for any deterministic tree `T` acting on `k` product inputs,

\[
\mathbb E_{\mu^k}
\bigl[e^{-tQ_T}\mathbf 1\{T\text{ all correct}\}\bigr]
\le W_\mu(t)^k.
\tag{4}
\]

**Proof.** We induct on the height of the global decision tree. If the tree guesses the answer vector at the root, the weighted success probability is the product of the per-block guessing probabilities, and each `W_mu(t)` is at least the valid probability of any query-free guess on that block. If the root queries some information about block `j`, let the answer be `b` and the conditional distribution be `mu_j|b`. By the induction hypothesis, the weighted success probability of branch `b` is at most

\[
W_{\mu_j|b}(t)\prod_{i\ne j}W_\mu(t).
\]

Multiplying by the query discount `e^{-t}` and averaging over `b`, the first factor is the weighted success probability of making this query on a single block and then using the optimal continuation tree, which by the definition of `W_mu(t)` is at most `W_mu(t)`. Hence the total is at most `W_mu(t)^k`. This completes the proof.

### Corollary 1 (Finite-`k` lower bound)

If a batch algorithm with budget `B` and error `epsilon` exists, then under `mu^k` its success probability is at least `1-epsilon` and `Q≤B`, so for every `t>0`,

\[
e^{-tB}(1-\epsilon)
\le \mathbb E_{\mu^k}[e^{-tQ}\mathbf 1\{\text{all correct}\}]
\le W_\mu(t)^k.
\]

Therefore (writing `c_epsilon = -ln(1-epsilon)`)

\[
R_\epsilon(f^k)\ \ge\
\left\lceil\max_{t>0}\frac{-k\ln W_\mu(t)-c_\epsilon}{t}\right\rceil.
\tag{5}
\]

Combining this with a concentration inequality for the zero-error repetition strategy yields the general limit theorem.

### Theorem 1 (Amortized limit for fixed finite tasks)

For any fixed finite query task `f` and any fixed `0 < epsilon < 1`,

\[
\lim_{k\to\infty}\frac{R_\epsilon(f^k)}{k}=a(f).
\tag{6}
\]

**Lower bound.** Let `T_0` be the set of all global zero-error deterministic trees. Finite zero-sum minimax gives

\[
a(f)=\max_{\mu}\min_{T\in\mathcal T_0}\mathbb E_\mu Q_T(x).
\tag{7}
\]

Take `mu*` attaining the maximum and let `mu_delta=(1-delta)mu* + delta U`, where `U` is the uniform distribution on `X`. The distribution `mu_delta` has full support, so any tree that is valid almost everywhere under `mu_delta` must be a global zero-error tree. Write

\[
c(\mu_\delta)=\min_{T\in\mathcal T_0}\mathbb E_{\mu_\delta}Q_T
\ge (1-\delta)a(f).
\]

Since there are finitely many trees in total, and under full support every non-zero-error tree has valid probability uniformly bounded below 1, for sufficiently small `t` the maximum in (3) is attained only by zero-error trees, and hence

\[
-\ln W_{\mu_\delta}(t)
= t\,c(\mu_\delta)+O(t^2),
\qquad
\frac{-\ln W_{\mu_\delta}(t)}{t}\to c(\mu_\delta)\quad(t\downarrow0).
\tag{8}
\]

Taking `t_k = 1/sqrt(k)` in (5) gives

\[
\frac{R_\epsilon(f^k)}{k}
\ge
\frac{-\ln W_{\mu_\delta}(t_k)}{t_k}
-\frac{c_\epsilon}{k\,t_k}
\longrightarrow c(\mu_\delta)\ge(1-\delta)a(f).
\]

Letting `delta → 0`, the liminf is at least `a(f)`.

**Upper bound.** Take a single-instance zero-error randomized strategy attaining `a(f)`; its expected number of queries on every input is at most `a(f)`, and each run makes at most `D` queries. Run it independently on the `k` instances with fresh random coins, and let the total number of queries be `Q`. Then `E[Q]≤k a(f)`; the query count per block lies in `[0,D]`, so its variance is at most `D^2/4`, and by independence `Var(Q)≤kD^2/4`. Chebyshev's inequality gives

\[
\Pr\left(Q>k a(f)+\frac{D}{2}\sqrt{\frac{k}{\epsilon}}\right)\le\epsilon.
\]

If the total query count reaches this budget, abort and output arbitrarily; otherwise complete without error. Hence there is a budget upper bound

\[
R_\epsilon(f^k)\le
\left\lceil k a(f)+\frac{D}{2}\sqrt{\frac{k}{\epsilon}}\right\rceil.
\tag{9}
\]

Dividing by `k` and letting `k → infinity`, the limsup is at most `a(f)`. This completes the proof.

Equation (9) also gives the general non-asymptotic upper bound `a(f)+O(k^{-1/2})`. For the two concrete tasks below, the dynamic programming in Section 4 gives much tighter finite-`k` upper bounds.

## 3. Exact weight functions for two instances

### 3.1 `Search_n`

The input is a nonempty set `S ⊆ [n]`; a query asks whether `i ∈ S`, and the output is any element of `S`.

**Single instance.** Choose a uniformly random permutation of `[n]` and query in order, outputting as soon as a hit occurs; if the first `n-1` queries all miss, then the last element must lie in `S`, so no further query is needed. For the worst case `|S|=1`, the distribution of the query count `X` is

\[
\Pr[X=r]=\frac1n\quad(1\le r\le n-2),\qquad
\Pr[X=n-1]=\frac2n.
\]

Therefore

\[
a_n=\frac{(n-1)(n+2)}{2n},
\qquad
\sigma_n^2=\frac{(n-1)(n-2)(n^2+3n-6)}{12n^2}.
\tag{10}
\]

Optimality also follows from Yao's principle on the uniform singleton distribution: any global zero-error deterministic tree has expected query count at least `a_n` under this distribution, so the worst-case expectation of a randomized algorithm is also at least `a_n`.

For a uniform singleton input `i* ∈ [n]`, the interaction of `mu` with a fixed deterministic tree is equivalent to "among the remaining `m` candidates, either guess directly or make one query and pay the discount." Let `W_m(t)` be the optimal weighted success probability with `m` candidates remaining, with `W_1=1`; then

\[
W_m(t)=\max\left\{
\frac1m,\ 
\frac{e^{-t}}m\bigl(1+(m-1)W_{m-1}(t)\bigr)
\right\}.
\tag{11}
\]

Comparing the two terms gives:

- For `t ≤ ln 2`, it is always optimal to continue querying, giving
  \[
  W_n(t)=\frac1n\left(\sum_{r=1}^{n-2}e^{-tr}+2e^{-(n-1)t}\right).
  \]
- For `t ≥ ln 2`, it is optimal to guess immediately, giving `W_n(t)=1/n`.

That is,

\[
W_n(t)=
\begin{cases}
\frac1n\left(\sum_{r=1}^{n-2}e^{-tr}+2e^{-(n-1)t}\right),&0<t\le\ln 2,\\[2mm]
\frac1n,&t\ge\ln 2.
\end{cases}
\tag{12}
\]

At `t=ln 2`, both expressions equal `1/n`, so the function is continuous. Note that for `t≤ln 2`, `W_n(t)` is precisely the moment generating function of the worst-case singleton distribution, so

\[
-\ln W_n(t)=a_n t-\frac{\sigma_n^2}{2}t^2+O(t^3),\qquad t\downarrow0.
\tag{13}
\]

### 3.2 `Majority_3`

The input is `x ∈ {0,1}^3`; a query reads one bit, and the output is the majority bit. A zero-error strategy chooses two distinct coordinates uniformly at random: if the two read values agree, output that value; otherwise query the third bit. On a worst-case input (exactly one or two 1s), the query count `Q` satisfies

\[
\Pr[Q=2]=\frac13,\qquad \Pr[Q=3]=\frac23,
\]

Hence

\[
a=\frac83,\qquad \sigma^2=\frac29.
\tag{14}
\]

Under the uniform distribution on the 6 balanced inputs, any zero-error deterministic tree must make at least two queries and must query the third bit when the first two differ; its expectation is 2·(1/3)+3·(2/3)=8/3. By Yao's principle, the worst-case expectation of a randomized algorithm is at least 8/3, matching the strategy above.

Under the uniform distribution on the 6 balanced inputs (Hamming weight 1 or 2), let the optimal weight be `W_3(t)`. At the root, stopping and guessing gives `1/2`; if one bit is queried, each conditional state has three inputs, split `2:1` by the majority value. After querying a second bit, one branch is already determined, while the other leaves two opposing answers, where one can only query the last bit or guess. Expanding the recurrence gives

\[
W_3(t)=\max\left\{
\frac12,\ 
\frac23e^{-t},\ 
\frac13e^{-2t}+\frac23e^{-3t}
\right\}.
\tag{15}
\]

The two intersection points are

\[
t_1=-\ln\frac{\sqrt{17}-1}{4}\approx0.247466,\qquad
t_2=\ln\frac43\approx0.287682,
\]

so we can also write it piecewise as

\[
W_3(t)=
\begin{cases}
\frac13e^{-2t}+\frac23e^{-3t},&0\le t\le t_1,\\
\frac23e^{-t},&t_1\le t\le t_2,\\
\frac12,&t\ge t_2.
\end{cases}
\tag{16}
\]

In the small-`t` regime, `W_3(t)` is the moment generating function of the cost distribution of the complete zero-error decision tree, so

\[
-\ln W_3(t)=\frac83 t-\frac19 t^2+O(t^3),\qquad t\downarrow0.
\tag{17}
\]

## 4. Constructive upper bounds for finite `k`

### 4.1 `Search_n`: sequential random-permutation strategy

Process blocks in order; for each block, use an independent random permutation, decide to query at most `b` positions in that block, and if all miss, guess uniformly among the remaining positions. If a hit occurs at step `r`, that block uses `r` queries; if all `b` queries miss and a guess is made, that block uses `b` queries. Let `F_k(B)` be the minimum guaranteed success probability of this strategy on `k` blocks with total budget `B`. Then

\[
F_0(B)=1,\qquad
F_k(B)=\frac1n\max_{0\le b\le\min(B,n-1)}
\left(
\sum_{r=1}^{b}F_{k-1}(B-r)+F_{k-1}(B-b)
\right),
\tag{18}
\]

where terms with negative budget are taken as 0. For `b=0`, the right-hand side is `F_{k-1}(B)/n`, corresponding to guessing directly without querying.

Equation (18) is a guarantee for **all** nonempty `S`. Let `Y` be the success variable for the current block, classified by the number of queries spent: `Y=r` if a hit occurs at step `r ≤ b`; `Y=b` if all `b` queries miss but the uniform guess hits; otherwise the block fails. Let `G_r=F_{k-1}(B-r)`, which is nonincreasing and nonnegative in `r`; then

\[
\mathbb E[G_Y]=G_b\Pr[Y\le b]+\sum_{r=1}^{b-1}(G_r-G_{r+1})\Pr[Y\le r].
\]

For any `|S|=m ≥ 1`: when `r ≤ b-1`, `Pr[Y≤r]` is the probability that the first `r` random positions contain at least one element of `S`, and it is at least the probability `r/n` of the event that a fixed `s∈S` falls among the first `r` positions; while `Pr[Y≤b]` is at least `(b+1)/n`: a fixed `s` falls among the first `b` positions with probability `b/n`; if it does not, then either another element of `S` has already been hit, or the uniform guess selects `s` among the remaining positions with probability at least `1/(n-b)`, so the conditional success probability is at least `1/(n-b)`. For `|S|=1`, both expressions are equalities; hence the worst-case input is a singleton set, and (18) gives the guarantee for all nonempty `S`. Therefore

\[
R_\epsilon(\mathrm{Search}_n^k)\le
\min\{B:F_k(B)\ge1-\epsilon\}.
\tag{19}
\]

As an independent check, the `--check-small` mode also compares `F_k(B)` with an explicit full-state dynamic program `P*(k,B)` that tracks the number of remaining candidates in each block and allows adaptive choices across blocks. The tested `(n,k)` pairs are `(2,3),(3,5),(4,5),(5,4),(6,3)`, with maximum absolute difference `3.33×10^{-16}` (pure floating-point error). This is only a finite-case check; we do not claim that `F` is globally optimal for all `k`.

### 4.2 `Majority_3`: four-action strategy

Each block may choose one of the following four actions, then recurse on the remaining blocks:

1. No query, guess a random bit: worst-case success probability `1/2`, cost 0;
2. Query one random bit and output it: success probability `2/3` on balanced inputs, cost 1;
3. Query two distinct random bits; if they agree output that value, otherwise guess randomly: worst-case success probability `2/3`, cost 2;
4. Query two distinct random bits; if they agree output that value, otherwise query the third bit: on balanced inputs, cost 2 with probability `1/3` and cost 3 with probability `2/3`, and always correct.

Thus the guaranteed success probability satisfies the recurrence

\[
F_0(B)=1,\qquad
F_k(B)=\max\left\{
\frac12F_{k-1}(B),\
\frac23F_{k-1}(B-1),\
\frac23F_{k-1}(B-2),\
\frac13F_{k-1}(B-2)+\frac23F_{k-1}(B-3)
\right\},
\tag{20}
\]

with negative-budget terms taken as 0, and

\[
R_\epsilon(\mathrm{Majority}_3^k)\le
\min\{B:F_k(B)\ge1-\epsilon\}.
\tag{21}
\]

## 5. Numerical results

### 5.1 Single-block parameters

| Task | `a` | Variance `sigma^2` | `sigma` | Deterministic worst-case query count `D` |
|---|---:|---:|---:|---:|
| `Search_4` | 2.25 | 0.6875 | 0.829156 | 3 |
| `Search_8` | 4.375 | 4.484375 | 2.117634 | 7 |
| `Search_16` | 8.4375 | 20.371094 | 4.513435 | 15 |
| `Majority_3` | 2.666667 | 0.222222 | 0.471405 | 3 |

### 5.2 Representative finite-`k` upper and lower bounds (`epsilon=0.1`)

`upper` is obtained from (18)/(20), and `lower` from the numerical maximum of (5).

| Task | `k` | `upper` budget | `lower` lower bound | `upper/k` | `lower/k` |
|---|---:|---:|---:|---:|---:|
| `Search_4` | 10 | 25 | 21.284 | 2.5000 | 2.1284 |
| `Search_4` | 50 | 119 | 109.795 | 2.3800 | 2.1959 |
| `Search_4` | 200 | 464 | 444.603 | 2.3200 | 2.2230 |
| `Search_8` | 20 | 99 | 83.142 | 4.9500 | 4.1571 |
| `Search_8` | 100 | 464 | 427.767 | 4.6400 | 4.2777 |
| `Search_8` | 400 | 1803 | 1730.545 | 4.5075 | 4.3264 |
| `Search_16` | 50 | 462 | 407.219 | 9.2400 | 8.1444 |
| `Search_16` | 200 | 1768 | 1658.192 | 8.8400 | 8.2910 |
| `Search_16` | 800 | 6913 | 6691.390 | 8.6412 | 8.3642 |
| `Majority_3` | 10 | 28 | 25.959 | 2.8000 | 2.5959 |
| `Majority_3` | 50 | 136 | 131.792 | 2.7200 | 2.6358 |
| `Majority_3` | 200 | 540 | 530.262 | 2.7000 | 2.6513 |

When the error is tightened to `epsilon=0.01` (taking the largest `k` in each class):

| Task | `k` | `upper` | `lower` | `upper/k` | `lower/k` |
|---|---:|---:|---:|---:|---:|
| `Search_4` | 200 | 476 | 448.336 | 2.3800 | 2.2417 |
| `Search_8` | 400 | 1847 | 1743.994 | 4.6175 | 4.3600 |
| `Search_16` | 800 | 7046 | 6731.900 | 8.8075 | 8.4149 |
| `Majority_3` | 200 | 547 | 532.387 | 2.7350 | 2.6619 |

### 5.3 Amortization band within the scanned range

`results.json` also scans `epsilon ∈ {0.1,0.05,0.01}` and `delta ∈ {0.5,0.25}`. The table below gives, for `delta=0.25`, the thresholds from some `k` onward through the scan limit at which `upper/k ≤ a+0.25` (`k_up`) and `lower/k ≥ a-0.25` (`k_low`) hold. `k_up` is the start of the contiguous segment satisfying the condition at the end of the scan; this is still verification over a finite range.

| Task | Scan limit | `epsilon=0.1` `k_up / k_low` | `epsilon=0.01` `k_up / k_low` |
|---|---:|---:|---:|
| `Search_4` | 600 | 12 / 3 | 50 / 1 |
| `Search_8` | 1000 | 111 / 16 | 380 / 2 |
| `Search_16` | 2100 | 527 / 69 | 1758 / 7 |
| `Majority_3` | 600 | 4 / 2 | 15 / 1 |

## 6. Asymptotic error band

For `Search_n` and `Majority_3`, from the moment expansion in Section 3, choosing the optimal `t = sqrt(2 c_epsilon/(k sigma^2))` in (5) gives

\[
R_\epsilon(f^k)\ \ge\
k a-\sqrt{2k\sigma^2\ln\frac{1}{1-\epsilon}}+O(1).
\tag{22}
\]

Combining this with the general upper bound (9) (or the tighter constructive upper bounds in Section 4), both tasks satisfy

\[
\frac{R_\epsilon(f^k)}{k}
=a(f)\pm O\!\left(\frac1{\sqrt{k}}\right),
\tag{23}
\]

and the limit is exactly (6). Here the constant hidden in `O(1)` depends on the specific task and on `epsilon`, but not on `k` once the task and `epsilon` are fixed.

## 7. Reproduction and verification

Run:

```powershell
node research\amortized-query\amortized_query.mjs
node research\amortized-query\amortized_query.mjs --check-small
```

Output files:

- `research/amortized-query/amortized_query.mjs`: weighted lower bounds, upper/lower-bound scans, and exact small-state verification;
- `research/amortized-query/results.json`: complete machine-readable data;
- `research/amortized-query/run.log`: log of one complete run.

Independent verification results in this round:

- The closed form (12) and the recurrence for `W_m` differ by less than `9×10^{-16}` at 4001 logarithmic grid points for `n=4,8,16`;
- The closed form (15) and the exact 6-state recurrence differ by less than `5×10^{-16}` at 5001 grid points;
- An independent dense search over 300001 logarithmic grid points recomputed 24 representative lower bounds in `results.json`, with maximum difference `1.9×10^{-10}` (all floating-point numerical error);
- The 5 exact-state checks in `--check-small` have maximum difference `3.33×10^{-16}`.

The numerical tables use double-precision floating point without interval-arithmetic certification; the proof-level conclusions come from (4), (5), (9) and the analytic closed forms (12)/(15), and do not depend on the strict optimality of the floating-point grid.

## 8. Conclusions and boundaries

This round yields checkable mathematical progress rather than a literature review:

1. For any fixed finite query task, we prove that the amortized limit equals the single-instance zero-error worst-case expected complexity `a(f)` (Theorem 1).
2. For `Search_n` and `Majority_3`, we write exact weight functions and explicit finite-`k` upper/lower-bound recurrences, and give reproducible numerical tables.
3. What remains open is the strong form of the direct-sum problem: when `n` and `k` grow together, `a(f_n)` itself varies with `n`, and a uniform lower bound or counterexample in terms of `n` is needed; this is not resolved by the limit theorem for fixed finite tasks.