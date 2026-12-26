# Parameterized hybrid bound at the exact scale and manuscript review

**The manuscript below is archived only.** The parameterized upper bound has been fixed; see [§5.1 of the main manuscript](../../paper/manuscript.pdf). For general relations the logarithm cannot be removed; see Section 4 of the main manuscript.

Section 2 of the manuscript misapplied the chord inequality to concave functions. For 0≤t≤1, we actually have 1−(1−ε)^t≥tε. Set D=a−b(δ_k), H=max{1,D√k/a}, η=ε/(2H), d=1−(1−ε+η)^(1/k). Mixing the zero-error strategy with the δ_k strategy gives k[b(d)−b(δ_k)]≤kD(1−d/δ_k)≤kDη/[ε(1−ε)]≤a√k/[2(1−ε)]. Then apply Lemma 2 of the main manuscript.

D=o(a) does not necessarily change the order; for example, when D/a is 1/ln k, ln H is still of the same order as ln k. The two-point variables in Section 4 of the manuscript satisfy the mean condition, but this does not justify concluding that they satisfy the same restart exponential-moment constraint. The paper does not use this argument.

## Below is the pre-review draft

# Exact \(\delta_k\) scale: sufficient region for removing the logarithm and parameterized hybrid bound

Date: 2026-12-24. Continues `finite-batch-sharpness.md`. This note discusses only the exact single-block error scale for general finite total relations
\[
\delta_k:=1-(1-\varepsilon)^{1/k},\qquad 0<\varepsilon<1,
\]
and whether one can improve
\[
R_\varepsilon(f^k)\le k b_f(\delta_k)+O_\varepsilon\!\bigl(a(f)\sqrt{k\log k}\bigr)
\tag{1}
\]
to \(O_\varepsilon(a(f)\sqrt{k})\). The conclusion has two parts: an explicit bound strictly stronger than (1), and a precise characterization of a sufficient region where the logarithmic factor disappears; unconditional removal in the general case remains open, and this note does not state it as a theorem.

## 0. Summary of Results

Write
\[
a:=a(f),\qquad b:=b_f(\delta_k),\qquad
\Delta:=a-b\ge0,\qquad
X:=\frac{\Delta\sqrt{k}}a .
\tag{2}
\]
There exist an absolute constant \(C_0>0\) and \(k_0(\varepsilon)\) depending only on \(\varepsilon\) such that every finite total relation \(f\) and every \(k\ge k_0(\varepsilon)\) satisfy
\[
\boxed{
R_\varepsilon(f^k)
\le
\left\lceil
k b+c_\varepsilon a\sqrt{k}
\Bigl(1+\sqrt{\,1+\log^+(X/\varepsilon)\,}\Bigr)
\right\rceil ,
}
\tag{3}
\]
where \(\log^+y:=\max\{0,\log y\}\), and \(c_\varepsilon\) depends only on \(\varepsilon\). Equation (3) immediately yields two corollaries.

1. **Log-free region.** If
   \[
   a-b_f(\delta_k)\le \frac{a}{\sqrt{k}},
   \qquad\text{i.e. }X\le1,
   \tag{4}
   \]
   then
   \[
   \boxed{
   R_\varepsilon(f^k)\le k b_f(\delta_k)+C_\varepsilon a\sqrt{k}.
   }
   \tag{5}
   \]
   In particular, for every fixed finite task \(f\), (5) holds for sufficiently large \(k\); more generally, it holds whenever the relative slope of the single-block error at zero does not diverge faster than \(k^{1/2}\) with the task.

2. **Parameterized improvement.** In the general case \(\Delta\le a\) gives \(X\le\sqrt{k}\), so (3) recovers
   \[
   R_\varepsilon(f^k)
   \le k b_f(\delta_k)+O_\varepsilon\!\bigl(a\sqrt{k\log k}\bigr),
   \tag{6}
   \]
   but replaces the old fixed-coefficient width by
   \[
   \log\frac{\Delta\sqrt{k}}a\le\frac12\log k.
   \tag{7}
   \]
   Thus (3) is strictly stronger when \(\Delta=o(a)\), and completely removes the logarithm when \(\Delta\lesssim a/\sqrt{k}\).

A complete proof follows. We end by explaining why the existing "mean plus geometric restart" mechanism cannot directly remove the logarithm in the region \(X\gg1\), and by giving a strict obstruction involving only abstract cost distributions; this note does not claim that the abstract obstruction is realized by any query task, and therefore does not conclude negatively on the general removal problem.

---

## 1. Mixing zero-error blocks and error blocks

Fix \(0\le\rho\le1\). Let \(r\le(1-\rho)k\) be the number of error blocks, with the remaining \(n=k-r\ge\rho k\) blocks using the zero-error strategy; take
\[
r:=\lfloor(1-\rho)k\rfloor,\qquad n:=k-r\ge\rho k .
\tag{8}
\]
On error blocks run the strategy attaining \(b_f(\delta_k)\), and on zero-error blocks run the zero-error strategy attaining \(a\). Let the expected costs of the two strategies be \(b\) and \(a\), respectively, and write \(b_i\le a\) uniformly for the expected cost of the \(i\)-th block.

Use the geometric truncation plus zero-error renewal of Section 3.1 of `finite-batch-sharpness.md`: first run one attempt of the target strategy, aborting before each query with probability \(1-e^{-s}\); if aborted, repeatedly restart the zero-error strategy until one zero-error attempt completes. Then the final error rate of an error block is at most \(\delta_k\), and zero-error blocks introduce no new error. Let \(Y_i\) be the total cost of the \(i\)-th block. The telescoping computation in equation (3.4) of that note gives, term by term,
\[
\mathbb E[e^{sY_i}\mid x_i]
\le \exp\!\left(\frac{s b_i}{1-sa}\right),
\qquad 0\le s<\frac1a .
\tag{9}
\]
The blocks' random coins are independent, so for any fixed full input group,
\[
\mathbb E e^{s\sum_iY_i}
\le \exp\!\left(\frac{s B_0}{1-sa}\right),
\qquad
B_0:=rb+na\le kb+k\rho\Delta+O(\Delta),
\tag{10}
\]
where the last term is at most \(a\) and can be absorbed into \(O_\varepsilon(a\sqrt{k})\) in all bounds below.

## 2. Budget tail bound

Let
\[
\eta:=\varepsilon\rho
\tag{11}
\]
be the error probability reserved for budget truncation, write \(L:=\log(1/\eta)\), and assume \(k\ge4L\). Take
\[
s:=\frac{\sqrt L}{a\sqrt{k}},
\tag{12}
\]
then \(sa=\sqrt{L/k}\le1/2\). Take
\[
B:=B_0+3a\sqrt{kL}.
\tag{13}
\]
By (10) and the Chernoff bound,
\[
\begin{aligned}
\Pr\!\left(\sum_iY_i>B\right)
&\le
\exp\!\left(
\frac{sB_0}{1-sa}-sB_0-3L
\right)\\
&=
\exp\!\left(
\frac{s^2aB_0}{1-sa}-3L
\right)
\le e^{2s^2a B_0-3L}.
\end{aligned}
\tag{14}
\]
Since \(B_0\le ka\) and \(s^2a\cdot ka=k s^2a^2=L\), the above is at most
\[
e^{2L-3L}=e^{-L}=\eta.
\tag{15}
\]
Hence after truncating the total cost at \(B\), the truncation failure probability is at most \(\eta=\varepsilon\rho\).

When not truncated, an error event can only come from the target strategy erring by itself in an error block. Independence across blocks gives
\[
\Pr(\text{at least one error block errs})
\le 1-(1-\delta_k)^r
\le 1-(1-\delta_k)^{(1-\rho)k}.
\tag{16}
\]
Substituting \((1-\delta_k)^k=1-\varepsilon\) and using \(1-(1-\varepsilon)^t\le t\varepsilon\) (\(0\le t\le1\), by concavity), we get
\[
1-(1-\delta_k)^{(1-\rho)k}
=1-(1-\varepsilon)^{1-\rho}
\le(1-\rho)\varepsilon.
\tag{17}
\]
Adding the truncation probability, the total error rate is at most
\[
(1-\rho)\varepsilon+\rho\varepsilon=\varepsilon.
\tag{18}
\]
Rounding up the budget in (13) yields: as long as \(k\ge4\log(1/(\varepsilon\rho))\),
\[
\boxed{
R_\varepsilon(f^k)
\le
\left\lceil
kb+k\rho\Delta+O(a)+3a\sqrt{\,k\log\frac1{\varepsilon\rho}\,}
\right\rceil .
}
\tag{19}
\]
Here the constants are completely explicit; \(O(a)\) comes from rounding in (8).

---

## 3. Optimizing over \(\rho\)

Let \(X=\Delta\sqrt{k}/a\). We consider three cases.

### 3.1 \(X=0\)

Here take \(\rho=1\) directly: all blocks run with zero error, all of \(\varepsilon\) is reserved for truncation, and the truncation formula gives
\[
R_\varepsilon(f^k)\le ka+3a\sqrt{k\log(1/\varepsilon)}+O(a)
=kb+O_\varepsilon(a\sqrt{k}).
\]

### 3.2 \(0<X\le1\)

Still take \(\rho=1\). By (19) and \(k\Delta=k\cdot Xa/\sqrt{k}=Xa\sqrt{k}\),
\[
R_\varepsilon(f^k)
\le kb+Xa\sqrt{k}+3a\sqrt{k\log(1/\varepsilon)}+O(a)
\le kb+O_\varepsilon(a\sqrt{k}).
\tag{20}
\]
This proves (5). Note that condition (4) is not the necessary form of "\(f\) fixed"; for fixed \(f\), \(b_f(\delta)\) has only a finite one-sided slope at zero, so
\[
a-b_f(\delta_k)=O_f(\delta_k)=O_f(1/k),
\tag{21}
\]
so sufficiently large \(k\) automatically satisfies (4). For a fixed task, this gives a direct \(\sqrt{k}\) bound independent of any tree-depth or variance estimate.

### 3.3 \(X>1\)

Take
\[
\rho:=\frac1X=\frac{a}{\Delta\sqrt{k}}\in(0,1).
\tag{22}
\]
Then
\[
k\rho\Delta=a\sqrt{k},
\qquad
\frac1{\varepsilon\rho}=\frac{X}{\varepsilon}\le\frac{\sqrt{k}}{\varepsilon},
\tag{23}
\]
The latter inequality uses \(\Delta\le a\), i.e. \(X\le\sqrt{k}\). Therefore
\[
\log\frac1{\varepsilon\rho}
\le \frac12\log k+\log\frac1\varepsilon .
\tag{24}
\]
Substituting into (19) gives
\[
R_\varepsilon(f^k)
\le
kb+a\sqrt{k}
+3a\sqrt{k\left(\frac12\log k+\log\frac1\varepsilon\right)}
+O(a),
\tag{25}
\]
This is a weaker but more transparent form of (3). Written in terms of \(X\), it is (3). It also shows that the worst-case \(\sqrt{\log k}\) arises only from the extreme region where \(\Delta\) is of the same order as \(a\); when the cost saving from error is \(o(a)\), the logarithmic term shrinks to \(\sqrt{\log(a/\Delta)}\).

The above uses neither an upper bound on the zero-error tree depth nor the variance of any zero-error path as a uniform control quantity.

---

## 4. Why the existing proof cannot reduce the general case to \(\sqrt{k}\)

The source of the logarithmic factor can be described precisely as follows. To reserve budget-truncation failure probability \(\eta\) within the target total error \(\varepsilon\), one must tighten the base error from \(\varepsilon\) to about \(\varepsilon(1-\rho)\) and pay expected cost
\[
k\rho\Delta
\tag{26}
\]
(or, without a mixed-block interpretation, pay the equivalent convexity error slack). On the other hand, geometric restart gives only the exponential moment bound (9), whose small-\(s\) expansion corresponds to the variance proxy \(O(a b_i)\). Applying Chernoff to the sum can only give failure probability \(e^{-L}\) at \(3a\sqrt{kL}\) above the mean. Setting \(L=\log(1/\eta)\), we necessarily get \(\sqrt{k\log(1/\eta)}\) when \(\eta=o(1)\). To spend only \(O(a\sqrt{k})\) budget in the worst case \(\Delta\asymp a\), one must set \(\eta\gtrsim1/\sqrt{k}\) so that the error-slack cost \(k\rho\Delta\) stays \(O(a\sqrt{k})\); substituting back recovers \(\sqrt{k\log k}\).

This is not an artifact of a suboptimal choice of \(\rho\). Below we give a strict obstruction driven only by nonnegative independent costs and first moments, showing that any truncation argument using only "mean \(a\)" and the above scaled exponential moment cannot guarantee \(\sqrt{k}\).

**Abstract cost obstruction.** Fix \(a>0\) and set
\[
p:=k^{-1/2},\qquad D:=a\sqrt{k},
\]
and take i.i.d. variables \(X_1,\dots,X_k\):
\[
\Pr(X_i=D)=p,\qquad \Pr(X_i=0)=1-p.
\tag{27}
\]
Then \(\mathbb E X_i=a\), but \(N:=\sum_iX_i/D\sim\operatorname{Bin}(k,1/\sqrt{k})\). Its mean is \(\sqrt{k}\), its standard deviation is \(\Theta(k^{1/4})\), and
\[
\Pr\!\left(\sum_iX_i>ka+C a\sqrt{k}\right)
=\Pr\!\left(N>\sqrt{k}+C\right)
\longrightarrow \Pr\!\left(Z_C\ge0\right)>0,
\tag{28}
\]
where
\[
Z_C\sim\mathcal N\!\left(0,1\right)+C
\]
has a tail that does not tend to zero for fixed \(C\). If we further require this overflow probability to be at most \(1/\sqrt{k}\), the binomial tail bound gives the required excess over the mean as at least
\[
a\sqrt{k}\cdot k^{1/4}\sqrt{\log k}
=a\,k^{3/4}\sqrt{\log k},
\tag{29}
\]
which is far larger than \(a\sqrt{k}\). In particular, from \(\mathbb E X_i\le a\) alone, it is impossible to push the overflow probability down to \(O(1/\sqrt{k})\) at budget \(ka+O(a\sqrt{k})\).

This obstruction only rules out the log-removal route that uses "first moments plus a generic exponential moment"; it is not a lower-bound counterexample for a finite query task. To upgrade it to a counterexample to (5), one must also prove that the \(\delta_k\)-error strategy of some finite total relation is forced, in the necessary sense, to realize a two-point cost distribution like (27). The `Search_N` family given in the repository has no such distribution: its uniform permutation cost has variance only \(O(a^2)\), and for fixed \(N\) the saving from error is \(O(N\delta^2)=o(N/k)\), which falls exactly in the log-free region (4) of this note. The pointer function family only proves a superlinear separation between constant error and zero error, and has not yet controlled the optimal cost distribution at the exact \(\delta_k\).

Thus the current rigorous status is:

- If \(a-b_f(\delta_k)\le a/\sqrt{k}\), \(\sqrt{\log k}\) is completely removed and the bound is \(O_\varepsilon(a\sqrt{k})\);
- The transition region gives \(\sqrt{k\log(\Delta\sqrt{k}/a)}\);
- Only the extreme region \(\Delta\sqrt{k}/a\to\infty\) retains the original \(\sqrt{k\log k}\)-order bound. Removing it completely requires using the structure of the query task to exclude the abstract two-point obstruction, or coupling budget overruns with the block's own error events so that the global overrun probability no longer needs to tend to zero.

Before obtaining either of the above new mechanisms or a verifiable query counterexample, one should not claim a log-free \(\sqrt{k}\) upper bound for general finite total relations.

---

## 5. Item-by-item self-check

1. \(\Delta=a-b\ge0\): this follows because a zero-error strategy is also a \(\delta_k\)-error strategy, and the optimal expected cost does not increase when a larger error is allowed.
2. Total error of mixed blocks: (17) uses \((1-\varepsilon)^{1-\rho}\ge1-(1-\rho)\varepsilon\), which is the correct direction; budget truncation is counted separately as \(\rho\varepsilon\), totaling at most \(\varepsilon\).
3. Truncation parameter is valid: it requires \(sa\le1/2\), i.e. \(k\ge4L\). When \(\rho\ge1/\sqrt{k}\), \(L\le\tfrac12\log k+\log(1/\varepsilon)\), so this holds automatically for sufficiently large \(k\); small \(k\) are absorbed into \(k_0(\varepsilon)\).
4. Exponential moment of zero-error fallback: (3.4) of that note is used block by block, without assuming zero-error variance or maximum tree depth.
5. Rounding: \(r=\lfloor(1-\rho)k\rfloor\) adds at most one zero-error block, paying at most \(\Delta\le a\) extra cost, which changes no leading order.
6. Correctness of the condition: when \(X\le1\), \(k\Delta\le a\sqrt{k}\); for fixed \(f\), this follows directly from \(b_f(\delta)=a-O_f(\delta)\).
7. General recovery: \(X\le\sqrt{k}\), so the logarithm in (25) is no worse than \(\tfrac12\log k+\log(1/\varepsilon)\), consistent with the known \(\sqrt{k\log k}\) bound.
8. No overclaim: the abstract obstruction (27) is not claimed to be a query-task counterexample, so "the general case is open" is not written as "disproved".