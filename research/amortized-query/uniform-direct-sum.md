# From Fixed Finite Tasks to Growing Size: What the General Direct Sum Still Needs, and a Uniform Solution for `Search_n`

Date: 2026-12-23. Building on the fixed-finite-task limit theorem in `report.md`, this note addresses the next level: when the input size `n` and the batch size `k` grow together, the proof cannot rely only on 'fix n, then let k tend to infinity'.

## 0. One-sentence answer: which step is missing

The proof for a fixed finite task used the full-support perturbation `mu_delta = (1-delta)mu* + delta U`. If the input domain has size `M=|X|`, a tree that is not zero-error errs on at least one input, so its success probability under `mu_delta` is at most `1-delta/M`. For the weighted value of a minimum-cost zero-error tree to beat it, one can only take

\[
t\lesssim \frac{\delta}{M\,a(f)}.
\tag{1}
\]

Substituting the quadratic remainder `gamma≈D(f)^2` into the lower-bound template requires

\[
k\gtrsim \frac{c_\epsilon M^2 a(f)^2}{D(f)^2\delta^2},
\qquad c_\epsilon=-\ln(1-\epsilon).
\tag{2}
\]

For the Boolean cube `M=2^n`, when `a` and `D` are of the same order, this requires `k ≳ 4^n`. Thus the old proof cannot give a uniform conclusion when `n` and `k` grow together.

**What is really missing is a uniform weighted certificate**: for a hard distribution `mu_n` whose scale grows, find a positive `t_0` and a controlled `gamma_n` such that

\[
-\ln W_{\mu_n}(t)\ \ge\ a(f_n)\,t-\gamma_n t^2,
\qquad 0<t\le t_0,
\tag{3}
\]

and the required threshold `c_\epsilon/(gamma_n t_0^2)` does not diverge with `n`; alternatively, one must bypass this certificate with a different argument. The upper-bound part (a constructive concentration bound) and the product-weight lemma are already uniform in `n`; the only obstruction is the uniform control in (3).

The advance in this note is to prove that such a certificate exists for the whole family `Search_n`, with a threshold depending only on `epsilon`, thereby obtaining a uniform amortized direct-sum theorem valid simultaneously for all `n≥2` with relative error `O_\epsilon(k^{-1/2})`.

## 1. A general template that remains valid for growing-size tasks

For any finite query task `f`, write `a=a(f)`, and let `D` be an upper bound on the deterministic query count of a single run.

### 1.1 Upper bound: no size obstruction

Take a zero-error randomized strategy attaining `a` and run `k` independent copies. The total query count `Q` satisfies

\[
\mathbb E Q\le ka,\qquad \operatorname{Var}(Q)\le \frac{kD^2}{4}.
\tag{4}
\]

Chebyshev's inequality directly gives

\[
R_\epsilon(f^k)\le
\left\lceil ka+\frac D2\sqrt{\frac{k}{\epsilon}}\right\rceil.
\tag{5}
\]

Equation (5) holds for tasks of any size and requires no full-support distribution.

### 1.2 Lower-bound template

For any input distribution `mu`, set

\[
K_\mu(t)=-\ln W_\mu(t),\qquad
W_\mu(t)=\max_T\mathbb E_\mu[e^{-tQ_T}\mathbf 1\{T\text{ valid}\}].
\]

The weighted product bound gives: if a batch algorithm has budget `B` and error `epsilon`, then for any `t>0`,

\[
\frac{B}{k}\ \ge\
\frac{K_\mu(t)}{t}-\frac{c_\epsilon}{kt}.
\tag{6}
\]

Suppose there exist `t_0>0` and `gamma>0` such that

\[
K_\mu(t)\ge a_\mu t-\gamma t^2,\qquad 0<t\le t_0.
\tag{7}
\]

Set `t_k = min(t_0, sqrt(c_epsilon/(k gamma)))`. Substituting directly into (6):

- If `k ≥ c_epsilon/(gamma t_0^2)`, then
  \[
  \frac{R_\epsilon(f^k)}k\ \ge\
  a_\mu-2\sqrt{\frac{c_\epsilon\gamma}{k}}.
  \tag{8}
  \]
- If `k < c_epsilon/(gamma t_0^2)`, then
  \[
  \frac{R_\epsilon(f^k)}k\ \ge\
  a_\mu-\gamma t_0^2-\frac{c_\epsilon}{k t_0}.
  \tag{9}
  \]

This is the complete quantitative bridge from the weighted certificate (7) to a batch threshold. The reason uniformity is possible for `Search_n` is that, after replacing the full-support perturbation by the exact `W_n(t)`, one has `t_0=Theta(1/n)` and `gamma=Theta(n^2)`, so `t_0^2 gamma` is independent of `n`.

## 2. Why the full-support proof fails at growing size

Let `mu*` be a zero-error minimax hard distribution for a fixed task, let `U` be the uniform distribution on `X`, and set `mu_delta=(1-delta)mu*+delta U`.

- Any deterministic tree that is not globally zero-error fails on at least one input, so its success probability under `mu_delta` is at most `1-delta/M`.
- The weighted value of a globally zero-error tree has the Taylor expansion `1-a t+O(D^2t^2)`.
- For the zero-error tree to win in the maximization defining `W`, one must have `a t ≲ delta/M`, which is equation (1).

Thus one requires `t ≲ delta/(Ma)`. On the other hand, if `K_mu(t)≥a t−D^2t^2`, then for the optimization point `sqrt(c_epsilon/(k D^2))` to lie in this interval, one needs

\[
\sqrt{\frac{c_\epsilon}{kD^2}}\lesssim\frac{\delta}{Ma}
\quad\Longrightarrow\quad
k\gtrsim\frac{c_\epsilon M^2a^2}{D^2\delta^2}.
\tag{10}
\]

This is equation (2). Even with `delta` fixed at `1/2`, `M=2^n` still gives an exponential threshold `k≳4^n`. This does not say that the amortized limit fails for all tasks at polynomial `k`; it only says that **the fixed-task proof route 'first make the distribution full-support, then take t→0' cannot be made uniform directly**.

## 3. `Search_n`: a uniform theorem valid simultaneously for all `n`

### 3.1 Weight function and moments

Recall `Search_n`: the input is a nonempty `S⊆[n]`, queries are membership queries, and the output is one element. The worst-case zero-error expectation is

\[
a_n=\frac{(n-1)(n+2)}{2n},
\qquad
\sigma_n^2=\frac{(n-1)(n-2)(n^2+3n-6)}{12n^2}.
\tag{11}
\]

For the uniform singleton input, the exact weight function is

\[
W_n(t)=
\begin{cases}
\frac1n\left(\sum_{r=1}^{n-2}e^{-tr}+2e^{-(n-1)t}\right),&0<t\le\ln 2,\\[1mm]
\frac1n,&t\ge\ln 2.
\end{cases}
\tag{12}
\]

Let `Y=X/n`, where `X` is the query count on the worst-case singleton input. Then `0≤Y≤1`,

\[
\mu_n=\mathbb E Y=\frac{a_n}{n},\qquad
v_n=\operatorname{Var}(Y)=\frac{\sigma_n^2}{n^2}.
\tag{13}
\]

Direct expansion gives

\[
v_n\le \frac1{12}.
\tag{14}
\]

Verification: `(n-1)(n-2)(n^2+3n-6)=n^4-13n^2+24n-12≤n^4`, because `13n^2-24n+12>0` for all real `n`.

### 3.2 A uniform exponential-moment lower bound

Let `s>0` and `t=s/n`. When `s≤1/2`, we have `t≤1/4<ln 2`, so

\[
W_n(t)=\mathbb E[e^{-sY}]=:M_n(s).
\tag{15}
\]

Write `Z=Y-mu_n`, so `|Z|≤1`. Apply the Taylor expansion with remainder to `z=-sZ`:

\[
e^z=1+z+\frac{z^2}{2}+R(z),\qquad |R(z)|\le \frac{e^s|z|^3}{6}.
\]

Hence

\[
M_n(s)=e^{-s\mu_n}\left(1+\frac{s^2v_n}{2}+R_2\right),
\qquad |R_2|\le \frac{e^s s^3}{6}.
\]

Using `ln(1+u)≤u` gives

\[
-\ln M_n(s)\ \ge\
s\mu_n-\frac{s^2v_n}{2}-\frac{e^s s^3}{6}.
\tag{16}
\]

Take `s=sqrt(24 c_epsilon/k)` and require

\[
k\ge 96c_\epsilon,
\tag{17}
\]

Then `s≤1/2`, and `v_n≤1/12` and `e^s≤sqrt(e)`. Substituting (16) into (6) and collecting terms gives:

- `n s v_n/2 ≤ n s/24 = n sqrt(c_epsilon/6)/sqrt(k)`;
- `n e^s s^2/6 ≤ 4 sqrt(e) c_epsilon n/k`;
- `c_epsilon/(k t)=c_epsilon n/(k s)=n sqrt(c_epsilon/6)/sqrt(k)`.

The two `sqrt(c_epsilon/6)` terms combine to `2` times that quantity, giving:

\[
\boxed{
\frac{R_\epsilon(\mathrm{Search}_n^k)}k\ \ge\
a_n-\sqrt{\frac{c_\epsilon}{6}}\frac{n}{\sqrt{k}}
-\frac{4\sqrt e\,c_\epsilon\,n}{k},
\qquad n\ge2,\ k\ge96c_\epsilon.
}
\tag{18}
\]

Note that `n` appears only as an overall factor, so the relative loss is independent of `n`.

### 3.3 Combining with the upper bound

For `Search_n`, randomly permuting until a hit (the last position can be inferred by elimination) uses at most `a_n` expected queries on every input, with at most `n-1` queries per run. Equation (5) gives

\[
\frac{R_\epsilon(\mathrm{Search}_n^k)}k\ \le\
a_n+\frac{n-1}{2\sqrt{\epsilon k}}+\frac1k.
\tag{19}
\]

Combining equations (18) and (19) yields a **non-asymptotic uniform bound valid simultaneously for all `n≥2`**:

\[
\boxed{
\begin{aligned}
a_n-\sqrt{\frac{c_\epsilon}{6}}\frac{n}{\sqrt{k}}-\frac{4\sqrt e\,c_\epsilon\,n}{k}
\ \le\ \frac{R_\epsilon(\mathrm{Search}_n^k)}k
\ \le\ a_n+\frac{n-1}{2\sqrt{\epsilon k}}+\frac1k,\\
n\ge2,\qquad k\ge96c_\epsilon.
\end{aligned}
}
\tag{20}
\]

### 3.4 Uniform relative error

Using `a_n≥1`, `n/a_n≤2`, and `(n-1)/(2a_n)≤1`, divide (20) by `a_n`:

\[
\left|\frac{R_\epsilon(\mathrm{Search}_n^k)}{k\,a_n}-1\right|
\ \le\
\frac{1}{\sqrt{\epsilon k}}
+\frac{2\sqrt{c_\epsilon/6}}{\sqrt{k}}
+\frac{8\sqrt e\,c_\epsilon+1}{k}.
\tag{21}
\]

The right-hand side is completely independent of `n`. Hence for any sequence `n=n(k)→infinity`, as long as `k→∞`,

\[
\frac{R_\epsilon(\mathrm{Search}_n^k)}{k\,a_n}\longrightarrow 1
\tag{22}
\]

holds with the explicit rate `O_\epsilon(k^{-1/2})`. This upgrades the fixed-`n` limit to a uniform amortized direct-sum theorem for the entire family `Search_n`, without any polynomial coupling threshold between `k` and `n`.

## 4. Numerical checks

The script `uniform_scaling.mjs` computes simultaneously:

- the exact lower bound `max_{0<t≤ln2}(k K_n(t)-c_epsilon)/t`;
- the analytic lower bound (18);
- the Chebyshev upper bound (5).

Over `n∈{2,3,4,8,16,64,256,1024,10000,10^6}`, `k∈{1,2,5,10,100,1000,10000,10^6}`, and `epsilon∈{0.1,0.05,0.01}`, checking the 180 combinations satisfying (17) found that the analytic lower bound never exceeds the exact lower bound and the exact lower bound never exceeds the upper bound, with zero violations.

Representative values (`epsilon=0.1`):

| `n` | `k` | `a_n` | Exact lower bound `/k` | Analytic lower bound `/k` | Upper bound `/k` |
|---:|---:|---:|---:|---:|---:|
| 100 | 1,000 | 50.490 | 50.0712 | 50.0015 | 55.4400 |
| 100 | 100,000 | 50.490 | 50.4481 | 50.4474 | 50.9850 |
| 1,000 | 1,000 | 500.499 | 496.3086 | 495.6137 | 550.4490 |
| 1,000 | 1,000,000 | 500.499 | 500.3665 | 500.3658 | 502.0786 |
| 1,000,000 | 1,000,000 | 500,000.500 | 499,867.986 | 499,867.291 | 501,581.637 |
| 1,000,000 | 100,000,000 | 500,000.500 | 499,987.249 | 499,987.242 | 500,158.614 |

For `epsilon=0.01`:

| `n` | `k` | `a_n` | Exact lower bound `/k` | Analytic lower bound `/k` | Upper bound `/k` |
|---:|---:|---:|---:|---:|---:|
| 1,000 | 10,000 | 500.499 | 500.0897 | 500.0831 | 550.4490 |
| 1,000,000 | 100,000,000 | 500,000.500 | 499,996.407 | 499,996.407 | 500,500.499 |

One can see that when `k` grows, the relative error shrinks as `1/sqrt(k)`, while increasing `n` up to `10^6` does not change this rate. The upper bound is loose because it uses the crudest Popoviciu variance bound `(n-1)^2/4`; its role is to provide a uniform proof, not an optimal numerical value.

## 5. What concretely remains of the general direct-sum conjecture

In the present context, extending the `Search_n` conclusion to arbitrary growing-size tasks requires proving or disproving the following quantitative statement:

> Do there exist constants depending only on `epsilon`, namely `C_epsilon,t_epsilon>0`, such that, for every finite task `f_n` (or for some explicit family of tasks), there is an input distribution `mu_n` satisfying
> \[
> -\ln W_{\mu_n}(t)\ge a(f_n)t-C_\epsilon D(f_n)^2t^2,
> \qquad 0<t\le \frac{t_\epsilon}{D(f_n)},
> \tag{23}
> \]
> so that for `k ≥ C_epsilon` one obtains `R_epsilon(f_n^k)/k ≥ a(f_n)-O_epsilon(D(f_n)/sqrt(k))`?

Equivalently, one may bypass (23) and directly prove

\[
R_\epsilon(f_n^k)\ \ge\ k\,a(f_n)-O_\epsilon\!\bigl(D(f_n)\sqrt{k}\bigr)
\tag{24}
\]

simultaneously for all sizes, or give a counterexample.

Three boundary points:

1. **It is not a problem with the upper-bound part.** The concentration upper bound (5) is already uniform in size, and the product-weight lemma has no size loss.
2. **It is not a problem with fixed tasks.** The fixed-`n` limit has already been completely settled by Theorem 1 above.
3. **The real obstruction is the uniform weighted behavior of hard distributions.** For some tasks (such as `Search_n`) it can be proved using special structure; for general `f_n`, full-support smoothing gives a proof threshold `k≳4^n`, and a size-independent argument or a counterexample is still missing.

## 6. Reproduction

```powershell
node research\amortized-query\uniform_scaling.mjs
```

Outputs:

- `research/amortized-query/uniform_scaling.mjs`;
- `research/amortized-query/uniform_results.json`.
