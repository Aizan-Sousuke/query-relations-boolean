# Provable Positive Classes of Growing Task Families: Fixed-Block Direct Products and Promise Search `S_{n,m}`

Date: 2026-12-23. Building on `general-case.md`, `general-family.md`, and `uniform-direct-sum.md`, earlier work has given the exact amortized limit for fixed finite tasks, the profile criterion for general growing families, and three classes of counterexamples; this paper adds whole-class results answering “besides criteria and counterexamples, which growing families admit a positive proof of strong direct sum”.

All proofs in this paper concern the hard-budget randomized query complexity `R_ε`; they do not invoke the expected-cost theorems of Blais–Brody or Suruga, nor do they transfer communication-complexity conclusions into the query model.

## 0. Two Classes of Positive Results

Write `f_m = ∏_{i=1}^s g_i^{m_i}` for the direct product of fixed finite query tasks `g_1,...,g_s`, with `N=∑m_i` and batch size `k`.

1. **The fixed-block direct-product class (Theorem 1).** For any fixed finite library of tasks `{g_1,...,g_s}` (relations, promises, and multiple outputs allowed), as long as `a(g_i)>0`, there is a constant `C_ε` depending only on the task library and `ε` such that every nonzero multiplicity vector `(m_1,...,m_s)` and every `k≥1` satisfy
   \[
   \left|\frac{R_\varepsilon(f_m^k)}{k\,a(f_m)}-1\right|
   \le \frac{C_\varepsilon}{\sqrt{kN}}.
   \tag{0.1}
   \]
   In particular, for `k=1` one also has
   \[
   R_\varepsilon(g^N)=N\,a(g)\pm O_{\varepsilon,g}(\sqrt N).
   \tag{0.2}
   \]
   Thus “scale growth” by itself does not destroy the hard-budget strong direct sum; as long as the growth comes from repetitions of a fixed finite set of building blocks, the error is the `-1/2` power of the total number of blocks rather than a criterion.

2. **The promise search family `S_{n,m}` (Theorem 2).** The input is a set `S⊆[n]` with `|S|≥m` (`1≤m<n`); after membership queries, the algorithm outputs any `i∈S`. Its exact single-block zero-error worst-case expected complexity is
   \[
   a_{n,m}=\frac{n+1}{m+1}-\frac{1}{\binom{n}{m}}.
   \tag{0.3}
   \]
   For all `n,m,k,ε`, whenever
   \[
   k\ge \frac{c_\varepsilon}{C_0}
   \max\left\{1,\frac{(m+1)^4}{n^2}\right\},
   \qquad
   c_\varepsilon=-\ln(1-\varepsilon),\quad
   C_0=\frac{7e}{2},
   \tag{0.4}
   \]
   we have
   \[
   \left|\frac{R_\varepsilon(S_{n,m}^k)}{k\,a_{n,m}}-1\right|
   \le \frac{C_\varepsilon}{\sqrt k},
   \qquad
   C_\varepsilon=\max\left\{\sqrt{14e\,c_\varepsilon},\ \sqrt{\frac8\varepsilon}+1\right\}.
   \tag{0.5}
   \]
   The right-hand side does not depend on `n` or `m`. For fixed `m`, for `m≤c√n`, and in similar cases, (0.4) is automatically satisfied or requires only constant-order `k`; even when `m=Θ(n)`, the condition requires only `k≳_ε n²`, which is still an entire positive region capable of unbounded growth.

The two classes cover different directions: Theorem 1 allows arbitrary finite tasks (including multiple outputs and promises) as building blocks, with the restriction that the building blocks themselves do not vary with `n`; Theorem 2 allows the block size `n` and threshold `m` to grow together, with the restriction that the task belongs to the promise search family and satisfies an explicit batch threshold.

## 1. The Fixed-Block Direct-Product Class

### 1.1 Local Quadratic Linearization of Finite Tasks

For any finite query task `g`, define

\[
V_g(t)=\max_{p\in\Delta(\mathcal T)}\min_x
\mathbb E_{T\sim p}\!\left[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ legal}\}\right],
\qquad K_g(t)=-\ln V_g(t).
\tag{1.1}
\]

**Lemma 1.** If `a(g)>0`, then there exist `t_g>0` and `C_g>0` such that
\[
K_g(t)\ge a(g)\,t-C_g t^2,
\qquad 0<t\le t_g.
\tag{1.2}
\]

**Proof.** After removing repeated queries, deterministic trees can always be restricted to a finite set `\mathcal T`, and there is a uniform depth bound `B<∞`. Write `\mathcal T_{\rm bad}=\mathcal T\setminus\mathcal T_0`, where `\mathcal T_0` is the set of globally zero-error trees; let `M_{\rm bad}=|\mathcal T_{\rm bad}|` (take `1` if the set is empty).

For a distribution `p`, let its total mass on bad trees be `α`, and write
\[
v(p,t)=\min_x\mathbb E_{T\sim p}[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ legal}\}].
\]
If `α>0`, choose a bad tree of `p`-mass at least `α/M_{\rm bad}`; it produces an illegal output on some input `x_0`, so
\[
v(p,t)\le 1-\frac{\alpha}{M_{\rm bad}}.
\tag{1.3}
\]
If `α=0`, that is, `p` is supported on zero-error trees, choose an input x_0 with `\mathbb E_pQ(x_0)\ge a(g)` (by the definition of `a(g)`). Since `0≤Q≤B`, convexity of `e^{-tq}` gives the chord upper bound
\[
\mathbb E_{p}e^{-tQ(x_0)}
\le 1-\frac{\mathbb E_pQ(x_0)}B(1-e^{-tB})
\le 1-a(g)t+\frac{a(g)B}{2}t^2,
\tag{1.4}
\]
where we used `1-e^{-u}≥u-u^2/2`.

For general `α`, consider two cases:

- If `α≥M_{\rm bad}a(g)t`, then (1.3) directly gives `v(p,t)≤1-a(g)t`;
- If `0<α<M_{\rm bad}a(g)t`, write `p=(1-α)p_0+α p_1`, where `p_0` is zero-error. First take the corresponding `x_0` in (1.4); then
  \[
  v(p,t)\le (1-\alpha)\mathbb E_{p_0}e^{-tQ(x_0)}+\alpha
  \le 1-a(g)t+M_{\rm bad}a(g)^2t^2+\frac{a(g)B}{2}t^2.
  \]

Thus for all `p`,
\[
V_g(t)\le 1-a(g)t+C_1t^2,
\qquad
C_1=M_{\rm bad}a(g)^2+\frac{a(g)B}{2}.
\tag{1.5}
\]
Take `t_g>0` sufficiently small that `a(g)t_g+C_1t_g^2≤1/2` and `a(g)t-C_1t²≥0`. Using `-\ln(1-u)≥u`, we obtain
\[
K_g(t)=-\ln V_g(t)\ge a(g)t-C_1t^2.
\]
Setting `C_g=C_1` yields (1.2). ∎

**Lemma 1′ (Profile Additivity for Mixed Direct Products).** For any two finite tasks `h_1,h_2` and any `t>0`, if the product task queries variables from only one component at a time, then
\[
V_{h_1\times h_2}(t)=V_{h_1}(t)V_{h_2}(t),
\qquad
K_{h_1\times h_2}(t)=K_{h_1}(t)+K_{h_2}(t).
\]

**Proof.** Lower-bound direction: take single-block randomized-strategy distributions attaining `V_{h_1}(t)` and `V_{h_2}(t)` respectively, and run them independently on the two components. Both the weight and the query count multiply and add across components, so for every product input the expected weighted success probability factors as the product of the two single-block factors, which is at least `V_{h_1}(t)V_{h_2}(t)`.

Upper-bound direction: for any single-block input distributions `\mu_1,\mu_2` and any deterministic product tree `T` allowing interleaved queries across components, applying the weight-product lemma by induction on the height of `T` gives
\[
\mathbb E_{\mu_1\times\mu_2}\!\left[
e^{-tQ_T}\mathbf 1\{T\text{ is legal on both components}\}
\right]\le W_{\mu_1}(t)W_{\mu_2}(t).
\]
Taking the infimum over `\mu_1,\mu_2`, and then using finite minimax, yields
\[
V_{h_1\times h_2}(t)
\le \min_{\mu_1,\mu_2}W_{\mu_1}(t)W_{\mu_2}(t)
=V_{h_1}(t)V_{h_2}(t).
\]
Combining with the lower bound gives the product formula for `V`, and taking negative logarithms gives additivity of `K`. ∎

Applying Lemma 1′ repeatedly, together with the exact multiplicativity property `K_{f^k}(t)=kK_f(t)` for powers of the same task (see `general-case.md`), yields
\[
K_{F_m^k}(t)
=\sum_{i=1}^s k\,m_i K_{g_i}(t).
\]

### 1.2 Theorem 1

Let `g_1,...,g_s` be finitely many fixed finite query tasks, and let B(g_i) be an upper bound on the path depth of the optimal strategy used, which may be taken as the number of input positions.
\[
a_i=a(g_i)>0,\qquad B_i=B(g_i).
\]
By Lemma 1, choose `t_i,C_i`, and set
\[
t_*=\min_i t_i,\quad
C_*=\max_i C_i,\quad
a_{\min}=\min_i a_i,\quad
B_{\max}=\max_i B_i.
\]
For the nonnegative integer vector `m=(m_1,...,m_s)`, with `N=∑_i m_i≥1`, write
\[
F_m=\prod_{i=1}^s g_i^{m_i},\qquad
a(F_m)=\sum_i m_i a_i.
\]

**Theorem 1.** For any `0<ε<1`, any `m`, and any `k≥1`, let
\[
c_\varepsilon=-\ln(1-\varepsilon),\qquad
C_{\rm low}=\max\left\{2\sqrt{C_*c_\varepsilon},\ \frac{2c_\varepsilon}{t_*}\right\},
\]
\[
C_\varepsilon=\max\left\{
\frac{C_{\rm low}}{a_{\min}},\
\frac{B_{\max}}{2a_{\min}\sqrt{\varepsilon}}+\frac1{a_{\min}}
\right\}.
\tag{1.6}
\]
then
\[
\boxed{
\left|\frac{R_\varepsilon(F_m^k)}{k\,a(F_m)}-1\right|
\le \frac{C_\varepsilon}{\sqrt{kN}}.
}
\tag{1.7}
\]

**Proof.**

**Upper bound.** On each copy of `g_i` in `F_m`, run independently an optimal zero-error randomized strategy attaining `a_i`. The total query count `Q` has mean at most `k a(F_m)`; on each copy of `g_i`, the query count lies in `[0,B_i]`, so its variance is at most `B_i²/4`. Independence gives
\[
\operatorname{Var}(Q)\le \frac{k}{4}\sum_i m_iB_i^2\le \frac{kN}{4}B_{\max}^2.
\]
Chebyshev's inequality gives
\[
R_\varepsilon(F_m^k)
\le k a(F_m)+\frac{B_{\max}}2\sqrt{\frac{kN}{\varepsilon}}+1.
\tag{1.8}
\]
Dividing by `A=k a(F_m)≥a_{\min}kN` and using `kN≥√(kN)` yields
\[
\frac{R_\varepsilon(F_m^k)}{A}
\le 1+
\frac1{\sqrt{kN}}\left(\frac{B_{\max}}{2a_{\min}\sqrt\varepsilon}+\frac1{a_{\min}}\right).
\tag{1.9}
\]

**Lower bound.** Let `M=kN` be the total number of blocks. For `0<t≤t_*`, multiplicativity and Lemma 1 give
\[
K_{F_m^k}(t)
=\sum_i k m_i K_{g_i}(t)
\ge \sum_i k m_i(a_i t-C_it^2)
\ge A t-C_*Mt^2.
\tag{1.10}
\]
By the general profile lower bound,
\[
R_\varepsilon(F_m^k)
\ge \max_{0<t\le t_*}\frac{K_{F_m^k}(t)-c_\varepsilon}{t}
\ge A-\min_{0<t\le t_*}\left(C_*Mt+\frac{c_\varepsilon}{t}\right).
\tag{1.11}
\]
If `M≥c_\varepsilon/(C_*t_*²)`, the quadratic attains its minimum `2\sqrt{C_*c_\varepsilon M}` at `t=\sqrt{c_\varepsilon/(C_*M)}`; otherwise the minimum occurs at `t=t_*` and is at most `2c_\varepsilon/t_*`. Since `M≥1`, both cases jointly yield
\[
R_\varepsilon(F_m^k)\ge A-C_{\rm low}\sqrt M.
\tag{1.12}
\]
Combining this with `A≥a_{\min}M` yields
\[
\frac{R_\varepsilon(F_m^k)}{A}\ge 1-\frac{C_{\rm low}}{a_{\min}\sqrt M}.
\tag{1.13}
\]
Combining with (1.9) yields (1.7). ∎

### 1.3 Immediate Consequences

1. **Whole-batch growth of a fixed task.** Take a single building block `g`, with `F_m=g^N`. Then even for `k=1`, `R_ε(g^N)=Na(g)+O(√N)`; when `k` and `N` grow together, the error is `O(1/√(kN))`. This is stronger than merely letting `k→∞` for fixed `g`, because it explicitly allows “the total number of copies to be output at once” to grow with scale.
2. **Arbitrary mixed building blocks.** As long as the task library is finite and every building block has `a_i>0`, one may mix them in arbitrary proportions and grow them in any order; the constants do not depend on the multiplicities, only on the finite library and `ε`.
3. **Multiple outputs, promises, and total Boolean tasks can all serve as building blocks.** Lemma 1 holds for total relations, so `Majority_3` (total Boolean), `Search_3` (a promise relation), and `Exclude_3` (multiple outputs) can be placed in the same task library. The counterexample `Exclude_n` fails not because of “growth in the number of blocks”, but because its individual block itself varies with `n`, and a zero-query guess succeeds with probability `1-1/n→1`, so it cannot be generated by a fixed finite library.
4. For the examples, the uniform quadratic constant is taken as 1/8. For Majority_3, a random permutation finds the majority once it is determined; for Search_3, a random permutation finds a hit or allows inference; the range of the query count for each input has length at most 1. Hoeffding's lemma gives K≥at−t²/8. For Exclude_3, a single direct query gives K≥t, valid for t≤0.08. The script performs only sampling checks.

## 2. The Promise Search Family `S_{n,m}`

### 2.1 Definition, Exact Single-Block Complexity, and Upper Bound

Let `1≤m<n`. The input to the task `S_{n,m}` is a set `S⊆[n]` with `|S|≥m`; query “is `i∈S`?” and output any `i∈S`. The case `m=1` is the original `Search_n`; `m=n-1` degenerates to an `Exclude_n`-type task of “excluding one index and outputting any other index”.

**Proposition 2.** The zero-error worst-case expected query count of `S_{n,m}` is
\[
a_{n,m}=\frac{n+1}{m+1}-\frac{1}{\binom{n}{m}}.
\tag{2.1}
\]

**Proof.** Upper bound: take a uniformly random permutation of `[n]` and query in that order until the first hit; if `n-m` zeros have appeared, all remaining entries must be 1, so output directly without further queries. The worst-case inputs have `|S|=m`. Let `T` be the position of the first element of `S` in the random permutation; then the query count is `Q=\min(T,n-m)`. From the tail probability
\[
\Pr[T>q]=\frac{\binom{n-q}{m}}{\binom{n}{m}},
\]
we obtain
\[
\mathbb E Q
=\sum_{q=0}^{n-m-1}\Pr[T>q]
=\frac{\binom{n+1}{m+1}-1}{\binom{n}{m}}
=\frac{n+1}{m+1}-\frac{1}{\binom{n}{m}}.
\]
Lower bound: take a uniformly random `m`-element subset as the input distribution. For any deterministic zero-error tree, before a 1 has been seen, the conditional probability that the next queried element is a hit depends only on the remaining count and the number of remaining 1s, not on which element is chosen; when exactly `m` remaining elements are all 1, the output can be given for free. Hence every deterministic zero-error tree has expected query count at least the expression above under this distribution, with equality for a tree that stops in time. By Yao's principle, the zero-error randomized worst-case expectation is at least this value. ∎

Also write `τ=(n+1)/(m+1)`. The first-hit position `T` in the random permutation satisfies
\[
\mathbb E T=\tau,\qquad
\operatorname{Var}(T)=\frac{m(n+1)(n-m)}{(m+1)^2(m+2)}\le\tau^2,
\tag{2.2}
\]
Hence `\mathbb E Q^2≤\mathbb E T^2≤2τ²`. Also, since `τ≥1` and `\binom{n}{m}≥n`, we have `a_{n,m}≥τ-1/2≥τ/2`, i.e. `τ≤2a_{n,m}`. Thus for every input (with a stronger stochastic domination when `|S|≥m`), one has
\[
\mathbb E Q\le a_{n,m},\qquad
\mathbb E Q^2\le 8a_{n,m}^2,\qquad
\operatorname{Var}(Q)\le 8a_{n,m}^2.
\tag{2.3}
\]
Using independent random permutations on `k` independent copies, the total query count has mean at most `ka` and variance at most `8ka²`. Chebyshev's inequality gives
\[
\boxed{
R_\varepsilon(S_{n,m}^k)
\le k a_{n,m}+a_{n,m}\sqrt{\frac{8k}{\varepsilon}}+1.
}
\tag{2.4}
\]

### 2.2 Hard Distribution and Profile Lower Bound

Take the input distribution to be “a uniformly random `m`-element subset”, and let `W_{N,M}(t)` be the optimal weighted success probability when `N` candidates remain and `M` of them are 1 (suppressing the parameters `n,m`). It satisfies the recurrence
\[
W_{M,M}(t)=1,\qquad
W_{N,M}(t)=\max\left\{
\frac MN,\
e^{-t}\left[\frac MN+\frac{N-M}{N}W_{N-1,M}(t)\right]
\right\},\quad N>M.
\tag{2.5}
\]
The first term is to immediately guess one remaining element; the second is to query one element.

**Lemma 2.** For every `1≤M≤N` and
\[
0\le t\le T_M:=\ln\left(1+\frac1M\right),
\tag{2.6}
\]
one has
\[
W_{N,M}(t)
=\mathbb E e^{-tQ_{N,M}},
\tag{2.7}
\]
where `Q_{N,M}` is the query count of “keep querying until a hit or until all remaining elements are 1”. Hence the full query tree is optimal on this interval.

**Proof.** Let `x_N=W_{N,M}(t)/(M/N)`. The recurrence becomes
\[
x_M=1,\qquad
x_N=\max\left\{1,\ e^{-t}\left[1+\frac{N-M}{N-1}x_{N-1}\right]\right\}.
\]
Induct on `N` to prove `x_N≥1` and that the second term is at least `1`. When `N=M+1`, the second term is `e^{-t}(1+1/M)≥1`, which is exactly the condition `t≤\ln(1+1/M)`. When `N>M+1` and `x_{N-1}≥1`, we have `(N-M)/(N-1)≥1/M`, so
\[
e^{-t}\left[1+\frac{N-M}{N-1}x_{N-1}\right]
\ge e^{-t}\left(1+\frac1M\right)\ge1.
\]
The induction is complete. ∎

Thus, for `t≤T_m`, the optimal weighted value under the uniform `m`-element subset distribution is the moment-generating function of the full query tree. Set `Y=Q/a_{n,m}`; then `\mathbb E Y=1`, `0≤Y≤m+1`, and
\[
\mathbb E(Y-1)^2=\frac{\mathbb E Q^2}{a_{n,m}^2}-1\le7.
\tag{2.8}
\]
Let `s=a_{n,m}t≤1` and `Z=Y-1`. For `Z≥0`, use `e^{-sZ}≤1-sZ+s²Z²/2`; for `Z<0`, since `-Z≤1`, use `e^{s(-Z)}≤1-sZ+e^s s²Z²/2`. Combining them gives, for all `Z`,
\[
e^{-sZ}\le1-sZ+\frac{e^s}{2}s^2Z^2.
\]
Taking expectations and using `\mathbb E Z=0` and `s≤1` yields
\[
\mathbb E e^{-tQ}
=e^{-s}\mathbb E e^{-sZ}
\le e^{-s}\left(1+\frac{7e}{2}s^2\right).
\tag{2.9}
\]
Taking negative logarithms gives
\[
-\ln\mathbb E e^{-tQ}
\ge s-\ln\left(1+C_0s^2\right)
\ge s-C_0s^2,
\qquad C_0=\frac{7e}{2},
\tag{2.10}
\]
provided that `t≤T_m` and `s=a_{n,m}t≤1`.

Since the task profile `V_{S_{n,m}}(t)` takes the infimum over all input distributions, and a specific distribution has been chosen here,
\[
K_{S_{n,m}}(t)\ge a_{n,m}t-C_0a_{n,m}^2t^2,
\qquad
t\le T_m,\quad a_{n,m}t\le1.
\tag{2.11}
\]

### 2.3 Theorem 2

**Theorem 2.** For `1≤m<n`, `k≥1`, and `0<ε<1`, if (0.4) holds, then (0.5) holds, namely
\[
\left|\frac{R_\varepsilon(S_{n,m}^k)}{k\,a_{n,m}}-1\right|
\le \frac{C_\varepsilon}{\sqrt k},
\qquad
C_\varepsilon=\max\left\{\sqrt{14e\,c_\varepsilon},\ \sqrt{\frac8\varepsilon}+1\right\}.
\tag{2.12}
\]

**Proof.** Write `a=a_{n,m}`, `T_m=\ln(1+1/m)`, and let
\[
S_{n,m}:=\min\{1,aT_m\}.
\]
From (0.4) one can deduce
\[
k\ge\frac{c_\varepsilon}{C_0S_{n,m}^2}.
\tag{2.13}
\]
Indeed, `a≥n/(m+1)` and `T_m≥1/(m+1)`, so `aT_m≥n/(m+1)^2`, and hence
\[
\frac1{S_{n,m}^2}
=\max\left\{1,\frac1{a^2T_m^2}\right\}
\le\max\left\{1,\frac{(m+1)^4}{n^2}\right\}.
\]

Now `s_*=\sqrt{c_\varepsilon/(kC_0)}` satisfies `s_*≤S_{n,m}≤1`; take `t_*=s_*/a`, so `t_*≤T_m`. By (2.11), profile multiplicativity `K_{S_{n,m}^k}=kK_{S_{n,m}}`, and the general lower bound,
\[
\begin{aligned}
R_\varepsilon(S_{n,m}^k)
&\ge \frac{kK_{S_{n,m}}(t_*)-c_\varepsilon}{t_*}\\
&\ge \frac{k(a t_*-C_0a^2t_*^2)-c_\varepsilon}{t_*}\\
&=ka-2a\sqrt{kC_0c_\varepsilon}.
\end{aligned}
\tag{2.14}
\]
Dividing by `ka`:
\[
\frac{R_\varepsilon(S_{n,m}^k)}{ka}
\ge1-2\sqrt{\frac{C_0c_\varepsilon}{k}}
=1-\sqrt{\frac{14e\,c_\varepsilon}{k}}.
\tag{2.15}
\]
On the other hand, by (2.4) and `a_{n,m}≥1`,
\[
\frac{R_\varepsilon(S_{n,m}^k)}{ka}
\le1+\sqrt{\frac8{\varepsilon k}}+\frac1{ka}
\le1+\frac{\sqrt{8/\varepsilon}+1}{\sqrt k}.
\tag{2.16}
\]
Combining (2.15) and (2.16) yields (2.12). ∎

### 2.4 Region Covered by Theorem 2

- **Fixed `m`.** `(m+1)^4/n²→0`, and the threshold (0.4) tends to the constant `c_ε/C_0`. Therefore, for every fixed `m` (not only `m=1`), once `n` is sufficiently large, every `k` above an arbitrary fixed constant has an `n,m`-independent `1±O_ε(k^{-1/2})`; finitely many small `k` can also be absorbed into the upper-bound constant of the absolute error.
- **`m=O(√n)`.** `(m+1)^4/n²=O(1)`, so only `k≥O_ε(1)` is needed. This is a genuinely two-dimensional subfamily growing with `n`, containing `m=2,3,...` and even `m=⌊c√n⌋`.
- When m=Θ(n), the quadratic threshold guarantees the square-root rate, and the linear scale determines uniform convergence.
- **Comparison with the original `Search_n`.** When `m=1`, (0.4) holds for all `n≥4` and `k≥c_ε/C_0`, yielding two-sided bounds whose constants do not depend on `n`; the `O(1/√k)` constant in `uniform-direct-sum.md` is tighter, and the value of Theorem 2 lies in covering the entire `m` parameter family.

## 3. Boundaries: Why It Is Not “All Growing Families”

1. **The fixed-block assumption cannot be replaced merely by bounded `a,D`.** `Exclude_n` satisfies `a=D=1`, but a zero-query guess succeeds with probability `1-1/n→1`, and for `k_n=⌊λn⌋` the exact phase diagram is `max{0,1-c_ε/λ}`. It is not a direct product of a fixed finite library: the number of answer labels and the single-block approximation structure change with each `n`. This shows that “fixed library” in Theorem 1 is not a merely formal condition.
2. **The batch threshold in Theorem 2 cannot be removed for the entire `m` family.** Taking `m=n-1`, `S_{n,n-1}` is equivalent to `Exclude_n`, with exact value
   \[
   R_\varepsilon(S_{n,n-1}^k)
   =\max\left\{0,\ k-\left\lfloor\frac{c_\varepsilon}{-\ln(1-1/n)}\right\rfloor\right\}.
   \tag{3.1}
   \]
   The exact zero-query condition is k≤⌊cε/t_n⌋.
3. For fixed error, the uniform relative error over all m is Oε(1/√k+n/k). Along n→∞, uniform convergence holds if and only if k/n→∞. The limit in the intermediate regime n≪k≪n² is 1, but the endpoint m=n−1 rules out a uniform square-root rate. The proof is as follows. Write C=7e/2, c=−ln(1−ε), and h=min{1,a ln(1+1/m)}≥1/n. Take s=min{h,√(c/(Ck))} and t=s/a. By the quadratic bound in Section 2, 1−R/(ka)≤Cs+c/(ks)≤2√(Cc/k)+cn/k. The upper side uses (2.4). Necessity follows from (3.1): if k/n has a bounded subsequence, then the endpoint relative loss does not tend to zero.
4. **The expected-cost literature does not cover the hard-budget results here.** The strong direct-sum theorem of Blais–Brody 2019 concerns expected queries `\bar R_ε` for total single-valued Boolean functions, and Suruga's exact limit also concerns expected cost; Theorems 1 and 2 here directly handle per-path hard budget `R_ε` and allow relations and promises.

## 4. Still Open

1. **A unified profile lower bound for general variable-block families.** It remains open how to use structural quantities such as certificate complexity, sensitivity, and polynomial degree to obtain a uniform constant for `K_f(t)≥a t-γ t²` on natural total Boolean function families without going through a criterion.
2. Exact finite-batch values for different m remain open for study.
3. **More building-block families beyond fixed shapes.** For example, whether task families whose block sizes are bounded but whose block type varies with `n`, or which are combined according to tree/graph structure rather than direct products, admit whole-class theorems via “uniform local profile linearization”, remains to be studied.

## 5. Recomputation

Added `research/amortized-query/positive_class_checks.mjs`; its most recent run returned `status: "ok"`, with `3936` assertions covering:

- The mean formula for `S_{n,m}`, the second tail moment, the `8a²` upper bound, and the optimal interval of the full query tree;
- 880 sampled cases for `K_{S_{n,m}}(t)≥a t-C_0a²t²`, and 42 explicit two-sided bounds after satisfying threshold (0.4);
- 24 counterexample-boundary cases with `m=n-1` where zero queries already meet the error requirement, verifying `R_ε=0<ka` and that the threshold is indeed not satisfied;
- 252 direct-product profile checks for the fixed library `{Majority_3, Search_3, Exclude_3}`, together with explicit error bands for Theorem 1 under various multiplicities and batch sizes.

Run:

```powershell
node research\amortized-query\positive_class_checks.mjs
node research\amortized-query\verify-all.mjs
```

Machine-readable results are written to `research/amortized-query/positive_class_results.json`.
