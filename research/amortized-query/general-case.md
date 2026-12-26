# General Direct Sum for Arbitrary Query Tasks: Profile Multiplication, Linearization Radius, and Threshold Criterion

Date: 2026-12-23. Building on `general-profile.md`, `uniform-direct-sum.md`, and `total-boolean-counterexample.md`. This paper further compresses the question of when an arbitrary task family satisfies strong direct sum into a single geometric quantity of the generic profile, and fills in the previously missing profile-inversion upper bound on the upper-bound side.

## 0. Results of This Round

Let `f` be an arbitrary finite query task, `a(f)` the zero-error worst-case expected query count, `D(f)` the deterministic worst-case query count, and `R_epsilon(f^k)` the error-`epsilon` hard-budget complexity of `k` independent instances. Here B(f) is a uniform depth upper bound available after removing duplicate queries, which may be taken to be the number of input positions; it is distinct from the minimum deterministic worst-case depth D(f).

\[
V_f(t)=\max_{p\in\Delta(\mathcal T)}\min_x
\mathbb E_{T\sim p}\!\left[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ valid}\}\right],
\qquad K_f(t)=-\ln V_f(t).
\tag{0.1}
\]

Then we have the following five items.

1. **Exact multiplication of profiles.** For any `f`, `k≥1`, `t>0`,
   \[
   V_{f^k}(t)=V_f(t)^k,\qquad K_{f^k}(t)=kK_f(t).
   \tag{0.2}
   \]
2. **Profile-inversion upper bound.** Let
   \[
   t_{\varepsilon,k}:=\sup\{t>0:\ kK_f(t)\le -\ln(1-\varepsilon/2)\},
   \tag{0.3}
   \]
   then
   \[
   R_\varepsilon(f^k)\le
   \left\lceil\frac{\ln(2/\varepsilon)}{t_{\varepsilon,k}}\right\rceil.
   \tag{0.4}
   \]
   This gives an upper bound depending only on `K_f`; combined with the earlier lower bound it yields a pure-profile sandwich. It typically captures "erroneous but cheaper" single-block strategies better than the Markov bound `ka/epsilon` and the Chebyshev bound `ka+B sqrt(k/epsilon)/2`.
3. **Linearization radius.** For `0<eta<1` define
   \[
   \tau_f(\eta):=\sup\{t>0:\ K_f(t)\ge (1-\eta)a(f)t\}.
   \tag{0.5}
   \]
   It measures how far in `t` the profile retains the zero-error slope `a(f)`. Let `L_epsilon(f,k):=max_{t>0}[K_f(t)/t-c_epsilon/(k t)]` be the generic profile lower bound divided by `k`; then along any `(f_n,k_n)`:
   \[
   \frac{L_\epsilon(f_n,k_n)}{a(f_n)}\to1
   \iff
   \forall\eta>0,\quad
   k_n\,a(f_n)\,\tau_{f_n}(\eta)\to\infty.
   \tag{0.6}
   \]
4. When k→∞ and a>0, the following four statements are equivalent: the actual relative direct-sum ratio, the single-copy worst-case expected-cost ratio b(1/k)/a→1, relative convergence of the profile lower bound, and kaτ(η)→∞ for every 0<η<1. The converse implication for fixed k does not hold. See [Growing-Batch Theorem](growing-batches.md).
5. **Failure occurs even at fixed `k=2`.** For any task and `k≥2`,
   \[
   R_\varepsilon(f^k)\le k\,R_{\delta_k}(f),
   \qquad
   \delta_k=1-(1-\varepsilon)^{1/k}.
   \tag{0.7}
   \]
   For the promise-free total Boolean function `G_{n,n}`, taking `k=2` and any fixed `varepsilon<1/2`, we have `R_epsilon(G_{n,n}^2)=O(polylog n)R_epsilon(G_{n,n})` while `2a(G_{n,n})=Ω(n^2)`, so the ratio still tends to 0. Thus the failure is not caused by `k` growing with `n`, but by the separation between `a` and single-block algorithms with error.

## 1. Why `K` Multiplies under Direct Sum

**Proposition 1 (Profile multiplication).** For any finite task `f` and any `k≥1`, `t>0`,
\[
V_{f^k}(t)=V_f(t)^k,\qquad K_{f^k}(t)=kK_f(t).
\tag{1.1}
\]

**Proof.** First consider the lower-bound direction. Take a single-block distribution `p` attaining `V_f(t)` (a finite decision-tree game, so the maximum is attained). Use `k` independent copies of `p` across the `k` blocks. For any `(x_1,...,x_k)`, the weights of all blocks are nonnegative random variables, and the query counts of the blocks add, hence
\[
\mathbb E\!\left[e^{-t\sum_i Q_i}\prod_i \mathbf 1\{T_i(x_i)\text{ valid}\}\right]
=\prod_{i=1}^k\mathbb E\!\left[e^{-tQ_{T_i}(x_i)}\mathbf 1\{T_i(x_i)\text{ valid}\}\right]
\ge V_f(t)^k.
\]
Taking `max_p min_x` yields `V_{f^k}(t)≥V_f(t)^k`.

The reverse direction uses the product-weight lemma. For any single-block distribution `mu` and any batch deterministic tree `T` allowing interleaved queries across blocks, the weight product bound in `general-profile.md` gives
\[
\mathbb E_{\mu^k}\!\left[e^{-tQ_T(x^k)}\mathbf 1\{T(x^k)\text{ all correct}\}\right]\le W_\mu(t)^k,
\qquad
W_\mu(t)=\max_{T_0}\mathbb E_{x\sim\mu}[e^{-tQ_{T_0}(x)}\mathbf 1\{T_0(x)\text{ valid}\}].
\]
Taking the infimum over `mu` and using finite minimax yields
\[
V_{f^k}(t)\le \min_\mu W_\mu(t)^k=V_f(t)^k.
\]
Combining the two sides gives (1.1). Taking negative logarithms gives the multiplicativity of `K`. QED.

This shows that regardless of input size and allowed query interleaving, the weighted minimax profile of the product task is exactly the `k`-th power of the single-block profile. All nontrivial phenomena in general direct sum can only come from information loss when recovering "hard budget plus allowed error" from `K_f(t)`, not from the profile itself failing to multiply.
## 2. Profile-Inversion Upper Bound

### 2.1 General form

Take `0<alpha<1`. Write
\[
c_\alpha:=-\ln\bigl(1-(1-\alpha)\varepsilon\bigr),\qquad
\ell_\alpha:=\ln\frac1{\alpha\varepsilon},
\qquad
t_{\alpha,k}:=\sup\{t>0:\ kK_f(t)\le c_\alpha\}.
\tag{2.1}
\]

**Theorem 2.** For any finite task `f`, `k≥1`, `0<varepsilon<1`, and `0<alpha<1`,
\[
R_\varepsilon(f^k)\le
\left\lceil\frac{\ell_\alpha}{t_{\alpha,k}}\right\rceil.
\tag{2.2}
\]

**Proof.** If `t_{\alpha,k}=\infty`, there is a zero-query mixed guess making every block valid with probability at least `e^{-c_\alpha/k}`, and running the `k` blocks independently gives success probability at least `e^{-c_\alpha}=1-(1-\alpha)\varepsilon>1-\varepsilon`, hence `R_\varepsilon(f^k)=0`, and the claim holds. Assume below that `t_{\alpha,k}<\infty`. By continuity and monotonicity of `K_f`, `K_f(t_{\alpha,k})=c_\alpha/k`, hence `V_f(t_{\alpha,k})=e^{-c_\alpha/k}`. Take a single-block randomized distribution `p` attaining this value, i.e., for all `x`,
\[
\mathbb E_{T\sim p}\!\left[e^{-t_{\alpha,k}Q_T(x)}\mathbf 1\{T(x)\text{ valid}\}\right]\ge e^{-c_\alpha/k}.
\]
Run `p` independently on the `k` blocks. For any `x^k`, the expectation of the total weight `W=e^{-t_{\alpha,k}Q}I{all correct}` is at least
`(e^{-c_\alpha/k})^k=e^{-c_\alpha}=1-(1-\alpha)\varepsilon`.

Let `B=ell_alpha/t_{alpha,k}`. Define the event `E={all correct and total query count Q≤B}`. If `E` occurs, then `W≤1`; if `E` does not occur, then either there is an error (`W=0`) or all answers are correct but `Q>B`, so `W<e^{-t_{\alpha,k}B}=e^{-ell_alpha}=alpha epsilon`. Therefore pointwise
\[
W\le \mathbf 1_E+\alpha\varepsilon,
\]
taking expectation gives
\[
1-(1-\alpha)\varepsilon\le \mathbb E W\le \Pr(E)+\alpha\varepsilon.
\]
Hence `Pr(E)≥1-epsilon`. Abort and output arbitrarily whenever the total query count exceeds `B`; this yields a batch algorithm with hard budget `ceil(B)` and error at most `epsilon`. QED.

Setting `alpha=1/2` gives (0.4):
\[
\boxed{
R_\varepsilon(f^k)\le
\left\lceil\frac{\ln(2/\varepsilon)}{t_{\varepsilon,k}}\right\rceil,
\quad
t_{\varepsilon,k}=\sup\{t:\ kK_f(t)\le -\ln(1-\varepsilon/2)\}.
}
\tag{2.3}
\]

### 2.2 Combining with existing upper and lower bounds

Putting together the generic lower bound, the profile-inversion upper bound, and the two other constructive upper bounds:
\[
\boxed{
\begin{aligned}
\max\left\{0,\max_{t>0}\frac{kK_f(t)-c_\varepsilon}{t}\right\}
\ \le\ R_\varepsilon(f^k)
\le\ \min\Bigg\{
&\left\lceil\frac{\ln(2/\varepsilon)}{t_{\varepsilon,k}}\right\rceil,\\
&\left\lceil\frac{k a(f)}{\varepsilon}\right\rceil,\\
&\left\lceil k a(f)+\frac{B(f)}2\sqrt{\frac{k}{\varepsilon}}\right\rceil
\Bigg\}.
\end{aligned}
}
\tag{2.4}
\]

The three upper bounds come from different sources:

- The first depends only on `K_f` and exploits single-block strategies that trade error for fewer queries; it is suitable for families such as `Gap_n` and `G_{n,n}` whose bounded-error complexity is far below their zero-error complexity;
- The second is the optimal zero-error strategy plus a Markov constant-factor bound, independent of `D`;
- The third is `k` independent repetitions of the zero-error strategy plus Chebyshev, giving the sharp amortized scale `ka+O(B sqrt(k))` and being the upper bound used in the fixed-task limit theorem.
## 3. Linearization Radius and Threshold Theorem

Define the profile loss
\[
\Delta_f(t):=a(f)t-K_f(t)\ge0.
\tag{3.1}
\]
`Δ>=0` follows from the optimal zero-error strategy and Jensen: `V_f(t)≥e^{-a(f)t}`. Dividing the lower bound (2.4) by `k` can be rewritten as
\[
\ell_\varepsilon(f,k)
:=a(f)-\inf_{t>0}\left(\frac{\Delta_f(t)}t+\frac{c_\varepsilon}{kt}\right)
\le \frac{R_\varepsilon(f^k)}k.
\tag{3.2}
\]
That is, the amortized loss is controlled by the minimum of the sum of two terms: the profile loss rate `Δ/t`, and the scale cost `c/(kt)` chosen to suppress the error.

Define the linearization radius
\[
\tau_f(\eta):=\sup\{t>0:\ K_f(t)\ge(1-\eta)a(f)t\}
=\sup\left\{t>0:\frac{\Delta_f(t)}t\le\eta a(f)\right\}.
\tag{3.3}
\]
For a nonconstant task, `a(f)>0` and `K_f(t)/t→a(f)` (`t→0`), so `tau_f(eta)>0` by continuity; moreover, since `K_f(t)` is bounded while `K_f(t)/t→0` (`t→∞`), we have `tau_f(eta)<∞`.

**Theorem 3 (Threshold criterion).** For any sequence `(f_n,k_n)`, fix `0<varepsilon<1`, and write `ell_n=ell_epsilon(f_n,k_n)`. Then
\[
\frac{\ell_n}{a(f_n)}\to1
\iff
\forall\eta>0,\quad k_n\,a(f_n)\,\tau_{f_n}(\eta)\to\infty.
\tag{3.4}
\]

**Proof.**

(Sufficiency) Fix `eta>0`. By the definition and continuity of `tau`, taking `t=tau_{f_n}(eta)` gives `K/t≥(1-eta)a`. Hence from (3.2)
\[
\frac{\ell_n}{a}\ge 1-\eta-\frac{c_\varepsilon}{k_n a_n \tau_n(\eta)}\to1-\eta
\]
(the last step uses `k a tau→∞`). Letting `eta→0` gives lower limit 1; on the other hand `ell_n≤a`, so the limit is 1.

(Necessity) Suppose for contradiction that there exist `eta>0`, a subsequence, and a constant `M<∞` such that `k a tau(eta)≤M`. For any `t>0`:

- If `t≤tau`, then `K/t≤a`, hence
  \[
  \frac{K(t)}t-\frac{c_\varepsilon}{kt}
  \le a-\frac{c_\varepsilon}{k\tau}
  =a\left(1-\frac{c_\varepsilon}{k a\tau}\right)
  \le a\left(1-\frac{c_\varepsilon}{M}\right).
  \]
- If `t>tau`, then by the `sup` definition of `tau`, `K(t)/t<(1-eta)a`, and subtracting a positive term makes it even smaller.

Therefore along this subsequence
\[
\frac{\ell_n}{a}\le\max\left\{1-\frac{c_\varepsilon}{M},\ 1-\eta\right\}<1,
\]
a contradiction with `ell_n/a→1`. QED.

Combining (3.4) with the Chebyshev upper bound gives a direct criterion for relative convergence in the general case.

**Corollary 4.** If for some sequence `(f_n,k_n)`:

1. for every `eta>0`, `k_n a(f_n) tau_{f_n}(eta)→∞`;
2. B(f_n)/(a(f_n)√k_n)→0.

then
\[
\frac{R_\varepsilon(f_n^{k_n})}{k_n a(f_n)}\longrightarrow1.
\tag{3.5}
\]

The above are sufficient conditions. When k→∞ and a>0, the following four statements are equivalent: the actual relative direct sum, the single-copy worst-case expected-cost ratio b(1/k)/a→1, relative convergence of the profile lower bound, and kaτ(η)→∞ for every 0<η<1. The converse implication for fixed k does not hold. See [Growing-Batch Theorem](growing-batches.md). If the variance of an optimal strategy is used instead, let
\[
v(f):=\inf_{\substack{\mathcal A_0\text{ zero-error}\\ \max_x\mathbb E Q\le a(f)}}
\max_x\operatorname{Var}_{\mathcal A_0}(Q(x)),
\]
then `R_epsilon(f^k)/k ≤ a(f)+sqrt(v(f)/(k epsilon))`, so condition 2 can be weakened to `v(f_n)/(a(f_n)^2 k_n)→0`.

Directly aborting paths whose total query count exceeds a real threshold and taking the floor yields a hard budget.

## 4. Fixed `k=2` Already Fails

First prove an amplification upper bound valid for all tasks.

**Proposition 5.** For any finite task `f`, `k≥1`, and `0<epsilon<1`,
\[
R_\varepsilon(f^k)\le k\,R_{\delta_k}(f),
\qquad
\delta_k:=1-(1-\varepsilon)^{1/k}.
\tag{4.1}
\]

**Proof.** Take a single-block `delta_k`-error algorithm with hard budget `R_{\delta_k}(f)` and run it independently on the `k` blocks. For every `x^k`, each block succeeds with probability at least `1-delta_k`, and the random coins of the blocks are independent, so the whole batch succeeds with probability at least
`(1-delta_k)^k=1-epsilon`, with total query budget `k R_{delta_k}(f)`. QED.

For the promise-free total Boolean balanced pointer function `G_{n,n}`, take `k=2` and any fixed `0<varepsilon<1/2`. Let `r=max{1,ceil(log_4(1/delta_2))}`, which is constant for fixed `varepsilon` (take `r=1` when `delta_2≥1/4`). Repeating the one-sided error `1/4` algorithm for `G_{n,n}` independently `r` times (taking OR) suppresses the error to `4^{-r}≤delta_2`, so
\[
R_{1/4}(G_{n,n}^2)
\le 2 R_{\delta_2}(G_{n,n})
\le 2r R_{1/4}(G_{n,n})
=\widetilde O(n),\qquad r=O_\varepsilon(1),
\]
while `2a(G_{n,n})=Omega(n^2)` (see the zero-error potential-function lower bound in `total-boolean-counterexample.md`). Hence
\[
\frac{R_{1/4}(G_{n,n}^2)}{2a(G_{n,n})}
\le O\!\left(\frac{\operatorname{polylog}n}{n}\right)\longrightarrow0.
\tag{4.2}
\]

For example, when `varepsilon=1/4`, `delta_2=1-sqrt(3/4)>1/16`, so two repetitions suffice. Thus taking the batch size `k` to be a growing parameter is not necessary for failure; on growing total Boolean function families, strong amortized direct sum already fails at fixed `k=2`. The purpose of taking `k=n` in `total-boolean-counterexample.md` is to make the additive `O(D sqrt(k))`-type bound fail as well, not to create amortized failure itself.
## 5. Unified Picture of Known Task Families in Terms of Linearization Radius

Applying `(3.4)` to the existing examples lets us write all results as a single threshold table. Here we use the cell-probe model of `general-profile.md`; the bit model differs only by polylogarithmic factors and does not change the exponential scale.

| Task family | `a(f_n)` | Linearization radius `tau_{f_n}(eta)` | `k a tau` condition | At `k=n` |
|---|---|---|---|---|
| `Search_n` | `~n/2` | from the uniform moment proof one obtains `tau(eta)≥c_eta/n` | `k_n→∞` suffices | relative error `O_epsilon(k^{-1/2})` |
| `Exclude_n` | `1` | exactly `tau(eta)=t_n/(1-eta)`, `t_n~1/n` | `k_n/n→∞` | ratio tends to `max{0,1+ln(1-epsilon)}<1` |
| `Gap_n` | `~n/2` | from the `q`-bit sampling bound one obtains `tau(eta)≤2^{-c_eta n}` | requires `k_n≳2^{c_eta n}/n` | ratio `O(log n/n)→0` |
| `G_{n,n}` | `Ω(n^2)` | from the one-sided error bound one obtains `tau(eta)≤exp(-Theta(n/log n))` | requires `k_n≳exp(Theta(n/log n))/n^2` | ratio `O(polylog n/n)→0`; `k=2` also fails |

The radius of `Exclude_n` in the table is computed directly as follows. `K(t)=min(t,t_n)`, so `K(t)/t=1` (`t≤t_n`), and `=t_n/t` (`t>t_n`). Hence `K(t)/t≥1-eta` if and only if `t≤t_n/(1-eta)`, i.e., `tau=t_n/(1-eta)`. This explains why its critical batch size is exactly `k≍n`.

The radius upper bounds for `Gap_n` and `G_{n,n}` come from the same template: if there exists a single-block algorithm with error `delta` and cost `q(delta)`, then
\[
V_f(t)\ge (1-\delta)e^{-tq(\delta)}
\quad\Longrightarrow\quad
\frac{K_f(t)}t\le\frac{-\ln(1-\delta)}t+q(\delta).
\tag{5.1}
\]
Choosing `delta` of the same order as `t`, or according to the number of repetitions, pushes `K(t)/t` below `(1-eta)a`, thereby giving an exponential upper bound on `tau(eta)`. Its meaning is: the cheaper the erroneous single-block algorithm, the smaller the `t` at which the profile "forgets" the zero-error slope, and the larger the batch `k` needed to recover `a(f)` again.

## 6. Parts Still Unresolved

This round does not prove general direct sum true; it reformulates it as a more precise open problem:

1. **A complexity invariant for computing `tau_f(eta)`.** For which natural total Boolean function families can `tau_f(eta)` be bounded above and below using certificate complexity, block sensitivity, polynomial degree, Fourier spectrum, or deterministic complexity? The current `G_{n,n}` supplies only one sharp example.
2. Relative convergence for growing batches no longer needs an extra concentration condition; see growing-batches.md. The remainder terms in finite-batch upper bounds can still be improved.
3. **Extra amplification loss at fixed `k`.** (4.1) uses a single-block `delta_k`-error algorithm; whether diagonalized or adaptive batch strategies can significantly beat this "independent repetition of a single-block algorithm" upper bound, beyond pre-mixable cases such as `Exclude_n`, has not yet been classified.
4. **Communication complexity and tensor rank.** Cross-block messages and tensor decompositions in those models lie outside the scope of this query proof; the literature status and open problems in Sections 3 and 4 of `reports/direct-sum-conjecture.md` remain.

## 7. Recomputation

Add `research/amortized-query/general_profile_checks.mjs`, performing deterministic numerical checks on the following:

- the profile lower bound, exact batch values, profile-inversion upper bound, and `tau(eta)` formula for `Exclude_n`;
- the compatibility of the exact `K_n(t)`, profile lower bound, profile-inversion upper bound, and Chebyshev upper bound for `Search_n`;
- that the error-amplification parameter in `(4.1)` satisfies `delta_k<epsilon` at fixed `k`, and verify the constant `R_{delta_2}≤2R_{1/4}` needed for the ratio of `G_{n,n}` at `k=2` to tend to zero.

The unified entry point remains:

```powershell
node research\amortized-query\verify-all.mjs
```
