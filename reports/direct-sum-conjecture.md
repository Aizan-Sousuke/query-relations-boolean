# Direct Sum Conjecture Research Report (Final Summary)

Date: 2026-12-23. This document brings together the complete proofs and counterexamples on amortized query complexity developed in this repository, together with the literature status as of that date on communication complexity and tensor rank. For query complexity, it provides checkable proofs and verification scripts; for communication complexity and tensors, it explicitly distinguishes "independent proof," "literature result," and "recent preprint," and does not present long preprint proofs as independently verified.

We added [Two fixed-distribution limit proofs and submission audit](query-publication-review.md), corresponding to equations (3) and (5) of Theorem 1 of Suruga. Section 2.1.2 below discusses only equation (6). These derivations have not undergone independent peer review.

## 0. Core Conclusions

For the single-valued Boolean version, see the [audit supplement](../research/amortized-query/boolean-audit.md). Exact logarithmic-loss counterexamples still exist under promises. On the full cube, arbitrary XORs of disjoint threshold gates and symmetric Boolean functions of length at least √k satisfy the square-root upper bound. The general case of arbitrary total Boolean functions has not yet been settled uniformly.

The [finite-batch audit version](../research/amortized-query/finite-batch-sharpness.md) supplements the one-sided upper bound at the exact error scale and an exact formula for the search family. Let S be the sum of the costs of k independent random-permutation searches for a single element; then the optimal worst-case success probability under budget B is E[2^{−(S−B)₊}]. Therefore, for fixed 0<ε<1 and N≥3,
\[
R_\varepsilon(Search_N^k)=ka_N+\sigma_N\Phi^{-1}(1-\varepsilon)\sqrt{k}+O_\varepsilon(N).
\]
Here σ_N is the single-block standard deviation. For ε<1/2, this proves that the square-root positive loss cannot be eliminated in general. For general relations, the √log k factor at the exact δ_k scale cannot be eliminated uniformly. See the [English preprint](../paper/manuscript.pdf) and the [audit record](log-penalty-audit.md). For any fixed 0<ε<1, taking the supremum over all finite relations, (Rε−kb(δ_k))/a has order Θ(√(k ln k)). This conclusion concerns only the signed upper-side difference.

| Object | Status | Conclusion |
|---|---|---|
| Deterministic query | Complete proof | Finite tasks satisfy exact direct sum `D(f^k)=kD(f)`. |
| Zero-error randomized query | Complete proof | Finite tasks satisfy exact direct sum `a(f^k)=ka(f)`. |
| Fixed finite task, fixed error | Complete proof | `lim_{k→∞}R_ε(f^k)/k=a(f)=` zero-error worst-case expected, with a general concentration upper bound and an exact profile lower bound; this also closes the worst-case gap of arXiv:2608.04152v1 for the hard query budget `R_ε`. |
| Randomized query, task size growing simultaneously | Counterexamples, exact phase diagram, and profile criterion | Uniform `R/k→a` and bounds of the form `ka-O(D√k)` are both false; `Exclude_n` along `k_n=⌊λn⌋` gives an exact phase diagram and realizes every amortized ratio in `[0,1]`; `K_{f^k}=kK_f`, and the lower-bound criterion is equivalent to `k a τ_f(η)→∞`; `G_{n,n}` already fails at `k=2`. |
| Full family `Search_n` | Complete proof | For every `n≥2`, `R_ε(Search_n^k)/(k a_n)=1±O_ε(k^{-1/2})`, with no coupled threshold between `n` and `k`. |
| Growing direct-product family from a fixed finite library | Complete proof | For any fixed finite task library `{g_i}`, with `F_m=∏g_i^{m_i}` and `N=∑m_i`, every `k≥1` satisfies `R_ε(F_m^k)/(k a(F_m))=1±C_ε/√(kN)`; for `k=1` this is `R_ε(g^N)=N a(g)±O_ε(√N)`. |
| Promise search family `S_{n,m}` | Complete proof | Exact `a_{n,m}=(n+1)/(m+1)-1/C(n,m)`; when `k≥(c_ε/C_0)max{1,(m+1)^4/n²}`, we have `R_ε(S_{n,m}^k)/(k a_{n,m})=1±C_ε/√k`, with constants independent of `n,m`; fixed `m` or `m=O(√n)` requires only a constant-order threshold. |
| Multi-output relation counterexample `Exclude_n` | Complete proof | `a=D=1`, `R_ε(f_n^k)=max{0,k-⌊c_ε/t_n⌋}`; for `k_n=⌊λn⌋` the ratio tends to `max{0,1-c_ε/λ}`, realizing all of `[0,1]` exactly; for the hard budget `k R_{δ_k}`, the strong direct-sum inequality can differ by an unbounded factor. |
| Single-valued promise counterexample `Gap_n` | Complete proof | `a=D=n/2+1`; for `k=n`, `R_ε(Gap_n^n)=O_ε(n log n)=o(n a)`. |
| Promise-free total Boolean counterexample `G_{n,n}` | Complete proof | Zero-error `Ω(n²)`, one-sided error `Õ(n)`; for `k=n`, `R_ε(G^n)=Õ_ε(n²)=o(n a)`, and the additive `O(D√k)` bound also fails. |
| Deterministic communication, total functions | Literature counterexample | Strong direct sum has been refuted; a uniform linear lower bound remains open. |
| Randomized communication, total functions, worst-case input | Partial counterexamples and preprint | The two-sided linear bound for block error has been refuted; a uniform linear lower bound remains unresolved. |
| Complex third-order tensors | Literature counterexamples and partial proofs | Strict subadditivity examples exist for both ordinary rank and border rank; direct sum for repeated copies of the same tensor remains partly open. |
## 1. Models, Error, and Quantifiers

Let `X` be a finite input set and let `f(x)⊆Y` be nonempty; single-valued functions are a special case. The batched task `f^k` requires outputting all `k` answers at once.

- `D(f)`: deterministic worst-case query count. `B(f)` is a uniform depth bound available after deduplication, and may be taken as the number of input positions; it differs from the minimum deterministic worst-case depth `D(f)`.
- `a(f)`: the worst-case expected query count of a zero-error randomized algorithm,
  \[
  a(f)=\inf_{\mathcal A}\max_x \mathbb E_{\mathrm{coins}}[Q_{\mathcal A}(x)].
  \]
- `R_ε(f^k)`: the hard query budget that a public-coin randomized algorithm may not exceed uniformly on every input and every random-coin outcome, while outputting the entire correct answer tuple with probability at least `1-ε` on every input.
- `\bar R_ε`: the version that first takes expectation over the coins and then the maximum over inputs.

In query complexity, a "cell query" reads the entire tuple `(v,L,R,\pi)` at once; a "bit query" reads one bit. After binary encoding the pointers and values, one cell query can be simulated by `O(log n)` bit queries. Therefore the cell model is stronger, and the same lower bound remains valid for the bit model.

## 2. Query Complexity

### 2.1 Fixed Finite Tasks: Exact Direct Sum and the General Profile

For any fixed finite query task and `k` independent instances:

1. Deterministic queries are exactly additive: `D(f^k)=kD(f)`.
2. Zero-error randomized queries are exactly additive: `a(f^k)=ka(f)`.
3. For fixed `0<ε<1`, we have the complete proof
   \[
   \lim_{k\to\infty}\frac{R_\varepsilon(f^k)}{k}=a(f).
   \]

For finite `k`, the general upper and lower bounds are
\[
\left\lceil\max_{t>0}\frac{kK_f(t)-c_\varepsilon}{t}\right\rceil
\le R_\varepsilon(f^k)
\le
\left\lceil k a(f)+\frac{B(f)}2\sqrt{\frac{k}{\varepsilon}}\right\rceil,
\qquad c_\varepsilon=-\ln(1-\varepsilon),
\]
where the general profile is
\[
V_f(t)=\max_{p\in\Delta(\mathcal T)}\min_x
\mathbb E_{T\sim p}\!\left[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ is valid}\}\right],
\qquad K_f(t)=-\ln V_f(t).
\]
By the finite minimax theorem, `V_f(t)=\min_\mu W_\mu(t)`, so this lower bound already subsumes every proof whose only product upper bound is `W_\mu(t)^k`.

For fixed f, `K_f(t)=a(f)t+O(t²)`; see Lemma 1 of positive-classes.md. If `B(f_n)/√k_n→0`, we have the following sufficient condition:
\[
\frac{R_\varepsilon(f_n^{k_n})}{k_n}-a(f_n)\to0
\Longleftarrow
\max_{t>0}\left\{\frac{K_{f_n}(t)}t-\frac{c_\varepsilon}{k_n t}\right\}_+-a(f_n)\to0.
\]
We do not claim the converse for absolute error here.

Moreover, the profile itself is strictly multiplicative under direct sums:
\[
V_{f^k}(t)=V_f(t)^k,\qquad K_{f^k}(t)=kK_f(t).
\]
Also, for `0<alpha<1`, let `c_alpha=-ln(1-(1-alpha)epsilon)`, `ell_alpha=ln(1/(alpha epsilon))`, and `t_{alpha,k}=sup{t:kK_f(t)<=c_alpha}`; then there is the profile-inversion upper bound
\[
R_\varepsilon(f^k)\le \left\lceil\frac{\ell_\alpha}{t_{\alpha,k}}\right\rceil.
\]
Taking `alpha=1/2` and combining with the general lower bound, the Markov bound, and the Chebyshev bound gives
\[
\max\left\{0,\left\lceil\max_{t>0}\frac{kK_f(t)-c_\varepsilon}{t}\right\rceil\right\}
\le R_\varepsilon(f^k)
\le \min\left\{
\left\lceil\frac{\ln(2/\varepsilon)}{t_{\varepsilon,k}}\right\rceil,\
\left\lceil\frac{k a(f)}{\varepsilon}\right\rceil,\
\left\lceil k a(f)+\frac{B(f)}2\sqrt{\frac{k}{\varepsilon}}\right\rceil
\right\}.
\]
#### 2.1.1 General Threshold: Linearization Radius

Define `tau_f(eta)=sup{t>0:K_f(t)>=(1-eta)a(f)t}` (`0<eta<1`). Let `ell_epsilon(f,k):=a(f)-inf_{t>0}(Delta_f(t)/t+c_epsilon/(k t))`, where `Delta_f(t)=a(f)t-K_f(t)>=0`. Then for any task sequence `(f_n,k_n)`,
\[
\frac{\ell_\varepsilon(f_n,k_n)}{a(f_n)}\to1
\iff
\forall\eta>0,\quad k_n a(f_n)\tau_{f_n}(\eta)\to\infty.
\]
Therefore, if there is also a uniform zero-error concentration bound (for example, `B(f_n)/(a(f_n)sqrt(k_n))->0`, or, more weakly, the variance `v(f_n)` of an optimal zero-error strategy satisfies `v(f_n)/(a(f_n)^2 k_n)->0`), then
\[
\frac{R_\varepsilon(f_n^{k_n})}{k_n a(f_n)}\to1.
\]
When k→∞ and a>0, the following four conditions are equivalent: true relative direct sum, single-copy worst-case expected cost b(1/k)/a→1, relative convergence of the profile lower bound, and kaτ(η)→∞ for every 0<η<1. The converse implication for fixed k does not hold. See the [growing-batch theorem](../research/amortized-query/growing-batches.md).

Random stopping with restart on abort gives the following one-sided estimate for an arbitrary task:
\[
\frac{R_\varepsilon(f^k)}{ka}\le\frac{b(\varepsilon/(2k))}{a}
+\frac{\ln(4/\varepsilon)+4/\varepsilon}{\sqrt{k}}+\frac1{ka}.
\]
If an answer can be verified exactly with worst-case expected cost v, then the absolute relative error is at most v/a+Oε(1/√k). Here v is the verification cost. The variance of a zero-error strategy alone, or the per-task curvature at zero, cannot imply relative convergence; see the [audit and counterexamples](../research/amortized-query/growing-necessity.md).

In addition, for any task and `k>=2`, we have `R_epsilon(f^k)<=k R_{delta_k}(f)`, where `delta_k=1-(1-epsilon)^{1/k}`. Hence `G_{n,n}` already satisfies `R_epsilon(G_{n,n}^2)=O_epsilon(R_epsilon(G_{n,n}))=o(2a(G_{n,n}))` at fixed `k=2`: the failure of strong amortized direct sum does not require `k` to grow. The complete derivation and unified threshold table appear in `research/amortized-query/general-case.md`.
#### 2.1.2 Closing the Hard-Budget Gap for Fixed Tasks and the Exact Phase Diagram for Growing Families

Daiki Suruga, [Zero-error expectation equals amortized query complexity](https://arxiv.org/abs/2608.04152v1) (2026 preprint), proves for finite total relations the exact expectation-cost limit `lim_k \bar R_ε(f^k)/k=(1-ε)\bar R_0(f)`, and gives only

\[
(1-\varepsilon)\bar R_0(f)\le\liminf_k\frac{R_\varepsilon(f^k)}k\le\limsup_k\frac{R_\varepsilon(f^k)}k\le\bar R_0(f),
\]

for the hard-budget worst-case cost, leaving the existence of the worst-case limit as an open problem. The paper's `R_ε` has exactly the same definition as the hard-budget `R_ε` in this repository. Aligning the fixed-task limit `R_ε(f^k)/k→a(f)` already proved in this repository with `a(f)=\bar R_0(f)` immediately yields

\[
\boxed{\lim_{k\to\infty}\frac{R_\varepsilon(f^k)}k=\bar R_0(f)}
\]

for every finite total relation and `0<ε<1`. Thus the worst-case gap in the query model is closed: the limit exists and equals the upper endpoint, while the lower endpoint `(1-ε)\bar R_0(f)` is strictly not tight for `ε>0` and `a(f)>0`. The expectation-cost limit remains `(1-ε)\bar R_0(f)`; the two differ by a factor of `1/(1-ε)`. This conclusion does not involve Suruga's communication paper `arXiv:2608.04141`, the distributional worst-case-cost branch, or quantum queries. See Section 1 of `research/amortized-query/general-family.md` for the complete proof.

This repository further gives quantitative conclusions for growing families that do not rely on the criterion. For `Exclude_n`, write `c_ε=-ln(1-ε)` and `t_n=-ln(1-1/n)`, and take `k_n=⌊λn⌋`; the exact value `R_ε(f_n^k)=max{0,k-⌊c_ε/t_n⌋}` gives

\[
\lim_{n\to\infty}\frac{R_\varepsilon(f_n^{k_n})}{k_n a(f_n)}
=\max\left\{0,1-\frac{c_\varepsilon}{\lambda}\right\}.
\]

As `λ` varies, this ratio ranges over all of `[0,1]`, while `a(f_n)=D(f_n)=1`. Therefore no uniform positive constant lower bound depending only on `a,D` exists. Moreover, in the hard-budget model, `R_ε(f^k)` does not satisfy `R_ε(f^k)≥C k R_{δ_k}(f)` (`δ_k=1-(1-ε)^{1/k}`): at `k_n=⌊c_ε/t_n⌋+1`, we have `R_ε(f_n^{k_n})=1`, while `R_{δ_n}(f_n)=1` and `k_n \asymp c_ε n`, so the ratio tends to zero at rate `1/n`. On the upper-bound side, for every finite task there is an error-allocation theorem:

\[
R_\varepsilon(f^k)\le
\min_{\substack{0\le\delta_i<1\\\prod_i(1-\delta_i)\ge1-\varepsilon}}
\sum_{i=1}^k R_{\delta_i}(f),
\qquad R_0(f)=D(f),
\]

and it attains the exact value on `Exclude_n`. See `research/amortized-query/general-family.md` for the complete proof and verification.

### 2.2 `Search_n`: A Uniform Solution as the Scale Grows

The input is a nonempty `S⊆[n]`; a query is `i∈S`, and the output is any `i∈S`. The single-instance zero-error complexity is
\[
a_n=\frac{(n-1)(n+2)}{2n}.
\]
The weight profile of this task has no small-`t` plateau, which yields the explicit bound holding simultaneously for all `n≥2`:
\[
\left|\frac{R_\varepsilon(\mathrm{Search}_n^k)}{k\,a_n}-1\right|
\le
\frac1{\sqrt{\varepsilon k}}
+\frac{2\sqrt{c_\varepsilon/6}}{\sqrt{k}}
+\frac{8\sqrt e\,c_\varepsilon+1}{k}.
\]
The right-hand side is independent of `n`, so for every sequence `n=n(k)` with `k→∞`,
\[
\frac{R_\varepsilon(\mathrm{Search}_n^k)}{k\,a_n}\longrightarrow1
\]
with uniform error `O_ε(k^{-1/2})`. See `uniform-direct-sum.md` for the complete derivation and numerical verification.
### 2.3 Two Whole Provable Classes: Fixed-Block Direct Products and Promise Search `S_{n,m}`

Earlier results reduced general growing families to profile/radius criteria and provided counterexamples. Here we add two positive regions that hold directly for whole classes without any criterion and come with explicit bounds; see `research/amortized-query/positive-classes.md` for the complete proofs.

#### 2.3.1 The Direct-Product Class from a Fixed Finite Library

**Lemma (local linearization of a finite task).** For any finite task `g` with `a(g)>0`, there exist `t_g>0` and `C_g>0` such that
\[
K_g(t)\ge a(g)t-C_gt^2,\qquad 0<t\le t_g.
\]
The proof uses only the finite set of decision trees: split the distribution `p` into its zero-error part and a bad-tree mass `α`. If `α` is large, the validity probability on some input is directly below `1-a(g)t`; if `α` is small, use the fact that the zero-error strategy has mean at least `a(g)` on some input, and then apply to `e^{-tq}` the chord upper bound of a convex function on `[0,B]`. Both cases give `V_g(t)≤1-a(g)t+C_1t²`, and taking negative logarithms proves the lemma.

Let the fixed finite task library be `g_1,...,g_s`, with `a_i=a(g_i)>0` and `B_i=B(g_i)`; take `t_i,C_i` from the lemma, where `B_i` is the depth bound of the optimal strategy used. Let
\[
t_*=\min_i t_i,\quad C_*=\max_i C_i,\quad
a_{\min}=\min_i a_i,\quad B_{\max}=\max_i B_i.
\]
For a nonzero multiplicity vector `m=(m_1,...,m_s)`, let `N=∑m_i`, and write `F_m=∏g_i^{m_i}`, `a(F_m)=∑m_i a_i`.

**Theorem.** For every `k≥1` and `0<ε<1`,
\[
\boxed{
\left|\frac{R_\varepsilon(F_m^k)}{k\,a(F_m)}-1\right|
\le\frac{C_\varepsilon}{\sqrt{kN}},
}
\]
where
\[
c_\varepsilon=-\ln(1-\varepsilon),\qquad
C_{\rm low}=\max\left\{2\sqrt{C_*c_\varepsilon},\frac{2c_\varepsilon}{t_*}\right\},
\]
\[
C_\varepsilon=\max\left\{
\frac{C_{\rm low}}{a_{\min}},\
\frac{B_{\max}}{2a_{\min}\sqrt{\varepsilon}}+\frac1{a_{\min}}
\right\}.
\]

**Proof sketch.** Upper bound: run the optimal zero-error randomized strategy for each block independently. The total query count has mean at most `A=ka(F_m)` and variance at most `kN B_max²/4`; Chebyshev truncation gives `A+(B_max/2)√(kN/ε)+1`. Lower bound: additivity of the profile under direct products, `K_{g×h}=K_g+K_h`, together with power multiplicativity gives `K_{F_m^k}(t)=∑k m_iK_{g_i}(t)≥At-C_*kNt²` (`0<t≤t_*`). Then use the general profile lower bound: maximize `(At-C_*kNt²-c_ε)/t` over `t≤t_*`. When `M=kN` is large, the optimal loss is `2√(C_*c_εM)`; when `M` is small, it is controlled by `2c_ε/t_*`, giving uniformly `R≥A-C_low√M`. Combining both sides and dividing by `A≥a_min kN` proves the claim.

Three immediate corollaries:

- Taking a single block `g` and `k=1` gives `R_ε(g^N)=N a(g)±O_{\varepsilon,g}(√N)`; growth in scale alone does not cause the amortized ratio to drop.
- Any finite mixture and any growth of multiplicities has uniform `O(1/√(kN))` error, with constants depending only on the task library and `ε`.
- The blocks may be multi-output relations, promise tasks, or total Boolean functions. The counterexample `Exclude_n` is not in this library: both its answer-label count and its zero-query success probability `1-1/n` vary with `n`, so it cannot be generated by a fixed finite library.
#### 2.3.2 The Full-Parameter Promise Search Family `S_{n,m}`

For `1≤m<n`, the input satisfies `S⊆[n]` and `|S|≥m`; a query tests membership, and the output is any `i∈S`. For `m=1` this is `Search_n`; for `m=n-1` it degenerates to an `Exclude_n`-type task. Sampling a random permutation until a hit (or, after `n-m` misses, outputting the remaining element) gives the exact zero-error expectation
\[
a_{n,m}=\frac{n+1}{m+1}-\frac{1}{\binom{n}{m}}.
\]
For the uniform `m`-element subset distribution, let `Q=min(T,n-m)`; then `ET=(n+1)/(m+1)` and `Var(T)≤(ET)²`, so `EQ²≤8a_{n,m}²`. Running `k` copies independently and applying Chebyshev gives the unconditional upper bound
\[
R_\varepsilon(S_{n,m}^k)\le k a_{n,m}+a_{n,m}\sqrt{\frac{8k}{\varepsilon}}+1.
\]
On the lower-bound side, write `T_m=ln(1+1/m)` and `C_0=7e/2`. Under the uniform `m`-element subset distribution, for all `t≤T_m` the "keep querying until a hit" tree is optimal (by induction on the remaining `N,M`), and its moment-generating function satisfies
\[
-\ln\mathbb E e^{-tQ}\ge a_{n,m}t-C_0a_{n,m}^2t^2,
\qquad t\le T_m,\quad a_{n,m}t\le1.
\]
Substituting this distribution into the task profile and combining with the general profile lower bound yields: as soon as
\[
k\ge\frac{c_\varepsilon}{C_0}
\max\left\{1,\frac{(m+1)^4}{n^2}\right\},
\]
we have
\[
\boxed{
\left|\frac{R_\varepsilon(S_{n,m}^k)}{k\,a_{n,m}}-1\right|
\le\frac{C_\varepsilon}{\sqrt k},\qquad
C_\varepsilon=\max\left\{\sqrt{14e\,c_\varepsilon},\ \sqrt{\frac8\varepsilon}+1\right\}.
}
\]
Here we use `a_{n,m}≥n/(m+1)`, `a_{n,m}≥1`, `T_m≥1/(m+1)`, and `R≤ka+a√(8k/ε)+1`; the constants are completely independent of `n,m`.

Covered region: for fixed `m` or `m=O(√n)`, the threshold only requires `k≥O_ε(1)`; for `m=Θ(n)`, a sufficient condition is `k≳_ε n²`. At the boundary `m=n-1`, the task is equivalent to `Exclude_n`, with exact value
\[
R_\varepsilon(S_{n,n-1}^k)=\max\left\{0,\ k-\left\lfloor\frac{c_\varepsilon}{-\ln(1-1/n)}\right\rfloor\right\}.
\]
For fixed error, the uniform relative error over all m is `Oε(1/√k+n/k)`. As n→∞, uniform convergence holds if and only if k/n→∞. In the intermediate regime n≪k≪n² the limit is 1, but the endpoint m=n−1 rules out a uniform square-root rate. See Section 3 of positive-classes.md for the proof.
### 2.4 Counterexamples to Uniform Strong Direct Sum as the Scale Grows

#### 2.4.1 Multi-Output Relation `Exclude_n`

Take `X_n={e_1,...,e_n}` and `f_n(e_i)=[n]\setminus{i}`, i.e., output any index different from the hidden index. A single query solves the task with zero error, so
\[
a(f_n)=D(f_n)=1.
\]
Let
\[
t_n=-\ln\!\left(1-\frac1n\right),\qquad
m_{n,\varepsilon}=\left\lfloor\frac{c_\varepsilon}{t_n}\right\rfloor.
\]
Guessing the output without queries succeeds on each block with probability `1-1/n`, while any batched protocol must query at least `k-m` blocks. Hence, for every `k,ε`, we have the exact value
\[
\boxed{R_\varepsilon(f_n^k)=\max\{0,k-m_{n,\varepsilon}\}.}
\]
Taking `k=n`, we have `m_{n,ε}~c_ε n`, so
\[
\frac{R_\varepsilon(f_n^n)}n\longrightarrow
\max\{0,1-c_\varepsilon\}
=\max\{0,1+\ln(1-\varepsilon)\}<1=a(f_n).
\]
Its general profile is exactly `K_{f_n}(t)=min{t,t_n}`; the plateau at `t≈1/n` is precisely the source of the counterexample.
#### 2.4.2 Single-Valued Promise Function `Gap_n`

Take even `n≥4` and `r=n/2`, with input domain
\[
\mathcal X_n=\{S\subseteq[n]:|S|=0\text{ or }|S|\ge r\},
\qquad
g_n(S)=\mathbf 1\{S\ne\varnothing\}.
\]
This is a single-valued Boolean function on the input set, but it still has a promise. On the empty input, every zero-error path must query at least `r+1` bits: otherwise the unqueried positions could contain `r` elements forming a nonempty valid set consistent with the transcript on the empty input. Querying `r+1` fixed bits suffices to decide, so
\[
a(g_n)=D(g_n)=\frac n2+1.
\]
In the batched setting, sample `q` bits uniformly from each block and accept if a sampled bit is `1`; the false-negative rate on positive blocks is at most `2^{-q}`. Taking `q=⌈log₂(k/ε)⌉` and applying a union bound over `k` blocks gives
\[
R_\varepsilon(g_n^k)\le
k\min\left\{\frac n2+1,\left\lceil\log_2\frac{k}{\varepsilon}\right\rceil\right\}.
\]
With `k=n` fixed,
\[
\frac{R_\varepsilon(g_n^n)}{n\,a(g_n)}
\le
\frac{\lceil\log_2(n/\varepsilon)\rceil}{n/2+1}\longrightarrow0.
\]
This example is already single-valued Boolean, but still relies on a promise; the next example removes the promise.

#### 2.4.3 Promise-Free Total Boolean Function `G_{n,n}`

Take even `n≥8` and a balanced directed binary tree `T` with `n` labeled leaves and height `O(log n)`. Place the tuple
\[
(v,L,R,\pi)\in\{0,1\}\times(M\cup\{\bot\})^3,\qquad M=[n]^2.
\]
in each cell of `[n]×[n]`. Define `g_{n,n}` to output `1` if and only if:

1. exactly one column `b` has all cell values equal to `1`;
2. in column `b`, exactly one cell `a` has a tuple different from `(1,⊥,⊥,⊥)`;
3. for each `j≠b`, following the left/right pointers from `a` along path `T(j)` reaches, without interruption, a cell `z_j` of value `0` in column `j`;
4. `G={j≠b:\pi(z_j)=a}` has size exactly `n/2`.

Every input has a definite output, so this is a total Boolean function defined on the entire cube, with no promise.

**Zero-error lower bound.** For every even `n≥8`, a complete potential-function proof gives
\[
R_0^{\mathrm{cell}}(g_{n,n})\ge\frac{n^2}{64}.
\]
The proof uses the hard distribution in which each column independently places one zero uniformly at random and all pointers are `⊥`. If a transcript has discovered only `<n/2` zeros and has made at most `n(n-1)-2n` queries, one can delete the target leaf from a column whose zero has not been discovered, embed the remaining full binary tree into unqueried cells, and complete it to a positive input consistent with all answers. Define the number of compromised columns `A_t`, the query count in uncompromised columns `B_t`, and the potential function
\[
I_t=A_t+\frac2n B_t.
\]
Checking the three cases—"already compromised column," "just crossed the `n/2`-query threshold," and "still not above the threshold"—term by term yields
\[
\mathbb E[I_{t+1}-I_t]\le\frac4n.
\]
Taking `t_0=⌊n²/16⌋` gives `E[I_{t_0}]≤n/4`; Markov's inequality implies that at least half of the hard inputs satisfy `I_{t_0}<n/2`, and stopping early on such inputs contradicts the completion lemma. Therefore
\[
\mathbb E_{\mathsf{hard}}[Q]\ge\frac12\left\lfloor\frac{n^2}{16}\right\rfloor\ge\frac{n^2}{64},
\]
and Yao's principle then gives the randomized zero-error lower bound. The complete step-by-step derivation appears in Section 2.2 of `total-boolean-counterexample.md`.
**One-sided error upper bound.** For a given column `j`, scan column `j` to obtain the candidate special-cell set `C`, and let `B={col(a):a∈C}` be the set of candidate columns. When `|B|≥2`, take a candidate `a` and another candidate column `k`, and follow the pointers according to `T(k)`: if a zero cell in column `k` is reached, that column cannot be all `1`, so delete all candidates in that column; otherwise `a` cannot be the special cell, so delete `a`. Each round deletes at least one candidate or an entire column of candidates; there are at most `n` rounds, each using `O(log n)` queries. Finally, scan the remaining columns to verify the unique special cell, then verify all `n-1` paths from that cell and count `|G|`. The deterministic decider `Good(j)` decides exactly "the input is positive and `j∈G`," using `O(n log n)` cell queries. Choosing `j` uniformly at random gives a one-sided error `1/2` algorithm; repeating twice gives one-sided error `1/4`, hence the bit-query upper bound
\[
R_{1/4}(G_{n,n})=\widetilde O(n).
\]
Each cell is encoded in `1+3⌈log₂(n²+1)⌉=O(log n)` bits, the input length is `N_n=O(n² log n)`, and the function is defined on the full Boolean cube.

**Batched counterexample.** For `k` blocks, independently repeat the above one-sided error `1/4` algorithm
\[
t=\left\lceil\log_4\frac{4k}{\varepsilon}\right\rceil=O\!\left(\log\frac{k}{\varepsilon}\right)
\]
times and take OR. Negative blocks are never falsely accepted, and a positive block has error at most `(1/4)^t≤ε/(4k)`; applying a union bound over `k` blocks yields
\[
R_\varepsilon(G_{n,n}^k)
\le
O_\varepsilon\!\left(kn\log^2 n\log\frac{k}{\varepsilon}\right)
=\widetilde O_\varepsilon\!\left(kn\log\frac{k}{\varepsilon}\right).
\]
Taking `k=n`:
\[
R_\varepsilon(G_{n,n}^n)=\widetilde O_\varepsilon(n^2),
\qquad
n\,a(G_{n,n})=\Omega(n^3),
\]
hence
\[
\frac{R_\varepsilon(G_{n,n}^n)}{n\,a(G_{n,n})}
\le
O_\varepsilon\!\left(\frac{\log^2 n\log(n/\varepsilon)}n\right)\longrightarrow0.
\]
Also, since `D(G_{n,n})≤N_n=O(n² log n)`, we have
\[
D(G_{n,n})\sqrt n=O(n^{2.5}\log n)=o(n^3),
\]
so additive direct-sum bounds of the form `R_ε(f^k)≥ka(f)-C D(f)√k` fail on this total Boolean family for every constant `C`. See `total-boolean-counterexample.md` for the complete proof and the `Good(j)` elimination proof.

### 2.5 Query Model Status Table

| Model/restriction | Fixed finite task | Scale growing simultaneously |
|---|---|---|
| Deterministic | Exactly additive | Bounded by total depth/query count |
| Zero-error randomized | Exactly additive | Uniform strong limit does not hold automatically |
| Constant-error randomized, general relations | `R/k→a` | `Exclude_n` makes the strong form fail |
| Constant-error randomized, single-valued Boolean | Same as above | `Gap_n` (promise) fails |
| Constant-error randomized, total Boolean | Same as above | `G_{n,n}` fails without a promise |
| Full `Search_n` family | Exact single-block `a_n` | Uniform `1±O_ε(k^{-1/2})` proved |
| Fixed finite library direct product `∏g_i^{m_i}` | Exact single-block `Σm_i a_i` | Uniform `1±C_ε/√(kN)` proved, including whole-batch growth at `k=1` |
| Promise search `S_{n,m}` | Exact single-block `a_{n,m}` | Under `k≥(c_ε/C_0)max{1,(m+1)^4/n²}`, uniform `1±C_ε/√k` proved, constants independent of `n,m` |
## 3. Communication Complexity: Literature Status as of That Date

The following are not consequences of this round's query proofs; the communication model allows arbitrary messages across blocks, so quantifiers and conclusions must be handled separately.

### 3.1 Deterministic Communication

- **The strong form has been refuted by a counterexample.** Simon Mackenzie and Abdallah Saffidine, [Refuting the Direct Sum Conjecture for Total Functions in Deterministic Communication Complexity](https://arxiv.org/pdf/2411.19003), give a family of total Boolean functions with unbounded complexity for which taking `k=178` in Section 5 of the revised preprint already saves a fixed positive proportion. Therefore neither exact direct sum nor `D(f^k)≥k(D(f)-C)` holds.
- For fixed `f`, let `a_k=D(f^k)`. Batching gives subadditivity `a_{qm+r}≤q a_m+a_r`, hence `lim_k a_k/k=inf_m a_m/m`; a single strict saving refutes the exact limit for that function.
- **Still unresolved:** a uniform linear lower bound for all total functions. It is known that
  \[
  \max\{D(f),k(\sqrt{D(f)/2}-\log_2 n-O(1))\}
  \le D(f^k)\le kD(f),
  \]
  and also `D(f^k)≥k log₂ rank_{\mathbb R}M_f`. The square-root term is far weaker than linear, and only families with `D=O(log rank)` have a constant-factor lower bound.

### 3.2 Randomized Communication

- **Partial progress for finite batches.** Minbo Gao, Penghui Yao, and Yifan Zhou, [An Almost Tight Compression for Interactive Communication](https://arxiv.org/html/2612.20520v1) (2026 preprint), give, for fixed `0<ε<ρ<1/2` and sufficiently large single-copy complexity, a per-coordinate-error compression lower bound `Ω_{ε,ρ}(k D_ρ^μ(f)/log(2+k))`. For fixed constant error, it is known that
  \[
  R_\varepsilon^{\mathrm{per}}(f^k)\le R_\varepsilon(f^k)
  \le\min\{kD(f),O_\varepsilon(k\log(2k)R_\varepsilon(f))\}.
  \]
- **The two-sided linear bound for block error has been refuted.** Blais and Brody, [Optimal Separation and Strong Direct Sum for Randomized Query Complexity](https://arxiv.org/abs/1908.01020), use a query-to-communication lifting to give total functions attaining `Θ(k log k R_{1/3}(f))`.
- **The fixed-distribution version has been refuted.** Based on the Rao–Sinha construction, Gao–Yao–Zhou show that there exist Boolean functions and distributions varying with `k` such that `D_ρ^μ=Ω(log k)` while `D_ε^{μ,k}=O(k log log k)`; this is a distributional lower bound, not a worst-case-input lower bound for total functions.
- **Fixed task, block error: preprint and conditional results.** Daiki Suruga, [Zero-error information equals amortized communication complexity](https://arxiv.org/html/2608.04141v1), uses zero-error internal information complexity `I_0` to give
  \[
  \lim_k\bar R_\varepsilon(f^k)/k=(1-\varepsilon)I_0(f),\qquad
  (1-\varepsilon)I_0(f)\le\liminf_k R_\varepsilon(f^k)/k\le\limsup_k R_\varepsilon(f^k)/k\le I_0(f).
  \]
  A separation `I_0=O(s)`, `R_ε=2^{Ω(s)}` already exists for general search relations; however, relations may have multiple answers, so this does not settle total single-valued functions. A uniform linear lower bound for worst-case-input randomized communication on total functions remains unresolved.
- There are also counterexamples for zero-error average communication under a specified distribution: Kol–Moran–Shpilka–Yehudayoff, Direct Sum Fails for Zero Error Average Communication (ITCS 2014).
## 4. Tensor Rank

Consider finite-dimensional third-order tensors over the complex field, where `R` is ordinary rank and `\underline R` is border rank.

- **Counterexample.** Yaroslav Shitov, [A counterexample to Strassen's direct sum conjecture](https://arxiv.org/abs/1712.08660), Acta Mathematica 222 (2019), gives strict subadditivity for ordinary rank; Arnold Schönhage (1981) gives strict subadditivity for border rank.
- **The constant factor for two components is settled.** Projection and concatenation give
  \[
  \frac{R(A)+R(B)}2\le\max\{R(A),R(B)\}\le R(A\oplus B)\le R(A)+R(B),
  \]
  and similarly for border rank. The multi-component maximum argument gives only the average.
- **Direct sum for repeated copies of the same tensor still has a gap.** Flattening rank gives
  \[
  \max\{R(T),k\,d(T)\}\le R(T^{\oplus k})\le kR(T).
  \]
  Whether a general tensor `T` is exactly additive for all `k` has not been settled uniformly; for the `2×2` matrix multiplication tensor, two copies have rank `14=2×7` (Rupniewski, 2022).
- The asymptotic rank of Kronecker powers satisfies `\widetilde R(T^{\oplus k})=k\widetilde R(T)` by Strassen's asymptotic spectral theorem; this relies on a literature theorem, and does not mistake asymptotic rank additivity for ordinary-rank direct sum.

## 5. Open Problems and Acceptance Targets

| Problem | Current obstacle | Minimal acceptance target |
|---|---|---|
| Linearization radius for general growing task families | `K_{f_n}(t)` and `τ_{f_n}(η)` lack characterizations by complexity invariants on natural total Boolean function families | Give upper/lower bounds on `τ_f(η)` using certificate complexity, block sensitivity, polynomial degree, etc., or give a new explicit radius family |
| Promise search | Uniform convergence threshold over all m is settled | Find exact finite-batch values for each parameter |
| Uniform linear bound for deterministic communication | Converting rectangle covers to protocols loses a square, and cross-block messages mix inputs | For an explicit family with unbounded `D/log rank`, prove a per-copy lower bound exceeding `√D` by an unbounded factor |
| Worst-case-input randomized communication | Per-coordinate error and block error aggregate differently, so distributional counterexamples cannot be used directly | Simultaneously give a low-cost protocol and a single-copy randomized lower bound on a total function family; or prove a uniform linear lower bound |
| Block error for fixed communication tasks | Suruga's sandwich does not prove existence of the hard upper limit, and the relation between `I_0` and single-copy `R_ε` is undetermined | Give a total-function family with `I_0=o(R_ε)` to determine the limit of `R_ε(f^k)/k` |
| Ordinary rank for repeated copies of the same tensor | Simple terms can mix across blocks and cancel | Find a tensor with `d(T)<R(T)` and prove that the two-copy rank is at most `2R-1` |

Boundary: `k=1` degenerates to the original task; constant functions and the zero tensor are excluded from cost ratios; conclusions about cross-block messages in the communication model are not transferred to the block-by-block query model, nor are relation counterexamples transferred to total single-valued functions.

## 6. Verification and File Index

Run all deterministic checks with one command:

```powershell
node research\amortized-query\verify-all.mjs
```

The latest run result is written to `research/amortized-query/verification-summary.json` with status `ok`, and includes:

- 24 rows of representative numerical bounds for fixed finite tasks and 5 sets of exact small-state checks;
- 180 checks of the uniform bound for `Search_n`, with zero failures;
- 592 assertions for `Exclude_n` and 18,097 assertions for `Gap_n`;
- 8 basic positive and negative tests for the balanced-pointer function;
- 1,020 comparisons for `Good(j)` decisions, 192 randomly perturbed inputs, and 8 rounds of elimination tests with garbage candidates, with a maximum of 21 queries;
- 4,270 checks of zero-error potential-function constants and 32 checks of batched union bounds;
- 537 checks of general profiles: 121 exact sandwich checks for `Exclude_n`, 18 `tau(eta)` boundary checks, 40 `Search_n` consistency checks, and 28 fixed-`k` amplification-parameter checks;
- 295 checks of growing-family phase diagrams: 75 `Exclude_n` phase-diagram checks, 20 `k=m+1` threshold-jump checks, and 80 tightness checks for the error-allocation upper bound;
- 3,936 checks of the positive classes: 55 exact mean and second-moment/full-query optimal-region checks for `S_{n,m}`, 880 local-linearization samples, 42 explicit two-sided bounds satisfying the threshold, 24 zero-query boundary checks at `m=n-1`, and 252 direct-product profile checks for the fixed library `{Majority_3,Search_3,Exclude_3}`.

Run separately:

```powershell
node research\amortized-query\amortized_query.mjs
node research\amortized-query\amortized_query.mjs --check-small
node research\amortized-query\uniform_scaling.mjs
node research\amortized-query\exclude_counterexample.mjs
node research\amortized-query\single_valued_counterexample.mjs
node research\amortized-query\total_boolean_counterexample.mjs
node research\amortized-query\general_profile_checks.mjs
node research\amortized-query\general_family_checks.mjs
node research\amortized-query\positive_class_checks.mjs
```

- New growing-batch checks include depth counterexamples for 40 inputs, 505 random stopping paths, and 225 sandwich parameters.

Core files:

- `research/amortized-query/growing-batches.md` and `growing_batch_checks.mjs` give the growing-batch necessary-and-sufficient theorem, verifiable task classes, and numerical checks.

- `research/amortized-query/report.md`: limit theorem for fixed finite tasks and numerical bounds for `Search_n` and `Majority_3`;
- `research/amortized-query/uniform-direct-sum.md`: uniform bound for the full `Search_n` family;
- `research/amortized-query/general-profile.md`: general profile `K_f(t)`, `Exclude_n`, `Gap_n`, and the status table;
- `research/amortized-query/general-case.md`: profile multiplicativity, inversion upper bound, linearization radius `tau_f(eta)`, and the general threshold criterion;
- `research/amortized-query/total-boolean-counterexample.md`: full definition of the total Boolean balanced-pointer function, the zero-error potential-function proof, the `Good(j)` one-sided error algorithm, and the batched direct-sum counterexample;
- `research/amortized-query/total_boolean_counterexample.mjs`: verification of positive examples, hard negative examples, `Good(j)`, candidate elimination, random perturbations, analytic constants, and batched union bounds;
- `research/amortized-query/general_profile_checks.mjs`: numerical checks of general profile inversion upper bounds and the linearization radius;
- `research/amortized-query/general-family.md`: closing the hard-budget worst-case gap, the exact phase diagram for growing families, the error-allocation upper bound, and the failure of `k R_{δ_k}` strong direct sum;
- `research/amortized-query/general_family_checks.mjs` / `general_family_results.json`: verification of the three new conclusions above;
- `research/amortized-query/positive-classes.md`: complete proofs, explicit constants, and boundaries for the fixed finite library direct-product class and the promise search family `S_{n,m}`;
- `research/amortized-query/positive_class_checks.mjs` / `positive_class_results.json`: 3,936 numerical and structural checks for the positive classes;
- `research/amortized-query/verify-all.mjs`: unified verification entry point;
- `research/amortized-query/verification-summary.json`: machine-readable summary of unified verification.