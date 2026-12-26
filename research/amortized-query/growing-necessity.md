# Necessity under Growing Batches: Audit and Archived Draft

**Audit conclusion. Theorem 2, Corollary 3, and the zero-point curvature corollary in the draft below are withdrawn.** General necessity already has another proof; see [Growing-Batch Theorem](growing-batches.md). The original draft is retained for provenance, and the audit comments below take precedence.

## Counterexample and Location of the Error

Theorem 2 treats the exponential moment of a zero-error strategy at some input as an upper bound on V after equation (2.3). What follows directly is only
\[
V_f(t)\ge\min_x E_{p_0}e^{-tQ(x)},\qquad
K_f(t)\le\max_x[-\ln E_{p_0}e^{-tQ(x)}].
\]
The worst-mean input need not be the worst exponential-moment input.

Take Exclude_n, k=n, n≥4. One query is necessary to solve it, and a zero-error strategy cannot make zero queries, so a=1, v=0. Let d=−ln(1−1/n). The zero-query uniform guess and the one-query strategy give V≥max{1−1/n,exp(−t)}; for a uniformly hidden index, any deterministic tree either makes zero queries or at least one query, so the reverse inequality also holds. Hence K=min{t,d}. Taking t=1/2 refutes (2.3). For each fixed n, the zero-point curvature is zero, yet
\[
ka\tau_f(\eta)=nd/(1-\eta)\to1/(1-\eta).
\]
Thus, even as k→∞, neither the zero-error variance nor the per-task zero-point curvature alone can imply divergence of the radius. This does not refute necessity under the assumption that the true relative direct sum converges, because in this example the true ratio tends to max{0,1−cε}<1.

## The Interval Version That Still Holds

Let k→∞ and a>0, and, following Corollary 4 of the original draft, **take the supremum over the entire interval** 0<t≤1/(2a), namely ρ_f(1/(2a)). If it is o(k), then for any fixed M>0, eventually t=M/(ka) falls in that interval, and 1−K(t)/(at)≤Mρ_f(1/(2a))/k→0. Therefore, for every fixed 0<η<1, eventually kaτ_f(η)≥M, so the conclusion holds. Neither a zero-point limit nor the variance can replace this assumption. The obstacle in Section 3 of the original draft concerns only a specific truncation estimate; rerunning after random stopping can bypass it.

---

## What Follows Is the Unrevised Original Draft, Not to Be Cited as a Valid Proof

Date: 2026-12-24. Building on `general-case.md` and `reports/direct-sum-review.md`, this note addresses only whether, when `k_n\to\infty`,
\[
\frac{R_\varepsilon(f_n^{k_n})}{k_n a(f_n)}\longrightarrow 1
\tag{0.1}
\]
necessarily implies
\[
\forall\eta\in(0,1),\qquad k_n a(f_n)\tau_{f_n}(\eta)\longrightarrow\infty.
\tag{0.2}
\]

## 0. Conclusions

1. **Unconditional necessity was neither proved in this round nor refuted by a constructed counterexample.** The profile-only lower bound still yields only a very weak expression; substituting (0.1) into it produces no contradiction, as shown in Section 4.
2. **A rigorous positive theorem is obtained:** if the optimal zero-error strategy has uniform second-moment concentration, precisely
   \[
   \frac{v(f_n)}{a(f_n)^2k_n}\longrightarrow0,
   \tag{0.3}
   \]
   then not only does (0.1) imply (0.2), but (0.2) also follows directly without assuming (0.1). The proof uses only one second-moment exponential inequality; see Section 2.
3. **A weaker sufficient condition, closer to the essence, is the local linearization rate of the profile at zero:** let
   \[
   \rho_f:=\limsup_{t\downarrow0}\frac{a(f)-K_f(t)/t}{a(f)^2t}.
   \tag{0.4}
   \]
   If `\rho_{f_n}/k_n\to0`, then (0.2) holds automatically. Second-moment concentration is used only to guarantee `\rho_f\le 2v(f)/a(f)^2`. This is currently the weakest unified version that can be proved rigorously.
4. **Independent repetition of low-discount strategies, truncation, and mixing with a zero-error strategy is exactly where the missing concentration condition resides.** When truncating at a hard budget close to `ka`, the exponential-weight bound yields only the probability lower bound `e^{-kK(t)}-e^{-tB}`; making it useful at error `ε` requires `kK(t)\le O(\varepsilon)`, while making the truncation loss negligible relative to `ka` requires `tka\to\infty`. Neither can be automatically obtained together with `t>\tau` from profile-only terms. When mixing with a zero-error strategy, converting the expected saving into concentration of the hard budget again encounters the Chebyshev term `\sqrt{kv}`, which yields exactly (0.3).

Thus, the existing evidence pins the unconditional problem precisely on whether the profile can control the hard-budget tail probability away from zero; until a new lower-bound mechanism or a counterexample is obtained, (0.1)⇒(0.2) should not be stated as an unconditional theorem.

## 1. Notation and Basic Facts

Fix a finite task `f`. Let `a=a(f)>0`, and let `\mathcal A_0` be the set of zero-error randomized strategies. An optimal zero-error strategy may be taken to have finite support, so there exists `A_0` such that
\[
\max_x\mathbb E Q_{A_0}(x)\le a,
\qquad
\max_x\mathbb E Q_{A_0}(x)=a.
\tag{1.1}
\]
The last equality follows from minimax on the compact polytope of linear programs; if the maximum were strictly less than `a`, this would contradict the optimality of `a`. Write
\[
v(f):=\inf_{\substack{A\in\mathcal A_0\\ \max_x\mathbb E Q_A(x)\le a}}
\max_x\operatorname{Var}(Q_A(x)).
\tag{1.2}
\]
Likewise, `A_0` may be chosen so that `\max_x\operatorname{Var}` is arbitrarily close to `v`; the proof below holds for `v+o(1)` and does not depend on whether the infimum is attained.

Recall
\[
K_f(t)=-\ln V_f(t),\qquad
V_f(t)=\max_p\min_x\mathbb E_{T\sim p}\!\left[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ legal}\}\right].
\]
By a zero-error strategy and Jensen's inequality, `K_f(t)\le a t`; moreover, `V_f(t)` is nonincreasing in `t`, so `K_f(t)` is nondecreasing and bounded. Hence, for `0<η<1`,
\[
\tau_f(\eta)=\sup\{t>0:K_f(t)/t\ge(1-\eta)a\}
\tag{1.3}
\]
is a finite positive number, and
\[
t>\tau_f(\eta)\quad\Longrightarrow\quad \frac{K_f(t)}t<(1-\eta)a.
\tag{1.4}
\]

## 2. Rigorous Proof under a Concentration Condition

### Lemma 1 (Centered Exponential-Moment Bound)

Let `X\ge0`, `\mathbb E X=\mu=a`, and `\operatorname{Var}(X)=v`. If `0<ta\le1/2`, then
\[
\mathbb E e^{-tX}
\le e^{-ta}\bigl(1+2t^2v\bigr).
\tag{2.1}
\]

**Proof.** Let `Y=a-X`, so `Y\le a`, `\mathbb E Y=0`, and `\mathbb E Y^2=v`. For `u\le1/2`, the pointwise inequality holds:
\[
e^u\le1+u+2u^2.
\tag{2.2}
\]
The function `g(u)=1+u+2u^2-e^u` satisfies `g\ge0` on `(-\infty,1/2]`: since `g''(u)=4-e^u>0`, `g` is strictly convex; also `g'(0)=0`, so `u=0` is a global minimizer and `g(0)=0`. Taking `u=tY` (because `Y\le a` and `ta\le1/2` imply `u\le1/2`), we obtain
\[
\mathbb E e^{tY}\le1+t\mathbb E Y+2t^2\mathbb E Y^2=1+2t^2v.
\]
Multiplying by `e^{-ta}` gives (2.1). ∎

### Theorem 2

For any finite task `f`, let `p_0` be a zero-error strategy attaining (1.1)–(1.2) or arbitrarily close to it, and choose `x_0` such that `\mu_0:=\mathbb E_{p_0}Q(x_0)=\max_x\mathbb E_{p_0}Q(x)`. If `0<t\mu_0\le1/2`, then
\[
\frac{K_f(t)}t\ge \mu_0-2t\max_x\operatorname{Var}_{p_0}(Q(x)).
\tag{2.3}
\]

**Proof.** By the definition of `K_f` and the fact that `p_0` is a valid distribution,
\[
K_f(t)\ge-\ln\mathbb E_{p_0}\!\left[e^{-tQ(x_0)}\right].
\]
At `x_0`, `\mathbb E Q=\mu_0`. If `\mu_0` is not equal to `a`, simply replace `a` by `\mu_0` in Lemma 1; its variance is at most `v_0:=\max_x\operatorname{Var}_{p_0}(Q(x))`. Therefore,
\[
-\ln\mathbb E e^{-tQ(x_0)}
\ge t\mu_0-\ln(1+2t^2v_0)
\ge t\mu_0-2t^2v_0,
\]
Dividing by `t` gives (2.3). ∎

### Corollary 3 (Second-Moment Concentration Implies the Necessary Condition)

For a nonconstant task sequence `f_n` allowing `a_n\to0`, one always has `a_n>0`. If (0.3) holds and `k_n\to\infty`, then (0.2) holds.

**Proof.** Choose a zero-error strategy `p_{0,n}` such that
\[
v_{0,n}:=\max_x\operatorname{Var}_{p_{0,n}}(Q(x))
\le v(f_n)+a_n^2/k_n.
\]
Since `a_n` is the minimum zero-error worst-case expectation, necessarily `\max_x\mathbb E_{p_{0,n}}Q(x)=a_n`. Let `x_{0,n}` be an input attaining this maximum.

Suppose for contradiction that there exist `η>0`, a constant `M<\infty`, and a subsequence such that `k_n a_n\tau_{f_n}(\eta)\le M`. Along this subsequence, take
\[
t_n:=\frac{M+1}{k_n a_n}>\tau_{f_n}(\eta),\qquad
k_n a_n t_n=M+1.
\]
Since `k_n\to\infty`, for sufficiently large `n` we have `0<t_na_n=(M+1)/k_n\le1/2`. By (1.4),
\[
\frac{K_{f_n}(t_n)}{t_n}<(1-\eta)a_n.
\tag{2.4}
\]
On the other hand, by (2.3),
\[
\frac{K_{f_n}(t_n)}{t_n}
\ge a_n-2t_nv_{0,n}
\ge a_n\left(1-o(1)-2(M+1)\frac{v(f_n)+a_n^2/k_n}{k_na_n^2}\right)
=a_n(1-o(1)),
\]
where we used (0.3) and `1/k_n\to0`. This contradicts (2.4) for fixed `η>0`. Hence, for every fixed `η>0`, there cannot be a bounded subsequence, that is, `k_n a_n\tau_{f_n}(\eta)\to\infty`. ∎

Note: the proof of Corollary 3 does not use (0.1) at all. It shows that under second-moment concentration, the profile threshold is an automatically satisfied upper-bound condition; therefore (0.1)⇒(0.2) certainly holds.

### Corollary 4 (Local Zero-Point Curvature Form)

Let
\[
\rho_f(\delta):=\sup_{0<t\le\delta}\frac{a(f)-K_f(t)/t}{a(f)^2t}.
\tag{2.5}
\]
If `k_n a_n\to\infty` and `\rho_{f_n}(1/(2a_n))/k_n\to0`, then (0.2) holds.

**Proof.** Argue by contradiction as above and take `t_n=(M+1)/(k_na_n)`. For sufficiently large `n`, `t_n\le1/(2a_n)`, so
\[
\frac{a_n-K_{f_n}(t_n)/t_n}{a_n}
\le a_n t_n\,\rho_{f_n}(1/(2a_n))
=\frac{M+1}{k_n}\,\rho_{f_n}(1/(2a_n))\longrightarrow0.
\]
This contradicts `K_{f_n}(t_n)/t_n<(1-\eta)a_n`. ∎

By Lemma 1 and Theorem 2, `\rho_f(1/(2a))\le2v(f)/a^2`, so Corollary 4 is strictly weaker than the `v/(a^2k)` condition of Corollary 3. Its advantage is that it examines only the zero-point curvature of the profile and no longer passes through the variance of a zero-error strategy.

## 3. Why “Independent Repetition, Truncation, and Then Mixing” Does Not Automatically Remove the Concentration Condition

### 3.1 The Exact Two Requirements for Pure Truncation

Let `t>0`, and choose a single-block distribution `p_t` attaining `V_f(t)=e^{-K_f(t)}`. Run it independently on `k` blocks, and write
\[
W=e^{-tQ}\mathbf 1\{\text{all correct}\}.
\]
Then for every `x^k`, `\mathbb E W\ge e^{-kK_f(t)}`. Let
\[
E=\{\text{all correct and }Q\le B\}.
\]
On `E`, `W\le1`; on `Q>B`, `W\le e^{-tB}`; on failure, `W=0`. Therefore
\[
e^{-kK_f(t)}
\le\mathbb E W
\le\Pr(E)+e^{-tB},
\]
that is,
\[
\Pr(E)\ge e^{-kK_f(t)}-e^{-tB}.
\tag{3.1}
\]
To make the truncation algorithm's error at most `ε`, for instance by taking `0<\alpha<1`, one must simultaneously satisfy
\[
kK_f(t)\le c_{\alpha,\varepsilon}:=-\ln\bigl(1-(1-\alpha)\varepsilon\bigr),
\qquad
tB\ge\ln\frac1{\alpha\varepsilon}.
\tag{3.2}
\]
Hence `B\ge kK_f(t)/t+\ln(1/(\alpha\varepsilon))/t`. This is the profile inversion bound in `general-case.md`.

Now suppose `t>\tau_f(\eta)`, so `K_f(t)/t<(1-\eta)a`. To make `B` smaller than `ka` by a fixed proportion, one needs
\[
\frac{kK_f(t)+\ln(1/(\alpha\varepsilon))}{t\,ka}\le1-\eta+o(1).
\tag{3.3}
\]
This automatically requires
\[
\frac{\ln(1/(\alpha\varepsilon))}{tka}\longrightarrow0,
\qquad\text{i.e.}\qquad tka\longrightarrow\infty,
\tag{3.4}
\]
otherwise the truncation term itself leaves a fixed proportion in the per-copy amortization. Meanwhile, by (3.2), making the batch success probability reach `1-O(ε)` again requires `kK_f(t)=O_\varepsilon(1)`.

If `ka\tau_f(\eta)` has a positive constant lower bound `m_0>0` along a subsequence, then since `K_f` is nondecreasing,
\[
K_f(t)\ge K_f(\tau_f(\eta))\ge(1-\eta)a\,\tau_f(\eta)
\quad\Longrightarrow\quad
kK_f(t)\ge(1-\eta)m_0,
\tag{3.5}
\]
Thus `kK_f(t)` cannot tend to zero. If one forces `t` far from `\tau` to make `kt` large, then (3.5) still holds and `kK_f(t)` only becomes larger; if `K_f` saturates to a very small constant, direct inversion instead yields a budget far smaller than `ka`, directly contradicting (0.1). Therefore, **using only the tail estimate (3.1), one cannot simultaneously obtain “high success probability” and a hard budget close to `ka` when `ka\tau` is bounded**. What is missing is precisely the true tail probability of `p_t^k` near the total-query truncation point, whereas `K_f(t)` controls only the exponential weight.

If `kK_f(t)` is large but `p_t^k` is in fact highly concentrated, then (3.1) severely underestimates the success probability. For example, when a zero-error strategy fluctuates on each block with mean `a` and variance `O(a^2)`, the batch already has high success probability at `ka+O(a\sqrt{k})`, whereas the corresponding Laplace-weight lower bound is `e^{-\Theta(\sqrt{k})}`. Thus treating (3.1) as the “tightest batch hard-budget inversion” loses the Chebyshev concentration effect; conversely, restoring it naturally produces the `\sqrt{kv}` term below.

### 3.2 Mixing with a Zero-Error Strategy Returns to the Same Concentration Condition

At `t>\tau_f(\eta)`, if there is a single-block algorithm that with probability at least `q` uses cost below `a` and compensates with error `δ`, then applying it to about `m≈\varepsilon/\delta` of the `k` blocks and running a zero-error strategy on the remaining blocks yields an expected saving of about `\eta a\,m`. However, to turn the “expected saving” into “not exceeding the total budget with very high probability”, for the remaining zero-error part one can only use
\[
\Pr\!\left(\sum_{i=1}^{k-m}Q_i>\mathbb E\sum Q_i+s\right)\le\frac{(k-m)v}{s^2}.
\tag{3.6}
\]
Taking `s=\gamma ka` gives a concentration error `O(\sqrt{kv}/(\gamma ka))`. To push it down to a fixed `\varepsilon`, one still needs
\[
\frac{\sqrt{kv}}{a k}=O_\varepsilon(\gamma).
\tag{3.7}
\]
One may let `\gamma` decrease with `n`, but the truncation term and error budget in Section 3.1 then deteriorate simultaneously; a profile alone cannot provide a hard-budget saving independent of `\gamma`. If a uniform fixed saving proportion is required, one returns to (0.3).

Therefore, what “independent repetition of a low-discount strategy + truncation + mixing with a zero-error strategy” can rigorously close at present is still only the concentration-condition version; it cannot eliminate the tail probability by an algebraic identity.

## 4. Why Substituting (0.1) into the Profile Lower Bound Does Not Yield a Contradiction

Let `B=R_\varepsilon(f^k)`. Substituting the hard-budget algorithm into the definition of the profile, for any `t>0` we have
\[
kK_f(t)=K_{f^k}(t)\le tB+c_\varepsilon,
\qquad c_\varepsilon:=-\ln(1-\varepsilon).
\tag{4.1}
\]
At `t=\tau_f(\eta)`, `K_f(\tau)\ge(1-\eta)a\tau`, so
\[
k(1-\eta)a\tau\le \tau R_\varepsilon(f^k)+c_\varepsilon.
\tag{4.2}
\]
If `R_\varepsilon(f^k)=(1-\theta_n)ka`, then (4.2) gives
\[
(\theta_n-\eta)\,ka\tau\le c_\varepsilon
\quad\text{ (when }\theta_n>\eta\text{)}.
\tag{4.3}
\]
The key point is that `(0.1)` guarantees only that, for **every fixed** `\theta>0`, eventually `\theta_n<\theta`, but it does not allow taking `\theta_n\to0` and passing to the limit jointly with `n`. Fixing `\eta` and setting `\theta_n=2\eta` yields only a constant bound of the form `ka\tau\le c_\varepsilon/\eta`, and cannot rule out `ka\tau` stabilizing at a larger constant. That is, (4.2) imposes a constraint for every fixed saving proportion `\theta>\eta`, but as `\theta\downarrow\eta`, the right-hand side `c_\varepsilon/(\theta-\eta)` of all these constraints diverges; this is precisely the quantitative version of the observation in `reports/direct-sum-review.md` that “a necessary condition cannot be inferred from a one-sided lower bound”.

If instead of using the supremum over `\tau(\eta)` one fixes a single `t`, there is an additional loss from the possibility that `K_f(t)/t` continues to decrease after `\tau`; but even taking the strict inequality from (1.4), (4.3) still yields only a constant bound. To upgrade it to `\to\infty`, one must additionally prove that when `ka\tau=O(1)` there exists a batch algorithm with hard budget strictly smaller than `ka`, or prove that (0.1) cannot occur; the former is precisely the missing tail-probability input, while for the latter no argument independent of a concentration condition has yet been found for general query tasks.

## 5. Attempts at a Counterexample and a Sharp Model Obstacle

Think of an optimal zero-error strategy as a nonnegative query-count random variable `Q`, given only `\mathbb E Q=a` and `\operatorname{Var}Q=V`. By Lemma 1,
\[
\frac{K(t)}t\le a-2tV+o(tV).
\]
If one takes `V\asymp ka^2` with `k` the batch size, then at `t\asymp1/(ka)` the relative deficit of the profile has already reached constant order, so `ka\tau(\eta)=O(1)` can occur; however, at this point the sum of query counts over `\sqrt k` copies still has standard deviation `\Theta(ka)`, and the Chebyshev hard budget can yield only a constant multiple of `ka+\Theta(ka)=O(ka)`, which usually cannot give `(1+o)ka`. This phenomenon by itself **is not a counterexample**: it says only that when concentration fails, (0.1) is very likely to turn into `R/(ka)>1` rather than continue to approach 1.

To turn it into a genuine counterexample, one must further design a task that “eliminates the large-variance tail when a fixed error is allowed, while saving only `o(ka)` in the hard budget”, and at the same time make `K_f(t)/t` already lose a fixed proportion at `t\asymp1/(ka)`. No such task satisfying the query semantics and admitting exact computation of `R_\varepsilon(f^k)` has been constructed so far. The only remaining mechanisms that could yield a counterexample are:

- A batch algorithm exploits cross-block correlation to reduce the tail, but the single-block `K_f` cannot see that correlation;
- A low-error strategy is cheap on each input only with very small probability; the Laplace weight amplifies this because the exponent `t` is small, yet it does not contribute a constant proportion to the hard budget.

The first belongs to the same unresolved mechanism as non-product upper bounds for general query direct sums; the second requires the strategy's error over multiple blocks to grow linearly in the union at least, and a cheap probability capable of keeping the fixed error under control again returns to the `kK(t)` constraint of Section 3.1. Thus, under the present definitions, neither a counterexample nor an unconditional proof has been obtained.

## 6. The Weakest Provable Formulation Available for Delivery

Under the currently verifiable arguments, it is advisable to use one of the following two statements rather than writing the unconditional (0.1)⇒(0.2):

**Version A (second-moment concentration).** If `k_n\to\infty`, `a(f_n)>0`, and
\[
\frac{v(f_n)}{a(f_n)^2k_n}\longrightarrow0,
\]
then (0.2) holds, and combining the profile lower bound in `general-case.md` with the Chebyshev upper bound gives (0.1).

**Version B (weakest profile-only condition).** If `k_n a(f_n)\to\infty` and
\[
\frac{\rho_{f_n}(1/(2a_n))}{k_n}\longrightarrow0,
\qquad
\rho_f(\delta):=\sup_{0<t\le\delta}\frac{a(f)-K_f(t)/t}{a(f)^2t},
\]
then (0.2) holds; if, in addition, there is hard-quantile concentration of the zero-error strategy, then (0.1) follows.

The unconditional implication (0.1)⇒(0.2) remains an open problem. In particular, it cannot be deduced from the profile lower bound in `general-case.md` or from (4.2) alone; proving that “without a concentration condition, (0.1) still forces `ka\tau\to\infty`” would require a new argument beyond the current `K_f` inversion, or a counterexample that explicitly exploits cross-block or very-low-probability cheap strategies.
