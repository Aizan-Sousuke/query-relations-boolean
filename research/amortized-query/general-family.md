# Further Progress on the General Case: Hard-Budget Gaps, Scaling Phase Diagram, and Error Allocation

Date: 2026-12-23. Building on `general-case.md`, `general-profile.md`, and `report.md`. This paper does not continue to state the general case merely as a criterion of "taking a threshold of some profile quantity"; instead it gives three new directly verifiable conclusions:

1. For an arbitrary finite total relation, **the amortized limit of hard-budget worst-case randomized query complexity exists and equals the zero-error worst-case expected complexity**, thereby closing the worst-case gap explicitly left by Daiki Suruga (arXiv:2608.04152v1).
2. For task families growing with `n`, even when restricted to `a(f_n)=D(f_n)=1`, the strong direct-sum ratio can attain every constant in `[0,1]`; we give an exact phase diagram rather than an existence criterion.
3. Under the hard-budget model, `R_epsilon(f^k)` and `k R_{delta_k}(f)` are not comparable up to constant factors; error cannot simply be split across blocks using the single-copy worst-case error. As a substitute, we give an error-budget allocation upper bound valid for all finite tasks, and it is exact on `Exclude_n`.

All new proofs in this paper use only finite decision-tree minimax, the weight product lemma, and elementary inequalities; no preprint proof is treated as an independent proof, and no query-model conclusion is extended to communication complexity.

For the fixed-distribution version, see also [Review Supplement](../../reports/query-publication-review.md).

## 0. Summary of Conclusions

Let `f` be a total relation on a finite input set, `R_epsilon(f)` the hard-budget randomized query complexity defined by "every input and every random-coin path uses at most the budget, and the pointwise error is at most `epsilon`", `\bar R_epsilon(f)` the expected-query-cost version, and `a(f)=\bar R_0(f)`.

**Theorem 1 (Hard-budget limit for a fixed task).** For any finite total relation `f` and any `0<epsilon<1`,

\[
\lim_{k\to\infty}\frac{R_\epsilon(f^k)}k=\bar R_0(f)=a(f).
\tag{0.1}
\]

Thus the bound of Suruga in Theorem 1 of arXiv:2608.04152v1,

\[
(1-\epsilon)\bar R_0(f)
\le\liminf_{k\to\infty}\frac{R_\epsilon(f^k)}k
\le\limsup_{k\to\infty}\frac{R_\epsilon(f^k)}k
\le \bar R_0(f)
\tag{0.2}
\]

is already closed in the query model: the limit exists and always equals the upper endpoint `\bar R_0(f)`; when `epsilon\in(0,1)` and `a(f)>0`, the lower endpoint is strictly weaker. In contrast, the same paper proves that the expected version satisfies

\[
\lim_{k\to\infty}\frac{\bar R_\epsilon(f^k)}k
=(1-\epsilon)\bar R_0(f).
\tag{0.3}
\]

Thus the amortized coefficients for hard budget and expected cost are `1` and `1-epsilon` respectively on a fixed task. This is a model difference, not a contradiction. This conclusion closes only the randomized worst-case branch of the query model; the distributional worst-case-cost branch, quantum query, and communication complexity are outside its scope.

**Theorem 2 (Exact phase diagram for growing families).** For `Exclude_n` (defined in `general-profile.md`), write

\[
c_\epsilon=-\ln(1-\epsilon),\qquad
t_n=-\ln(1-\tfrac1n),\qquad
m_{n,\epsilon}=\left\lfloor\frac{c_\epsilon}{t_n}\right\rfloor,
\tag{0.4}
\]

We already have the exact value `R_epsilon(f_n^k)=\max{0,k-m_{n,\epsilon}}` and `a(f_n)=D(f_n)=1`. For fixed `lambda>0`, take `k_n=\lfloor lambda n\rfloor`; then

\[
\lim_{n\to\infty}\frac{R_\epsilon(f_n^{k_n})}{k_n a(f_n)}
=\max\left\{0,\,1-\frac{c_\epsilon}{\lambda}\right\}.
\tag{0.5}
\]

Letting `lambda` range from `0` to infinity (`lambda=c_epsilon/(1-c)` or taking `lambda_n\to\infty`), the right-hand side attains all of `[0,1]`. Hence, for general growing task families there is no positive constant `c>0` such that `R_epsilon(f_n^{k_n})>=c k_n a(f_n)` holds identically; failure is not "some counterexample" but an exact, continuously tunable phase diagram.

**Theorem 3 (Error-budget allocation upper bound).** For any `f,k,epsilon`, with the convention `R_0(f)=D(f)`, we have

\[
\boxed{
R_\epsilon(f^k)\le
\min_{\substack{0\le\delta_1,\ldots,\delta_k<1\\
\prod_{i=1}^k(1-\delta_i)\ge 1-\epsilon}}
\ \sum_{i=1}^k R_{\delta_i}(f).
}
\tag{0.6}
\]

It includes two mechanisms at once: uniform error amplification (all `delta_i=delta_k` gives `k R_{delta_k}(f)`) and sacrificing a few blocks to trade error for zero queries (some `delta_i` are large and the rest are `0`). On `Exclude_n`, taking `m` blocks with `delta_i=1/n` (cost `0`) and the remaining blocks with `delta_i=0` (cost `1`), with `m=min(k,m_{n,\epsilon})`, the right-hand side equals exactly `max{0,k-m_{n,\epsilon}}`, i.e., it matches the exact value.

**Theorem 4 (Failure of the strong direct sum `k R_{delta_k}`).** Take `k_n=m_{n,\epsilon}+1`; then

\[
R_\epsilon(f_n^{k_n})=1,
\qquad
\delta_n:=1-(1-\epsilon)^{1/k_n}<\frac1n,
\qquad
R_{\delta_n}(f_n)=1,
\tag{0.7}
\]

so

\[
\frac{R_\epsilon(f_n^{k_n})}{k_n R_{\delta_n}(f_n)}
=\frac1{k_n}\longrightarrow0,
\qquad
k_n\asymp c_\epsilon n.
\tag{0.8}
\]

Therefore, in the hard-budget model there is no constant `C>0` such that `R_epsilon(f^k)>=C k R_{delta_k}(f)` holds for all tasks and `k`. Compared with the **expected-cost** strong direct-sum theorems of Blais-Brody and Suruga, the difference is that hard-budget randomization cannot interpolate probabilistically between `0` and `1` queries; the single-copy hard-accuracy curve has a jump, and batching exploits the product structure of error to jump over it.

## 1. Theorem 1: Hard-Budget Worst-Case Amortized Limit

First align Suruga's notation with the repository notation:

- `\bar R_0(f)=inf_{A\epsilon[f,0]}\max_x E_{\mathrm{coins}}Q_A(x)=a(f)`, i.e. the zero-error worst-case expected query complexity;
- `R_\epsilon(f)` is Suruga's worst-case cost complexity: there exists a randomized algorithm whose pointwise error probability is at most `epsilon` on every input, and whose query count is at most `R_\epsilon(f)` on every input-random-coin path;
- `R_\epsilon(f^k)` in this paper is completely identical.

Let the input be `X\subseteq\{0,1\}^m`, the output universe `Z` finite, and `f(x)\ne\emptyset`. After removing duplicate queries, any deterministic decision tree has depth at most `m`, so there are only finitely many zero-error deterministic decision trees. Denote their set by `\mathcal T_0`.

### 1.1 Lower bound

Finite zero-sum minimax gives

\[
a(f)=\max_{\mu\in\Delta(\mathcal X)}
\min_{T\in\mathcal T_0}\mathbb E_{x\sim\mu}Q_T(x).
\tag{1.1}
\]

Let `mu*` attain the maximum. For any `delta>0`, let `mu_delta=(1-delta)mu*+delta U`, where `U` is uniform on `X`. Then `mu_delta` has full support, and for every `T\in T_0`,

\[
c(\mu_\delta):=\min_{T\in\mathcal T_0}\mathbb E_{\mu_\delta}Q_T
\ge(1-\delta)\min_{T\in\mathcal T_0}\mathbb E_{\mu^*}Q_T
=(1-\delta)a(f).
\tag{1.2}
\]

For any distribution `mu` and any `t>0`, define the full-tree weighted success probability

\[
W_\mu(t):=\max_T\mathbb E_{x\sim\mu}
\left[e^{-tQ_T(x)}\mathbf 1\{T(x)\in f(x)\}\right],
\tag{1.3}
\]

where the maximum ranges over all deterministic decision trees (allowing wrong guesses or early guessing).

**Key expansion.** Take `mu=mu_delta`. Because `mu_delta` has full support and there are finitely many trees, any tree with nonzero error has valid probability under `mu_delta` at least some fixed `gamma_delta>0` below `1`; while a zero-error tree has depth at most `m` and weight at least `e^{-tm}=1-O(t)`. Hence, for `t` small enough, the maximum in (1.3) is attained only on zero-error trees. Therefore

\[
W_{\mu_\delta}(t)
=\max_{T\in\mathcal T_0}\mathbb E_{\mu_\delta}[e^{-tQ_T}]
=1-t\,c(\mu_\delta)+O(t^2),
\tag{1.4}
\]

and hence

\[
\lim_{t\downarrow0}\frac{-\ln W_{\mu_\delta}(t)}{t}=c(\mu_\delta).
\tag{1.5}
\]

**Product-weight lemma.** For any deterministic batch tree `T` on `k` product inputs (allowing interleaved queries across blocks),

\[
\mathbb E_{\mu^k}\left[
e^{-tQ_T}\mathbf 1\{T(x_1,\ldots,x_k)\text{ all correct}\}
\right]\le W_\mu(t)^k.
\tag{1.6}
\]

The proof is by induction on tree height: after an answer to a query to block `j` at the root, the conditional distribution is `\mu_j|b\times\mu^{k-1}`; multiplying by this query's discount and averaging over answers, the single-block part is at most the defining value of `W_\mu(t)`; the other blocks remain independent.

If a batch randomized algorithm has budget `B` and pointwise error at most `epsilon`, then under `mu_delta^k` its correctness probability is at least `1-epsilon` and `Q<=B`, so for any `t>0`:

\[
e^{-tB}(1-\epsilon)
\le \mathbb E_{\mu_\delta^k}[e^{-tQ}\mathbf 1\{\text{all correct}\}]
\le W_{\mu_\delta}(t)^k.
\tag{1.7}
\]

Write `c_epsilon=-\ln(1-epsilon)` and solve:

\[
R_\epsilon(f^k)
\ge \frac{-k\ln W_{\mu_\delta}(t)-c_\epsilon}{t}.
\tag{1.8}
\]

Take `t=t_k=1/\sqrt{k}` and divide by `k`:

\[
\frac{R_\epsilon(f^k)}k
\ge
\frac{-\ln W_{\mu_\delta}(t_k)}{t_k}
-\frac{c_\epsilon}{k t_k}.
\tag{1.9}
\]

By (1.5), the first term tends to `c(mu_delta)`; the second term is `c_epsilon/\sqrt{k}->0`. Combining with (1.2) gives

\[
\liminf_{k\to\infty}\frac{R_\epsilon(f^k)}k
\ge(1-\delta)a(f).
\tag{1.10}
\]

Letting `delta\downarrow0` yields `\liminf\ge a(f)`.

### 1.2 Upper bound

Take a zero-error randomized strategy attaining `a(f)` (a finite zero-sum game, so attainment holds), whose support consists of zero-error trees of depth at most `m`. Use fresh independent random coins on each of the `k` instances, and let `Q` be the total query count. For each fixed input, `E[Q]<=k a(f)`; each tree's query count lies in `[0,m]`, so each block has variance at most `m^2/4`, and independence gives `Var(Q)<=k m^2/4`. Chebyshev:

\[
\Pr\left(Q>k a(f)+\frac m2\sqrt{\frac k\epsilon}\right)\le\epsilon.
\tag{1.11}
\]

Abort and output arbitrarily once this budget is exceeded; this yields an algorithm with pointwise error at most `epsilon` and hard budget `ceil(k a(f)+(m/2)\sqrt{k/\epsilon})`. Therefore

\[
R_\epsilon(f^k)\le
\left\lceil k a(f)+\frac m2\sqrt{\frac k\epsilon}\right\rceil,
\qquad
\limsup_{k\to\infty}\frac{R_\epsilon(f^k)}k\le a(f).
\tag{1.12}
\]

Combining the upper and lower bounds proves Theorem 1.

### 1.3 Relation to Suruga's gap

Suruga's (0.2) consists of an upper bound from "truncating repeated zero-error algorithms" and a lower bound from "comparing with expected cost"; he lists whether the worst-case limit exists and whether it equals one of the endpoints as an open problem (arXiv:2608.04152v1, Sections 1.1 and 1.4). Theorem 1 shows that:

- in the query model, the limit exists;
- the limit is not the lower endpoint `(1-\epsilon)\bar R_0(f)`, but the upper endpoint `\bar R_0(f)`;
- for all `0<epsilon<1` and `a(f)>0`, the lower endpoint is strictly smaller than the true limit;
- when `epsilon=1`, `R_1(f^k)=0`, which is trivial.

This does not conflict with the expected limit in (0.3): for the same task family, expected cost allows each block to be sacrificed with some probability in exchange for a `(1-\epsilon)` discount; whereas the hard-budget amortized limit is completely determined by the zero-error expected cost. In other words, **amortization forces the bounded-error hard budget of a fixed task back to the zero-error expected cost, while expected cost retains the `1-epsilon` factor**.

## 2. Theorem 2: Exact Phase Diagram for Growing Task Families

The input of `Exclude_n` is `e_i`; the query asks whether a coordinate equals `i`, and the output can be any `j\ne i`. It satisfies `a=D=1`, and by the exact argument in `general-profile.md`,

\[
R_\epsilon(f_n^k)=\max\{0,k-m_{n,\epsilon}\},
\qquad
m_{n,\epsilon}=\left\lfloor\frac{-\ln(1-\epsilon)}{-\ln(1-1/n)}\right\rfloor.
\tag{2.1}
\]

As `n\to\infty`, `t_n=-\ln(1-1/n)=1/n+O(n^{-2})`, so `m_{n,\epsilon}/n\to c_epsilon`. Take `k_n=\lfloor lambda n\rfloor`:

- If `lambda<c_epsilon`, then `m_{n,\epsilon}\ge k_n` holds eventually, so `R=0`;
- If `lambda=c_epsilon`, `R=O(1)` and after division by `k_n` it still tends to `0`;
- If `lambda>c_epsilon`, then
  \[
  \frac{R_\epsilon(f_n^{k_n})}{k_n}
  =\frac{k_n-m_{n,\epsilon}}{k_n}
  \longrightarrow 1-\frac{c_\epsilon}{\lambda}.
  \]

Combining gives (0.5).

Since `a(f_n)=1`, the left-hand side is `R/(k a)`. For any `c\in[0,1)`, when `c>0` take `lambda=c_epsilon/(1-c)>c_epsilon`; for `c=0` take `lambda\le c_epsilon`; for `c=1` take `lambda_n\to\infty`. Hence every constant in `[0,1]` can be realized. In particular:

- When `lambda` is below the critical value `c_epsilon`, the amortized ratio is `0` (the entire batch can use zero queries); this is much smaller than `1-epsilon`.
- The width of the critical point itself is `O(1)`; that is, the transition from "zero queries and all correct" to "requiring `Theta(k)` queries" occurs only in the window `k-c_epsilon n=O(1)`. This is an exact first-order phase transition, not a vague threshold criterion.

Example: when `epsilon=0.25`, `c_epsilon=0.28768`.

| `lambda` | `k_n` (`n=8192`) | `R/(k a)` (exact) | Limit `max(0,1-c_epsilon/lambda)` |
|---:|---:|---:|---:|
| `0.5 c_epsilon` | 1178 | 0 | 0 |
| `c_epsilon` | 2356 | 0 | 0 |
| `1.5 c_epsilon` | 3535 | 0.33352 | 0.33333 |
| `3 c_epsilon` | 7070 | 0.66676 | 0.66667 |
| `8 c_epsilon` | 18856 | 0.87508 | 0.87500 |

This table is directly recomputed by `general_family_checks.mjs`.

## 3. Theorems 3--4: Error Allocation and Failure of Strong Direct Sum under Hard Budget

### 3.1 Error-allocation upper bound

For each block `i`, run independently a hard-budget algorithm with budget `R_{delta_i}(f)` and pointwise error at most `delta_i`; when `delta_i=0`, use the optimal deterministic tree `D(f)`. For any fixed tuple of block inputs, the random coins of the blocks are independent, so the probability that the whole batch is correct is at least

\[
\prod_{i=1}^k(1-\delta_i)\ge1-\epsilon,
\tag{3.1}
\]

and the total query budget is at most `\sum_i R_{\delta_i}(f)`. Taking the minimum over all `delta_i` satisfying the constraint gives (0.6).

This theorem places the usual upper bound of "replicating the same single-copy algorithm" into a larger feasible region. For example, on `Exclude_n`, if a block allows error `1/n`, zero-query uniform guessing already achieves pointwise error `1/n` with hard cost `0`; if error `0` is required, one query is necessary, with hard cost `D=1`. Thus the number of blocks allowed to have error is at most `m_{n,epsilon}`, and the remaining blocks must pay one query:

\[
R_\epsilon(f_n^k)
\le k-\min(k,m_{n,\epsilon})
=\max(0,k-m_{n,\epsilon}),
\tag{3.2}
\]

which is exactly (2.1). This shows that the allocation theorem is not loose: it exactly captures the mechanism of "sacrificing a batch of blocks to absorb the global error".

### 3.2 Failure of the strong direct sum `k R_{delta_k}` under hard budget

Take `k_n=m_{n,epsilon}+1`. By (2.1), `R_epsilon(f_n^{k_n})=1`. Let

\[
\delta_n:=1-(1-\epsilon)^{1/k_n}.
\tag{3.3}
\]

From `m_{n,epsilon}=\lfloor c_epsilon/t_n\rfloor` and `k_n=m+1` we have `k_n t_n>c_epsilon`, hence

\[
(1-1/n)^{k_n}=e^{-k_n t_n}<e^{-c_\epsilon}=1-\epsilon
=(1-\delta_n)^{k_n}.
\tag{3.4}
\]

Taking the `k_n`-th root gives `1-1/n<1-\delta_n`, i.e., `delta_n<1/n`. Zero-query uniform guessing has pointwise error exactly `1/n>delta_n` on `Exclude_n`, so an algorithm with budget `0` does not meet error `delta_n`; one query suffices for zero error, so

\[
R_{\delta_n}(f_n)=1.
\tag{3.5}
\]

Therefore

\[
\frac{R_\epsilon(f_n^{k_n})}{k_n R_{\delta_n}(f_n)}
=\frac{1}{m_{n,\epsilon}+1}\longrightarrow0,
\qquad
m_{n,\epsilon}\sim c_\epsilon n.
\tag{3.6}
\]

This gives an unbounded ratio, not a constant-factor difference. Intuitively, the hard-budget `R_delta` is step-shaped as a function of `delta`: on `Exclude_n` it jumps directly from `1` to `0` at `delta=1/n`, while the expected cost `\bar R_delta` can interpolate linearly by "querying with probability `1-n delta`". Hence the strong direct sum in the expected model (Blais-Brody 2019; Suruga's exact version) cannot be carried over to the hard-budget model.

## 4. General Picture and Boundaries

Combining this paper with `general-case.md`, the current status is:

| Layer | Conclusion |
|---|---|
| Arbitrary fixed finite total relation | The limit `\lim_k R_\epsilon(f^k)/k=a(f)=\bar R_0(f)` is proved (Theorem 1), closing the worst-case gap of Suruga's query model at the same time |
| Finite `k` for an arbitrary fixed finite task | Exact upper and lower bounds: `max_t (kK_f(t)-c_\epsilon)/t <= R_\epsilon(f^k) <= min` profile inversion / Markov / Chebyshev |
| Growing task family `(f_n,k_n)` | The ratio can attain all of `[0,1]` (Theorem 2); no uniform positive lower bound depending only on `a,D` exists |
| Direct sum of single-copy error curves | Under hard budget, `R_\epsilon(f^k)` and `k R_{\delta_k}(f)` can differ by an unbounded factor (Theorem 4); the error-allocation upper bound (0.6) is exact on `Exclude_n` |
| Still open | Computing `K_f(t)` or `tau_f(eta)` for general natural function families; optimal concentration bounds on the upper side of the hard-budget general task; the corresponding worst-case limit in communication complexity (Suruga's communication paper 2608.04141 still gives a sandwich) |

Therefore, the "general case" can no longer be summarized by a single scalar `a(f)` or single-copy curve `R_delta(f)`; yet it also does not have to remain merely a profile criterion: fixed tasks are solved exactly, and growing families already have a realizable full phase diagram, an unbounded failure mechanism, and an operational error-allocation upper bound.

## 5. Recomputation

New script:

```powershell
node research\amortized-query\general_family_checks.mjs
```

Checked content and the most recent output (`general_family_results.json`):

- `295` assertions in total;
- `75` phase-diagram checks: `epsilon\in{0.05,0.1,0.25,0.5,0.8}`, `lambda` chosen from `{0.5,1,1.5,3,8} c_epsilon`, `n\in{512,2048,8192}`, verifying (0.5) and the error scale `O(1/n)`;
- `20` threshold checks: when `k=m+1`, `R=1` and `delta_k<1/n`, verifying the jump in Theorem 4;
- `80` allocation checks: the error-allocation upper bound agrees with the exact value on `Exclude_n` for every `n,k,epsilon` combination.

The unified recomputation entry point has been updated to include this script:

```powershell
node research\amortized-query\verify-all.mjs
```

The most recent full run gives `status: "ok"`.
