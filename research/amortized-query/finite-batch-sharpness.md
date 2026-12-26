# Same-scale bounds for finite-batch hard budgets and \(b(\delta)\): square-root rate and its tightness

Reviewed version. Throughout, log denotes the natural logarithm. The Search in Section 5 is first restricted to singleton inputs and then extended to nonempty sets. This continues the review at the top of `growing-batches.md` and `growing-necessity.md`. This note does not revive the already refuted route "single-copy zero-error variance implies necessity"; instead, it addresses two finite-batch questions that were previously not closed:

1. Near where the single-copy error parameter \(\delta\) and the batch total error \(\varepsilon\) share the same \(1/k\) scale, can the hard budget be written as \(k b_f(\delta)\) plus a uniform \(O(\sqrt{k}a)\);
2. Can this square-root additive term be improved in general to \(o(\sqrt{k}a)\), or is there a strict counterexample?

Let \(f\) be an arbitrary finite total relation, \(a=a(f)\), \(b_f(\delta)\) the worst-case expected query cost with per-input error at most \(\delta\), and \(R_\varepsilon(f^k)\) the per-path hard budget for \(k\) independent instances, requiring per-group error at most \(\varepsilon\) over the whole input group. Always assume \(a>0\). Write
\[
c_\varepsilon:=-\ln(1-\varepsilon),\qquad
\delta_{\alpha,k}:=1-(1-\alpha\varepsilon)^{1/k}\quad(0<\alpha<1),
\]
and in particular write \(\delta_k:=\delta_{1,k}=1-(1-\varepsilon)^{1/k}\).

## 0. Summary of Results

**Theorem A (Same error scale with fixed proportions, square-root upper bound).** For any finite total relation \(f\), \(k\ge1\), \(0<\varepsilon<1\), and \(0<\alpha<1\), set \(\beta=(1-\alpha)\varepsilon\). Then
\[
\boxed{
R_\varepsilon(f^k)\le
\left\lceil
k b_f(\delta_{\alpha,k})
+2\sqrt{\frac{2}{\beta}\ln\frac{2}{\beta}}\;a(f)\sqrt{k}
\right\rceil .
}
\tag{0.1}
\]
The constant depends only on \(\varepsilon,\alpha\), not on \(f,k\); if \(b_f(\delta_{\alpha,k})=0\), the right-hand side may also be taken directly as \(0\).

**Theorem B (Exact \(\delta_k\) scale, with a logarithmic upper bound).** There exists \(k_0(\varepsilon)\) depending only on \(\varepsilon\) such that all finite \(f\) and \(k\ge k_0(\varepsilon)\) satisfy
\[
\boxed{
R_\varepsilon(f^k)\le
\left\lceil
k b_f(\delta_k)
+\left(\frac{2}{\varepsilon(1-\varepsilon)}+\frac3{\sqrt2}\right)
a(f)\sqrt{k\log k}
\right\rceil .
}
\tag{0.2}
\]
Hence, at the exact \(\delta_k\) scale, an additive error of \(O_\varepsilon(a\sqrt{k\log k})\) is at least achievable; the subsequent [Section 4 of the paper](../../paper/manuscript.pdf) proves that this factor cannot be removed for general relations.

**Theorem C (Universal lower bound and two-sided sandwich).** For every \(0<u<1\),
\[
R_\varepsilon(f^k)\ge
\sup_{0<u<1}\left\{
\frac{ka}{u}K_f(u/a)-\frac{a c_\varepsilon}{u},
\;k b_f(u)-\frac{a c_\varepsilon}{u}
\right\}.
\tag{0.3}
\]
Together with (0.1) and (0.2), it forms an explicit two-sided bound for all finite tasks.

**Theorem D (Strict tightness of the square-root rate).** For fixed \(N\ge3\), consider the hidden-element search task \(Search_N\). Let its zero-error worst-case expected cost be \(a_N\). For any fixed \(0<\varepsilon<1/2\), there exists a constant \(\gamma_\varepsilon>0\) depending only on \(\varepsilon\) such that all sufficiently large \(k\) satisfy
\[
R_\varepsilon(Search_N^k)\ge k a_N+\gamma_\varepsilon N\sqrt{k}.
\tag{0.4}
\]
Meanwhile, the zero-error random permutation gives
\[
R_\varepsilon(Search_N^k)\le k a_N+\frac{N}{\sqrt{\varepsilon}}\sqrt{k}+1.
\tag{0.5}
\]
Hence
\[
R_\varepsilon(Search_N^k)-k a_N=\Theta_\varepsilon(N\sqrt{k}).
\tag{0.6}
\]
Also, since \(b_f(\delta)\le a(f)\) for every \(\delta\in[0,1]\),
\[
\boxed{
R_\varepsilon(Search_N^k)-k b_{Search_N}(\delta)
\ge \gamma_\varepsilon N\sqrt{k}
\quad\text{for all }\delta\in[0,1].
}
\tag{0.7}
\]
In particular, even if the error scale is allowed to be chosen freely per task, there is no universal upper bound depending only on \(\varepsilon\) of the form
\[
R_\varepsilon(f^k)\le k b_f(\delta)+o\bigl(\sqrt{k}\,a(f)\bigr).
\]
The square-root additive rate is tight. If \(N\) is also allowed to vary as \(N_k\to\infty\), then (0.7) further yields a strict counterexample beating \(\sqrt{k}\) by any slowly growing factor.

---

## 1. Elementary facts: monotonicity, convexity, and error slack of \(b_f\)

For any \(0\le d\le\delta<1\), we have
\[
b_f(\delta)\le b_f(d)\le a.
\tag{1.1}
\]
The second inequality holds because a zero-error strategy is also a \(\delta\)-error strategy; the first comes from the feasible region expanding as the error bound is relaxed.

Fix an input \(x\) and take two mixed strategies with per-input errors \(d,\delta\) and expected costs \(B_d,B_\delta\), respectively. Mixing them with any probability still holds pointwise at \(x\), so \(b_f\) is nonincreasing and convex on \([0,1)\), with \(b_f(0)=a\). Thus for \(0<d<\delta<1\), convexity gives
\[
\frac{b_f(\delta)-b_f(d)}{\delta-d}\ge
\lim_{t\downarrow0}\frac{b_f(d)-b_f(t)}{d-t}
\ge -\frac{a-b_f(d)}d\ge -\frac ad.
\]
Rearranging gives
\[
\boxed{
b_f(d)\le b_f(\delta)+\frac{a}{d}(\delta-d).
}
\tag{1.2}
\]
Equivalently, tightening the error from \(\delta\) to \(d\) increases the cost by at most \(a(\delta-d)/d\). This is exactly the key to controlling the cost of error slack in Theorem B.

---

## 2. Square-root upper bound near the same error scale: Theorem A

Fix \(0<\delta<1\) and write \(b=b_f(\delta)\). First assume \(b>0\), replacing \(b\) by an approximate strategy with any \(b+o(1)\) when needed and finally letting the remainder tend to zero. Take a strategy \(A\) with error at most \(\delta\) on every input and expected query count at most \(b\).

On each block, perform the following steps independently.

1. Run strategy \(A\), aborting independently before each query with probability \(1-e^{-t}\); the parameter \(t>0\) is chosen later.
2. If \(A\) completes before being aborted, output its answer; if it is aborted, run a zero-error strategy from scratch with fresh independent coins and output its result.

Let \(Q\) be the number of queries \(A\) would have used, and \(X\le Q\) the number of queries in the first stage. Given \(Q=q\),
\[
\Pr(X\ge j\mid Q=q)=e^{-tj},\qquad 1\le j\le q,
\]
so the telescoping sum gives
\[
\mathbb E[e^{tX}\mid Q=q]
=1+\sum_{j=1}^q e^{t(j-1)}(e^t-1)e^{-tj}
=1+q(1-e^{-t}).
\tag{2.1}
\]
Thus, per input,
\[
\mathbb E e^{tX}\le e^{tb}.
\tag{2.2}
\]
Let \(R\) be the indicator of whether a redo is triggered. When \(Q=q\),
\[
\Pr(R=1\mid Q=q)=1-e^{-tq}\le tq,
\]
so
\[
\mathbb E R\le tb.
\tag{2.3}
\]
The redo's zero-error strategy has worst-case expected cost at most \(a\).

Now execute independently on \(k\) blocks. The sum of the first-round totals is \(S=\sum_iX_i\), and the sum of redo costs is \(T=\sum_iR_iZ_i\). By (2.2) and the exponential Markov bound for independent variables, for any \(s>0\),
\[
\Pr(S>kb+s)\le e^{-ts}.
\tag{2.4}
\]
By (2.3) and the Markov bound, for any \(u>0\),
\[
\Pr(T>u)\le \frac{k t b a}{u}.
\tag{2.5}
\]
Let the budget-failure slack be \(\beta\in(0,1)\), and take in (2.4) and (2.5), respectively,
\[
s=\frac{\ln(2/\beta)}t,\qquad u=\frac{2k t b a}{\beta},
\]
this yields that the total cost exceeds
\[
kb+\frac{\ln(2/\beta)}t+\frac{2k t b a}{\beta}
\tag{2.6}
\]
with probability at most \(\beta\). Optimize the last two terms in (2.6) over \(t>0\); this minimizes \(A_0/t+D_0t\), whose minimum is
\[
2\sqrt{\frac{2kba}{\beta}\ln\frac2\beta}
\le 2\sqrt{\frac{2}{\beta}\ln\frac2\beta}\;a\sqrt{k}.
\tag{2.7}
\]
If \(b=0\), the first stage makes no queries, and we may simply take zero budget.

Finally, allocate the total error budget. Set \(\delta\) to
\[
\delta_{\alpha,k}=1-(1-\alpha\varepsilon)^{1/k},
\]
then on any fixed full input group, the probability of the first-round strategy erring in each block is at most \(\alpha\varepsilon\), and these events are driven by independent coins across blocks, so the probability of their union is at most
\[
1-(1-\delta_{\alpha,k})^k=\alpha\varepsilon.
\tag{2.8}
\]
Redo paths output zero-error answers, so the final error is still contained in the above union. Budget truncation adds at most \(\beta=(1-\alpha)\varepsilon\) to the error probability. Together they total at most
\[
\alpha\varepsilon+\beta=\varepsilon.
\]
Rounding up the budget in (2.6) yields (0.1) of Theorem A.

Note that the proof uses neither the variance of a single-block zero-error strategy nor any assumption that the optimal tree depth is controlled by parameters other than the task size; all constants depend only on the error parameters.

---

## 3. Exact \(\delta_k\) scale: Theorem B

Theorem A spent part of the total error budget to pay for budget overruns. If we insist on comparing at the exact
\[
\delta_k=1-(1-\varepsilon)^{1/k}
\]
then we must let the budget-overrun probability \(\eta\downarrow0\), while tightening the per-block error from \(\delta_k\) to \(\delta_{1-\eta/\varepsilon,k}\). Below we bound these two costs separately by \(O(a\sqrt{k\log k})\).

### 3.1 Geometric truncation and the zero-error renewal recovery

Fix \(0<\eta<\varepsilon/2\) and set
\[
d:=\delta_{1-\eta/\varepsilon,k}=1-(1-\varepsilon+\eta)^{1/k},
\qquad b:=b_f(d).
\tag{3.1}
\]
Take a parameter \(s>0\), and then let the truncation parameter also equal \(s\). On each block, perform:

1. Run one attempt of the \(d\)-error strategy \(A\); abort before each query with probability \(1-e^{-s}\).
2. If the attempt completes, output its answer. If it is aborted, enter the "zero-error renewal" loop: run a zero-error strategy with fresh independent coins, aborting before each query with the same probability \(1-e^{-s}\); if aborted, restart the zero-error strategy until some zero-error attempt completes, then output its result.

As long as \(sa<1\), each zero-error attempt completes with probability at least \(1-s\mathbb E Q\ge1-sa\), so the loop terminates almost surely.

Consider the query count \(X\) of any attempt. Given the original path length \(Q=q\), under the clock with parameter \(s\):

- If the attempt runs to completion, its probability is \(e^{-sq}\) and the exponential weight is \(e^{sq}\), whose product is exactly \(1\);
- If it is aborted, then for each \(0\le j\le q-1\), the probability of aborting exactly after completing \(j\) queries is \(e^{-sj}(1-e^{-s})\); the weight \(e^{sj}\) cancels, so the weighted total of the aborted part is
  \[
  (1-e^{-s})q\le sq.
  \tag{3.2}
  \]

Let \(V_Z\) be the total cost of one zero-error renewal loop, and write per input
\[
M_Z(s):=\mathbb E[e^{sV_Z}\mid x].
\]
Let h be the exponentially weighted total mass of the aborted part of one zero-error attempt; by (3.2), h≤sa<1. The weighted mass of the completed part is exactly 1. Grouping by the number of aborts before completion, fresh independent coins give
\[
M_Z(s)=\sum_{j=0}^\infty h^j=1/(1-h)<\infty.
\]
This also avoids directly rearranging potentially infinite moments. To ensure the truncated algorithm terminates on every path, we may merge retries that abort with zero queries by directly sampling a zero-error attempt conditioned on not aborting before the first query. Since a>0, a zero-error tree cannot output an answer with zero queries, so this conditioning does not depend on the input. Thus each retry consumes at least one query; when the budget is exhausted and a query is still required, output an arbitrary answer, and the distribution is the same as if empty retries were ignored.

By (3.2) and the fact that the expected cost of the zero-error strategy is at most \(a\),
\[
M_Z(s)\le 1+sa\,M_Z(s),
\qquad\text{hence}\qquad
M_Z(s)\le \frac1{1-sa}.
\tag{3.3}
\]
Let \(Y\) be the total cost of one block starting from one attempt of strategy \(A\) and, if necessary, followed by the zero-error renewal loop. Using (3.2) again, but with the expected cost \(b\le a\) of \(A\), we obtain
\[
\mathbb E[e^{sY}\mid x]
\le 1+\frac{s b}{1-sa}
\le \exp\!\left(\frac{s b}{1-sa}\right),
\qquad 0\le s<\frac1a .
\tag{3.4}
\]
The blocks are independent, so
\[
\mathbb E e^{s\sum_{i=1}^kY_i}
\le \exp\!\left(\frac{k s b}{1-sa}\right).
\tag{3.5}
\]

### 3.2 Budget tail probability

Write \(L:=\ln(1/\eta)\), and assume \(k\ge4L\). Set
\[
s=\frac{\sqrt L}{a\sqrt k},
\qquad
B_0:=kb+3a\sqrt{kL}.
\tag{3.6}
\]
Then \(sa=\sqrt{L/k}\le1/2\). By the Chernoff bound and (3.5),
\[
\begin{aligned}
\Pr\!\left(\sum_iY_i>B_0\right)
&\le
\exp\!\left(
\frac{k s b}{1-sa}-s(kb+3a\sqrt{kL})
\right)\\
&=
\exp\!\left(
\frac{k s b\cdot sa}{1-sa}-3L
\right).
\end{aligned}
\tag{3.7}
\]
From \(s=\sqrt L/(a\sqrt k)\) we get
\[
k s^2 a b=\frac{Lb}{a}.
\]
Also \(1-sa\ge1/2\), so the exponent in (3.7) is at most
\[
\frac{2Lb}{a}-3L\le -L,
\]
i.e.
\[
\Pr\!\left(\sum_iY_i>kb+3a\sqrt{k\log(1/\eta)}\right)\le\eta.
\tag{3.8}
\]
Truncate all paths at \(kb+3a\sqrt{k\log(1/\eta)}\); truncation itself is accounted for by the budget-failure probability above.

Now compute the error probability. If budget truncation is not triggered, the final answer can be wrong only when the first-round \(d\)-error strategy completes by itself and errs; the union probability across blocks is at most
\[
1-(1-d)^k=\varepsilon-\eta.
\tag{3.9}
\]
Adding the budget truncation probability \(\eta\), the total error is at most \(\varepsilon\). Hence as long as \(k\ge4\log(1/\eta)\),
\[
R_\varepsilon(f^k)
\le
\left\lceil
k b_f(\delta_{1-\eta/\varepsilon,k})
+3a\sqrt{k\log(1/\eta)}
\right\rceil.
\tag{3.10}
\]

### 3.3 Recovering the exact \(\delta_k\) via convexity

Take
\[
\eta=\sqrt{\frac{\log k}{k}} .
\tag{3.11}
\]
For sufficiently large \(k\), \(\eta\le\varepsilon/2\) and \(k\ge4\log(1/\eta)\). Let \(d=\delta_{1-\eta/\varepsilon,k}\). First,
\[
1-y^{1/k}\ge\frac{1-y}{k}\qquad(0<y<1),
\]
so from \(1-\varepsilon+\eta\le1-\varepsilon/2\) we get
\[
d\ge\frac{\varepsilon-\eta}{k}\ge\frac{\varepsilon}{2k}.
\tag{3.12}
\]
On the other hand,
\[
\delta_k-d
=(1-\varepsilon+\eta)^{1/k}-(1-\varepsilon)^{1/k}.
\]
The derivative of the function \(y\mapsto y^{1/k}\) on \(y\in[1-\varepsilon,1-\varepsilon+\eta]\) is at most \(1/[k(1-\varepsilon)]\), so
\[
\delta_k-d\le\frac{\eta}{k(1-\varepsilon)}.
\tag{3.13}
\]
Substituting (3.12), (3.13) into the convexity estimate (1.2) gives
\[
k\bigl[b_f(d)-b_f(\delta_k)\bigr]
\le
\frac{2k\eta}{\varepsilon(1-\varepsilon)}a
=
\frac{2}{\varepsilon(1-\varepsilon)}a\sqrt{k\log k}.
\tag{3.14}
\]
On the other hand, from \(\eta=\sqrt{(\log k)/k}\) we get
\[
\log(1/\eta)=\frac12(\log k-\log\log k)\le\frac12\log k,
\]
so the budget additive term in (3.10) is at most
\[
\frac3{\sqrt2}a\sqrt{k\log k}.
\tag{3.15}
\]
Combining (3.10), (3.14), and (3.15) yields (0.2) of Theorem B.

The logarithmic factor in Theorem B comes from the trade-off between "preserving the product-minimal error" and "driving the budget-overrun probability to zero"; it does not claim that this factor is optimal.

---

## 4. Universal profile lower bound and two-sided formulation

Write
\[
V_f(t):=\max_{p\in\Delta(\mathcal T)}
\min_x\mathbb E_{T\sim p}\!\left[
e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ valid}\}
\right],\qquad
K_f(t):=-\ln V_f(t).
\tag{4.1}
\]
The product-weight lemma gives the multiplicativity of the profile
\[
V_{f^k}(t)=V_f(t)^k,\qquad K_{f^k}(t)=kK_f(t).
\tag{4.2}
\]
If \(B=R_\varepsilon(f^k)\), take a batch strategy achieving budget \(B\) with error at most \(\varepsilon\). For every input group \(x^k\), its success probability is at least \(1-\varepsilon\), and every successful path has exponential weight at least \(e^{-tB}\), so
\[
V_{f^k}(t)\ge(1-\varepsilon)e^{-tB}.
\]
Taking negative logarithms gives
\[
K_{f^k}(t)=kK_f(t)\le tB+c_\varepsilon,
\tag{4.3}
\]
i.e. for every \(t>0\),
\[
R_\varepsilon(f^k)\ge\frac{kK_f(t)-c_\varepsilon}{t}.
\tag{4.4}
\]
Setting \(t=u/a\) yields the first lower bound in (0.3).

Now consider the second lower bound. Take a single-block distribution \(p\) attaining \(V_f(t)=e^{-K_f(t)}\). Run \(T\sim p\) once, aborting independently before each query with probability \(1-e^{-t}\) and outputting an arbitrary answer upon abort. The same telescoping computation as in Section 2 gives, for every \(x\), error probability at most \(1-V_f(t)\) and expected query count at most
\[
\frac{1-V_f(t)}{e^t-1}\le\frac{K_f(t)}t.
\]
Also, by the zero-error strategy and Jensen's inequality, \(K_f(t)\le at\). Setting \(t=u/a\), the error is at most \(1-e^{-u}<u\), so
\[
b_f(u)\le\frac{K_f(u/a)}{u/a}=\frac{a}{u}K_f(u/a).
\tag{4.5}
\]
Substituting into (4.4) yields the second lower bound in (0.3). Combining (0.3) with Theorems A and B gives an explicit two-sided bound for general finite relations.

It must be emphasized that when \(u=\Theta(1/k)\), \(ac_\varepsilon/u=\Theta(ka)\) in (0.3), so this universal lower bound alone cannot yield a \(\sqrt{k}\) gap at the \(\delta_k\) scale; it also provides no finer information than \(b(1/k)\). Section 5 explains that this is not a notational issue: one must use additional task structure or a new direct-sum lower bound.

---

## 5. The Search task gives strict tightness of the square-root rate

### 5.1 Single-copy parameters

Fix \(N\ge3\). Define \(Search_N\):

- the input is a hidden element \(x\in[N]\);
- a query asks about one position \(i\in[N]\) and answers whether \(x=i\);
- the output must equal \(x\).

First compute the optimal zero-error expected cost. Let \(q_T(x)\) be the number of queries of a deterministic zero-error tree on input \(x\). If the root first queries some candidate, the "yes" branch has 1 query; the "no" branch leaves \(N-1\) candidates, each paying 1 extra query. Hence the minimum total \(Q_N:=\min_T\sum_xq_T(x)\) satisfies
\[
Q_1=0,\qquad Q_N=N+Q_{N-1},
\]
thus
\[
Q_N=\frac{N(N+1)}2-1,
\qquad
a_N:=\frac{Q_N}{N}=\frac{N+1}{2}-\frac1N.
\tag{5.1}
\]
Any randomized strategy has at least one input attaining the above average, so \(a(Search_N)\ge a_N\). Querying a uniformly random permutation of positions in order, and inferring the last one as the answer if the first \(N-1\) positions all miss, attains \(a_N\) for every input. Hence
\[
a(Search_N)=a_N.
\tag{5.2}
\]

Let \(C_N\) be the single-block query count of this uniform permutation strategy. Its distribution is
\[
\Pr(C_N=t)=\frac1N\quad(1\le t\le N-2),
\qquad
\Pr(C_N=N-1)=\frac2N.
\tag{5.3}
\]
Direct summation yields
\[
\mathbb E C_N=a_N,
\qquad
\operatorname{Var}(C_N)
=\frac{N^2}{12}-\frac{13}{12}+\frac2N-\frac1{N^2}
=\Theta(N^2).
\tag{5.4}
\]
This last variance is used only to give a matching upper bound for Search; it does not carry any necessity derivation for general tasks.

### 5.2 Maximum number of correctly answered inputs for a hard-budget tree

Let a deterministic \(Search_N^k\) query tree use at most \(b\) queries. For a state \((r_1,\ldots,r_m;b)\), where the \(i\)-th coordinate has \(r_i\) candidates remaining, let \(F(r_1,\ldots,r_m;b)\) be the maximum number of input groups the tree can answer correctly in that state. The boundary conditions are
\[
F(\varnothing;b)=1,\qquad F(r_1,\ldots,r_m;0)=1,\qquad F(\ldots,1,\ldots;b)=F(\text{delete }1;b).
\tag{5.5}
\]
When \(b\ge1\) and \(r_i\ge2\), if the root queries a candidate of the \(i\)-th coordinate, the "yes" branch deletes that coordinate and the "no" branch decrements \(r_i\), so
\[
F(r_1,\ldots,r_m;b)
=\max_{i:r_i\ge2}
\left[
F(r_{-i};b-1)+F(r_i-1,r_{-i};b-1)
\right].
\tag{5.6}
\]

Now define \(q_r(t)\) by
\[
q_r(t)=
\begin{cases}
1,&1\le t\le r-2,\\
2,&t=r-1,
\end{cases}
\tag{5.7}
\]
and recursively define
\[
\mathcal S(r_1,\ldots,r_m;b)
=\mathbf 1_{\{b<r_1-1\}}
+\sum_{t=1}^{\min(r_1-1,b)}
q_{r_1}(t)\,\mathcal S(r_2,\ldots,r_m;b-t),
\tag{5.8}
\]
where \(\mathcal S(\varnothing;b)=1\), \(\mathcal S(\ldots;0)=1\), and a coordinate is deleted when its number of candidates drops to 1, i.e. \(\mathcal S(1,r_2,\ldots;b)=\mathcal S(r_2,\ldots;b)\). This formula corresponds to "fully processing the first coordinate first": if a hit requires \(t\) queries, there is one answer; if the first \(r_1-1\) queries all return no, the last can be inferred, so \(t=r_1-1\) has two answer sources; if the budget is less than \(r_1-1\), guess one answer and also guess one on the remaining coordinates, contributing 1.

Direct comparison of coefficients verifies that for all \(b\ge1,r_1\ge2\), we always have
\[
\begin{aligned}
\mathcal S(r_1,r_2,\ldots;b)
={}&\mathcal S(r_2,\ldots;b-1)\\
&+\mathcal S(r_1-1,r_2,\ldots;b-1).
\end{aligned}
\tag{5.9}
\]
Indeed, the first term on the right gives budget \(b-1\), and expanding the second term shifts \(u=t-1\); the coefficients become \(q_{r_1-1}(t-1)\), while \(q_{r_1}(t)=q_{r_1-1}(t-1)\) (both equal 2 at the endpoint), and the boundary term \(\mathbf 1_{\{b-1<r_1-2\}}\) also agrees with the left side. To apply (5.9) to any coordinate, we must also prove order invariance. Take ordinary generating functions in the budget b≥0. Let
\[
H_r=1+z+\cdots+z^{r-2},\quad P_r=\sum_{t=1}^{r-1}q_r(t)z^t,
\quad 1-P_r=(1-2z)H_r.
\]
The operation of adding a block given by (5.8) is G↦H_r+P_r G. After subtracting the common fixed point 1/(1−2z), this becomes multiplication by P_r. Hence the operations commute, and the generating function of the empty state is 1/(1−z). This proves that (5.9) holds for any first coordinate; combining with (5.6) and the boundary conditions, induction on the budget yields F=𝒮. In particular,
\[
\sum_{b\ge0}F(N,\ldots,N;b)z^b=
\frac{P_N^k}{1-z}+\frac{1-P_N^k}{1-2z}.
\]

### 5.3 Exact success probability for any budget

Let S be the sum of k independent C_N. Then the coefficient of the j-th term of P_N^k is N^k Pr(S=j). Also P_N(1/2)=1, so the coefficient of the b-th term of the second part is
\[
2^b-\sum_{j\le b}2^{b-j}N^k\Pr(S=j)
=N^k\sum_{j>b}2^{b-j}\Pr(S=j).
\]
The worst-case success probability of any randomized tree is at most the maximum uniform-average success probability F/N^k. Independently relabeling each block at random, running the sequential tree attaining F, and unpermuting the output attains it on every input group. Hence the optimal worst-case success probability is
\[
\boxed{p^*_{N,k}(b)=\mathbb E\,2^{-(S-b)_+}.}
\]
For the repository's version allowing arbitrary nonempty sets, the singleton restriction gives the upper bound. For the lower bound, use the sequentially ordered tree under a random permutation, completing a block upon the first 1 and inferring the last element if the first N−1 queries all return no. When the budget is exhausted, guess uniformly among the unqueried positions of the current block and guess uniformly in each unstarted block. This tree attains F in the singleton case, because each nonempty leaf answers exactly one input group correctly. Assign one true element to each block and use the same permutation as the version retaining only that element. Adding more true elements can only complete blocks earlier. When more positions are queried in the same block without a hit, the proportion of true elements among the remaining candidates only increases; if the block is already completed, the success probability is 1. Hence, conditioned on the permutation, the probability of guessing the whole group correctly does not decrease, and the exact formula also applies to the nonempty-set version.

### 5.4 Uniform second-order expansion

Let σ_N be the standard deviation given by (5.4). For N≥3, σ_N/N has a positive constant lower bound, because each term is positive and the limit is 1/√12. The standardized third absolute moment is uniformly bounded because |C_N−a_N|≤N. By the Berry–Esseen theorem, for any real y,
\[
\Pr(S\le y)=\Phi((y-ka_N)/(\sigma_N\sqrt k))+O(k^{-1/2})
\]
with a constant independent of N. Subtracting the distribution functions of two adjacent integers, the boundedness of the normal density gives a maximum point probability of O(1/√k). Hence the weighted tail beyond b in the exact formula is at most this maximum point probability times ∑_{j≥1}2^{-j}=1. Thus the difference between p* and the normal approximation above remains O(1/√k).

Taking the smallest integer budget achieving success probability 1−ε, comparing this budget with the previous integer, and using the positive lower bound of the standard normal density near a fixed quantile, we obtain, uniformly for fixed 0<ε<1 and all N≥3,
\[
\boxed{R_\varepsilon(Search_N^k)=ka_N+\sigma_N\Phi^{-1}(1-\varepsilon)\sqrt k+O_\varepsilon(N).}
\]
Replacing σ_N for fixed N directly by N/√12, as in the original manuscript, is invalid. In particular, for ε<1/2 the second-order term is positive, and σ_N/N has a uniform positive lower bound, yielding (0.4), where the positive constant is denoted γ_ε, distinct from −ln(1−ε). For ε=1/2 the second-order term vanishes, and for ε>1/2 it is negative. For N=2 the variance is zero, and only the exact formula of the previous section is used.

### 5.5 Corollary for single-block error

For the singleton version, the total cost of independent permutations has mean ka_N and variance at most kN², and the nonempty-set version's cost is stochastically dominated by it. Chebyshev truncation gives (0.5).

Finally, for any \(\delta\in[0,1]\), we of course have \(b_{Search_N}(\delta)\le a_N\). Hence
\[
R_\varepsilon(Search_N^k)-k b_{Search_N}(\delta)
\ge R_\varepsilon(Search_N^k)-k a_N
\ge \gamma_\varepsilon N\sqrt{k}.
\tag{5.19}
\]
This directly rules out any universal improvement of the form
\[
R_\varepsilon(f^k)\le k b_f(\delta)+o(\sqrt{k}\,a(f))
\tag{5.20}
\]
and this counterexample does not depend on the choice of \(\delta\). In other words, the square-root order in Theorem A is not a relaxation caused by the proof technique but a genuine, unimprovable rate.

---

## 6. Scope and open points

### 6.1 Scope

- Applies to total relations on any finite input set, allowing promises and multiple answers; the error is the worst-case probability per input (per full input group), and the cost is a per-path hard budget.
- The query model follows the repository's definition: each query reads one position in one component; adaptive interleaving across blocks is allowed. The proofs of Theorems A and B use only independent coins per block and zero-error fallback, and do not exclude interleaved algorithms.
- All additive constants are uniform over tasks \(f\) in the big-O notation and depend only on \(\varepsilon\), \(\alpha\), or fixed \(N\). They may deteriorate with the error parameters; this scale dependence is unavoidable.
- Theorem D is a Yao/tree-counting lower bound for the zero-error single copy; it does not use the refuted single-copy variance necessity, nor does it treat the variance of an effective strategy as an upper bound on \(V_f(t)\).
- Does not cover communication complexity, quantum queries, or distributional worst-case cost branches; the direct-sum quantifiers and error definitions differ in those models.

### 6.2 Open points

1. **Resolved positive order.** For general relations the logarithmic loss cannot be removed; see the [audit record](../../reports/log-penalty-audit.md).
2. **Single-valued Boolean functions.** The multi-answer construction does not settle the single-valued case.
3. **Lower bound relative to \(b_f(\delta_k)\) for general tasks.** The current universal lower bound (0.3) has an \(O(ka)\) deduction at \(u=\Theta(1/k)\). For \(Search_N\), tree counting recovers an \(\Omega(\sqrt{k}a)\) gap, but whether every finite total relation satisfies
   \[
   R_\varepsilon(f^k)\ge k b_f(\delta_k)-C_\varepsilon a\sqrt{k}
   \]
   is still unknown. If provable, it could be combined with Theorem B into a logarithmic-factor sandwich at the exact error scale; if not, a mechanism exploiting cross-block error correlations and not attributable to single-copy variance is needed.
4. **Constant optimality.** \(a,b\) control only the first-order cost; the coefficient of the square-root term is determined jointly by second-order quantities, tail shape, and cross-block scheduling. Section 5 characterizes the second-order coefficient for the search family, but the optimal coefficient for general \(f\) remains uncharacterized.
