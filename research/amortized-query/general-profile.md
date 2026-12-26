# General Direct Sum for Arbitrary Query Tasks: A Generic Profile Theorem and Single-Valued Counterexamples

Date: 2026-12-23. Building on `report.md` and `uniform-direct-sum.md`. This paper answers "what should be done for an arbitrary function family after all". The core conclusion is: for arbitrary multi-output query tasks, a uniform amortized bound depending only on `a(f)` and `D(f)` is false; moreover, even when restricted to promise-free total Boolean single-valued functions defined on the entire Boolean cube, uniform strong direct sum is still false (Section 5); but for all tasks there exists an exact one-dimensional generic profile `K_f(t)`, and the profile gives a general lower bound.

## 1. Summary of Conclusions

1. For general multi-output relations/tasks, even with `a(f)=1` and `D(f)=1`, it is still possible that `R_epsilon(f^k)=0` while `ka(f)=k`; taking `k=n`, `R_epsilon(f^n)/n` converges to `max{0, 1+ln(1-epsilon)}<1`. Therefore no uniform `R/k -> a` or `ka-O(D sqrt(k))`-type bound depending only on `a,D` exists.
2. Single-valued Boolean functions are also insufficient: the density-gap function `Gap_n` satisfies `a=D=n/2+1`, but `R_epsilon(Gap_n^n)=O_epsilon(n log n)`, so `R/(n a)->0`. More strongly, the balanced pointer function `G_{n,n}` on the promise-free full cube has `a=Ω(n²)` and `R_{1/4}=Õ(n)`, and after amplification likewise gives `R/(n a)->0`. Both appear in Section 5.
3. For every finite task `f`, define the single-block **max-min weighted profile**
   \[
   V_f(t)=\max_{\text{randomized algorithm }p}\ \min_x
   \mathbb E_{T\sim p}\bigl[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ valid}\}\bigr],
   \qquad K_f(t)=-\ln V_f(t).
   \tag{1}
   \]
   Then there is an exact general lower bound
   \[
   R_\epsilon(f^k)\ \ge\
   \max\left\{0,\left\lceil
   \max_{t>0}\frac{kK_f(t)-c_\epsilon}{t}
   \right\rceil\right\},
   \qquad c_\epsilon=-\ln(1-\epsilon).
   \tag{2}
   \]
   This is the strongest lower bound achievable by all weight/product-distribution proofs: it is equivalent to taking the infimum over all input distributions `mu`, rather than guessing a full-support distribution.
4. For fixed `f`, `K_f(t)=a(f)t+O(t^2)` (`t downarrow 0`), and (2) immediately reproves the fixed finite-task limit `R_epsilon(f^k)/k -> a(f)`.
5. For growing scale, the real parameters are not the two numbers `a,D` but the entire profile `K_f(t)` (especially its plateau and curvature near `t ~ 1/sqrt(k)`). The profile of `Search_n` has no small-`t` plateau, giving the uniform bound of the previous paper; `Exclude_n` develops a constant-order plateau at `t~1/n`, and `Gap_n` at `t=1/n` already pushes `K/t` down to `O(log n)`; both destroy uniform estimates.

## 2. Counterexample: Uniform Bounds Based Only on `a(f)` and `D(f)` Are Impossible

### 2.1 The task `Exclude_n`

The input domain consists of `n` unit vectors

\[
\mathcal X_n=\{e_1,\ldots,e_n\},
\]

Querying the `j`-th bit tells whether `x=e_j`. The output set is `[n]`, and the valid relation is

\[
f_n(e_i)=[n]\setminus\{i\}.
\]

That is, given "the excluded index `i`", output any index **not equal to `i`**. This is a multi-output relation; if only single-valued functions are allowed, `f_n` is not a function.

### 2.2 Single-block complexity

Query any coordinate `j`:

- If the answer is `0`, then `i≠j`, and outputting `j` is valid;
- If the answer is `1`, then `i=j`, and outputting any `j'≠j` is valid.

Thus one query solves it with zero error, and zero queries cannot solve it (the intersection of all valid sets is empty). Therefore

\[
a(f_n)=D(f_n)=1.
\tag{3}
\]

However, guessing an output `j` uniformly at random with zero queries hits a valid output with probability `1-1/n` on any fixed input `e_i`. This makes the cost of the error model develop a plateau that varies with `n`.

### 2.3 Exact batch value

Write

\[
t_n=-\ln\left(1-\frac1n\right)>0,
\qquad
m_{n,\epsilon}=\left\lfloor\frac{c_\epsilon}{t_n}\right\rfloor.
\tag{4}
\]

Then for every `k≥1` and `0<epsilon<1`,

\[
\boxed{
R_\epsilon(f_n^k)=\max\{0,\ k-m_{n,\epsilon}\}.
}
\tag{5}
\]

**Upper bound.** If `m_{n,epsilon}≥k`, use zero queries on all `k` blocks and guess the output independently and uniformly; each block succeeds with probability `1-1/n`, so the whole batch succeeds with probability

\[
\left(1-\frac1n\right)^k
\ge
\left(1-\frac1n\right)^{m_{n,\epsilon}}
\ge 1-\epsilon.
\]

If `m<k`, perform one query on each of `k-m` blocks (always correct), and guess uniformly on the remaining `m` blocks; the total budget is `k-m`, and the success probability is at least `(1-1/n)^m≥1-epsilon`.

**Lower bound.** Let each block's input be drawn independently and uniformly from `[n]`. Consider any deterministic batch tree, with total query count `B`. At least `k-B` blocks are not queried at all. Conditioning on the remaining blocks and the random coins, the private input of every unqueried block is still uniform and its output is independent of it, so that block is guessed correctly with probability at most `1-1/n`. The block inputs are independent, so the whole batch succeeds with probability at most

\[
\left(1-\frac1n\right)^{k-B}.
\]

If `B<k-m`, then `k-B≥m+1`, and by the definition of `m=floor(c_epsilon/t_n)`,

\[
\left(1-\frac1n\right)^{m+1}=e^{-(m+1)t_n}<e^{-c_\epsilon}=1-\epsilon,
\]

contradicting the `epsilon`-error guarantee. Hence any public-randomness algorithm has hard budget at least `k-m`. Averaging (Yao) yields the lower bound. Combining the upper and lower bounds gives (5).

### 2.4 Direct corollaries

Take `0<epsilon<1`, `c_epsilon=-ln(1-epsilon)`; then `t_n ~ 1/n` and `m_{n,epsilon} ~ c_epsilon n`.

- If `k=o(n)`, then `m≥k`, so `R_epsilon(f_n^k)=0`, while `k a(f_n)=k`. Any bound uniformly of the form `R≥ka-O(D sqrt(k))` fails at `D=1,a=1`.
- Taking `k=n`,
  \[
  \frac{R_\epsilon(f_n^n)}n\longrightarrow
  \max\{0,1-c_\epsilon\}
  =\max\{0,1+\ln(1-\epsilon)\}<1=a(f_n).
  \tag{6}
  \]
  Therefore, for an arbitrary growing task family, `R_epsilon(f_n^k)/k -> a(f_n)` does not hold automatically.
- Taking `k=n²`, the relative error is `O(1/n)=O(1/sqrt(k))`. The error-convergence scale is determined by the location of the profile plateau.

This refutes the speculation in Section 5 of the previous paper `uniform-direct-sum.md` that "a constant `t_epsilon` weighted certificate" and `ka-O(D sqrt(k))` are equivalent for all tasks; both hold only for restricted task classes. Single-valued functions cannot avoid such counterexamples either; see Section 5.

## 3. The Generic Profile `V_f(t)`: An Exact Reduction for Arbitrary Tasks

Let `mathcal T` be the set of all deterministic decision trees of depth at most the input length (finite after removing duplicates). For `t>0`, tree `T`, input `x`, let

\[
w_T(x)=e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ valid}\}.
\]

Define

\[
V_f(t)=\max_{p\in\Delta(\mathcal T)}\min_{x\in\mathcal X}
\mathbb E_{T\sim p}[w_T(x)],
\qquad K_f(t)=-\ln V_f(t).
\tag{7}
\]

Finite zero-sum minimax gives

\[
V_f(t)
=\min_{\mu\in\Delta(\mathcal X)}
\max_{T\in\mathcal T}\mathbb E_{x\sim\mu}[w_T(x)]
=\min_\mu W_\mu(t).
\tag{8}
\]

That is, `V_f(t)` is precisely the infimum of the optimal weight value over all input distributions; all earlier work searching for `mu` was ultimately just approximating this number.

### 3.1 Generic lower-bound theorem

**Theorem 1.** For any finite query task `f`, any `k≥1`, and any `0<epsilon<1`, we have

\[
R_\epsilon(f^k)\ \ge\
\max\left\{0,\left\lceil
\max_{t>0}\frac{kK_f(t)-c_\epsilon}{t}
\right\rceil\right\},
\qquad c_\epsilon=-\ln(1-\epsilon).
\tag{9}
\]

**Proof.** For any `mu`, the weight product lemma and the batch algorithm give `e^{-tB}(1-epsilon)≤W_mu(t)^k`. Taking the infimum over all `mu` and using `min_mu W_mu(t)=V_f(t)` from (8), we get `e^{-tB}(1-epsilon)≤V_f(t)^k`, hence

\[
B\ge \frac{-k\ln V_f(t)-c_\epsilon}{t}
=\frac{kK_f(t)-c_\epsilon}{t}.
\]

Taking the maximum over `t>0` proves the claim. QED.

This lower bound needs neither full-support perturbation nor a choice of `mu`, and it also holds for multi-output relations; by minimax, it captures the ultimate power of every product-distribution weight proof whose only upper bound is `W_mu(t)^k`.

### 3.2 Generic upper bound
 B(f) is a uniform depth upper bound available after removing duplicate queries, which may be taken to be the number of input positions; it is distinct from the minimum deterministic worst-case depth D(f).
For an arbitrary task, take a zero-error strategy attaining `a(f)` and repeat it independently `k` times, then apply Chebyshev:

\[
R_\epsilon(f^k)\ \le\
\left\lceil k a(f)+\frac{B(f)}2\sqrt{\frac{k}{\epsilon}}\right\rceil.
\tag{10}
\]

Thus the batch complexity of an arbitrary task is sandwiched between (9) and (10):

\[
\max\left\{0,\left\lceil\max_{t>0}\frac{kK_f(t)-c_\epsilon}{t}\right\rceil\right\}
\ \le R_\epsilon(f^k)\le\
\left\lceil k a(f)+\frac{B(f)}2\sqrt{\frac{k}{\epsilon}}\right\rceil.
\tag{11}
\]

### 3.3 For a fixed task, the limit is given by the slope of the profile at 0

For fixed f, estimate by cases according to bad-tree mass, see positive-classes.md Lemma 1, and combine with the Jensen lower bound to obtain

\[
V_f(t)=1-a(f)t+O(t^2),
\qquad
K_f(t)=a(f)t+O(t^2).
\tag{12}
\]

Substituting into (9) and letting `t downarrow 0` recovers the fixed finite-task limit. At growing scale, one cannot take a uniform `O(t^2)` for an infinite family; the real difficulty is controlling the behavior of `K_f(t)` near `t∼1/sqrt(k)`.

## 4. Explaining Counterexamples and `Search_n` via the Profile

### 4.1 The profile of `Exclude_n` has a plateau

For any randomized algorithm on `Exclude_n`:

- A tree that does not query at the root must have failure mass at least `1/n` on some input, so its worst-input weighted value is at most `1-1/n`;
- A tree that queries at the root pays at least one query on every input, so its weighted value is at most `e^{-t}`.

Thus

\[
V_{f_n}(t)=\max\left\{e^{-t},\,1-\frac1n\right\},
\qquad
K_{f_n}(t)=\min\left\{t,\,t_n\right\},
\quad t_n=-\ln\left(1-\frac1n\right).
\tag{13}
\]

Substituting (13) into (9):

\[
R_\epsilon(f_n^k)\ge
\max\left\{0,
\max_{0<t\le t_n}\frac{kt-c_\epsilon}{t}\right\}
=\max\left\{0,k-\frac{c_\epsilon}{t_n}\right\}.
\]

Rounding exactly yields (5), showing that the generic profile bound is tight on this counterexample. The plateau location `t_n~1/n` means the lower bound is positive only when `k>c_epsilon/t_n~c_epsilon n`; when `k=o(n)`, it can only give a negative lower bound, while the true complexity is indeed 0.

### 4.2 `Search_n` has no small-`t` plateau

For `Search_n`, the optimal weight function `W_n(t)` of the uniform singleton distribution is the worst-case distribution for every `t`, so `V_n(t)=W_n(t)`. On the interval `t≤ln 2`, it is given by the full query tree and expands as

\[
K_n(t)=a_n t-\frac{\sigma_n^2}{2}t^2+O(n^3t^3),
\]

There is no early cap, which yields the uniform bound of the previous paper.

### 4.3 A unified template for general tasks

If for some task family one can find `t_0>0` and `gamma>0` such that

\[
K_f(t)\ge a(f)t-\gamma t^2,\qquad 0<t\le t_0,
\tag{14}
\]

then by (9), taking `t_k=min(t_0,sqrt(c_epsilon/(k gamma)))`:

\[
\frac{R_\epsilon(f^k)}k\ \ge\
\begin{cases}
a(f)-2\sqrt{c_\epsilon\gamma/k},&k\ge c_\epsilon/(\gamma t_0^2),\\[1mm]
a(f)-\gamma t_0^2-c_\epsilon/(k t_0),&k<c_\epsilon/(\gamma t_0^2).
\end{cases}
\tag{15}
\]

Therefore the procedure for any task has only two steps:

1. Estimate the single-block weighted minimax profile `K_f(t)` (or directly give its lower bound on the relevant `t` interval);
2. Compare with the generic upper bound (10).

The differences among tasks are fully reflected in the small-`t` plateau `t_0` and curvature `gamma` of `K_f(t)`.

If B(f_n)/√k_n→0, then from (9) and (10) we obtain the following sufficient condition
\[
\max_{t>0}\left\{\frac{K_{f_n}(t)}t-\frac{c_\epsilon}{k_n t}\right\}_+
-a(f_n)\longrightarrow0
\Longrightarrow
\frac{R_\epsilon(f_n^{k_n})}{k_n}-a(f_n)\longrightarrow0.
\tag{16}
\]
The positive-part notation means taking the maximum with zero. The converse for absolute error is not proved here. When k→∞ and a>0, the following four statements are equivalent: the actual relative direct sum, the single-copy worst-case expected-cost ratio b(1/k)/a→1, relative convergence of the profile lower bound, and kaτ(η)→∞ for every 0<η<1. The converse implication for fixed k does not hold. See [Growing-Batch Theorem](growing-batches.md).

## 5. Single-Valued Boolean Function Counterexamples: From Density Gap to Promise-Free Total Boolean

The `Exclude_n` of the previous section is multi-output. Even when restricted to single-valued Boolean functions with unique output, uniform strong direct sum remains false. Take even `n≥4`, `r=n/2`, and let

\[
\mathcal X_n=\{S\subseteq[n]: |S|=0\ \text{or}\ |S|\ge r\},
\qquad
g_n(S)=
\begin{cases}
0,&S=\varnothing,\\
1,&|S|\ge r.
\end{cases}
\]

Queries are membership queries, "is `j∈S`?". `g_n` is everywhere defined on the finite input set `X_n`, has a unique output, and is a single-valued Boolean function.

On the empty input, any zero-error tree that queries at most `r-1` bits leaves at least `r+1` bits unqueried; one can select `r` of them to form a nonempty valid set that produces the same all-zero transcript as the empty set. Hence every zero-error path queries at least `r+1` bits. Querying a fixed set of `r+1` bits is sufficient: no nonempty valid set can avoid these `r+1` bits. Therefore

\[
a(g_n)=D(g_n)=r+1=\frac n2+1.
\]

For a batch `k`, each block samples `q` bits uniformly with replacement: output `1` if a `1` is seen, otherwise `0`. A nonempty block satisfies `|S|≥r`, so its miss probability is at most `2^{-q}`. Taking `q=ceil(log_2(k/epsilon))` and applying a union bound gives

\[
R_\epsilon(g_n^k)\le
k\min\left\{r+1,\left\lceil\log_2\frac{k}{\epsilon}\right\rceil\right\}.
\]

Taking `k=n`:

\[
\frac{R_\epsilon(g_n^n)}{n\,a(g_n)}
\le
\frac{\lceil\log_2(n/\epsilon)\rceil}{n/2+1}
\longrightarrow0.
\]

Therefore, the uniform limit `R/k -> a` on single-valued Boolean functions and `R≥ka-O(D sqrt(k))`-type bounds are likewise false. Its profile follows from `q` samples:

\[
K_{g_n}(t)\le qt-\ln(1-2^{-q}),
\qquad
\frac{K_{g_n}(1/n)}{1/n}=O_\epsilon(\log n)\ll a(g_n).
\]

After fixing `n`, `q=O(log k)` eventually exceeds `r+1`, and the upper bound returns to `R/k≤r+1`, so this does not violate the fixed finite-task limit; the transition batch size is about `2^{r+1}`, whereas the counterexample takes `k=n`.

Here `X_n` is an arbitrary finite input set, matching the model of `report.md`; `Gap_n` itself does not yet cover the entire cube. This strengthening requirement can be met by the balanced pointer function below.

### 5.1 Promise-free total Boolean version

Take the GPW-type balanced pointer function `G_{n,n}`: the input is a pointer-aligned cell encoding on the entire cube, requiring no promise. The single-block quantities satisfy

\[
a(G_{n,n})=\Omega(n^2),\qquad
R_{1/4}(G_{n,n})=\widetilde O(n),\qquad
D(G_{n,n})=O(n^2\log n).
\]

Repeat the one-sided-error algorithm using `\widetilde O(n)` queries per block independently `O(\log(k/\epsilon))` times, and apply a union bound over the `k` blocks, obtaining

\[
R_\epsilon(G_{n,n}^k)=
\widetilde O_\epsilon\!\left(kn\log\frac{k}{\epsilon}\right).
\]

Taking `k=n`,

\[
R_\epsilon(G_{n,n}^n)=\widetilde O_\epsilon(n^2),
\qquad
n\,a(G_{n,n})=\Omega(n^3),
\]

Hence `R_\epsilon(G_{n,n}^n)/(n\,a(G_{n,n}))->0`, and `D(G_{n,n})\sqrt n=O(n^{2.5}\log n)` is far smaller than `n a`, so the additive `O(D\sqrt k)` bound also fails. See `total-boolean-counterexample.md` for the complete definition and proof.

## 6. Final Status Table

| Object | Conclusion |
|---|---|
| Fixed finite task (function or relation) | Solved: `lim_{k→∞}R_epsilon(f^k)/k=a(f)` |
| Multi-output task family | Uniform strong limit/additive bounds based only on `a,D` are false; (5) gives a counterexample with `a=D=1` |
| Arbitrary finite task | Exact generic reduction (11) is available; `K_{f^k}=kK_f`, and a lower bound for relative convergence exists iff the linearization radius satisfies `k a tau_f(eta)->infinity` (see `general-case.md`) |
| Entire `Search_n` family | Uniform `a_n(1±O_epsilon(k^{-1/2}))` proved, with no `n,k` coupling threshold |
| Single-valued Boolean function family | Uniform strong form is false; the promise version `Gap_n` has `a=D=n/2+1`, `R=O(n log n)` |
| Promise-free total Boolean family | Uniform strong form is also false; the pointer function `G_{n,n}` has `a=Ω(n²)`, `R_{1/4}=Õ(n)`, and after amplification `R_ε(G^n)=Õ(n²)=o(n a)` |

## 7. Reproduction

- `research/amortized-query/amortized_query.mjs`: weight functions for fixed tasks and numerical values for finite `k`;
- `research/amortized-query/uniform_scaling.mjs`: verification of the uniform bound for `Search_n` over all `n`;
- `research/amortized-query/exclude_counterexample.mjs`: verification of the exact counting formula for the multi-output counterexample, writing `exclude_results.json`;
- `research/amortized-query/single_valued_counterexample.mjs`: enumeration-based verification of the deterministic certificate and sampling bound for the single-valued counterexample, writing `single_valued_results.json`;
- `research/amortized-query/total_boolean_counterexample.mjs`: decision of positive and hard negative instances, and verification of `Good(j)` candidate elimination, random perturbation, potential-function constants, and the batch union bound, writing `total_boolean_results.json`;
- `research/amortized-query/general-case.md`: profile multiplication, inversion upper bound, linearization radius, and threshold criterion;
- `research/amortized-query/general_profile_checks.mjs`: numerical verification of the generic profile sandwich and `tau(eta)`, writing `general_profile_results.json`;
- `research/amortized-query/verify-all.mjs`: running all the above recomputations uniformly, writing `verification-summary.json`; the final summary report is in `reports/direct-sum-conjecture.md`.
