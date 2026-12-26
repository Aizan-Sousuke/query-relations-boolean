# Archive of the Pre-Review Draft

The following is not an approved proof. The error allocation in equation (1.2) points in the wrong direction, the twelve-point mean argument for AND is invalid, and the review route in Section 4 lacks justification. Cite [Sections 3–5 of the audit record](boolean-audit.md) and [Propositions C and D of the English supplement](../../paper/boolean.pdf) instead. The original derivation is retained for reference only.

# Exact Error Scale for Single-Valued Total Boolean Functions: Two Regimes Where the Logarithm Can Be Removed and the Remaining Middle Regime

Date: 2026-12-24. This document considers only single-valued Boolean functions defined on the entire Boolean cube
\(f:\{0,1\}^n\to\{0,1\}\), and does not allow multiple outputs, relations, or promises. Write

\[
a_f=b_f(0),\qquad
\delta_k=1-(1-\varepsilon)^{1/k},\qquad
b=b_f(\delta_k),\qquad
\Delta=a_f-b\ge 0 .
\]

The question is whether, for every fixed \(0<\varepsilon<1\) and every total Boolean function \(f\), one has

\[
R_\varepsilon(f^k)\le k b_f(\delta_k)+O_\varepsilon\!\bigl(a_f\sqrt{k}\bigr),
\tag{0.1}
\]

or whether there exists a growing family of single-valued total Boolean functions for which the left-hand side minus the right-hand side is
\(\omega_\varepsilon(a_f\sqrt{k})\), and in particular \(\Omega_\varepsilon(a_f\sqrt{k\log k})\).

**Summary of conclusions.** This document establishes neither a universal affirmative nor a universal negative, but it rigorously reduces the problem to a testable middle regime:

1. If \(b_f(\delta_k)=O_\varepsilon(a_f/\sqrt{k})\), then threefold majority voting together with a constant-margin truncation directly gives (0.1).
2. If \(a_f-b_f(\delta_k)=O_\varepsilon(a_f/\sqrt{k})\), then mixed blocks with geometric restarts give (0.1). In particular, every fixed finite \(f\) and every growing family satisfying \(a_f-s(f)=o(a_f/\sqrt{k})\) lie in this regime, where \(s(f)\) is the maximum block sensitivity; \({\rm OR}_n\), \({\rm AND}_n\), parity, and its complement all belong to this class.
3. Any counterexample must lie in the middle regime
   \[
   b_f(\delta_k)=\omega\!\left(\frac{a_f}{\sqrt{k}}\right),
   \qquad
   a_f-b_f(\delta_k)=\omega\!\left(\frac{a_f}{\sqrt{k}}\right).
   \tag{0.2}
   \]
4. The two most natural single-valued versions of the multi-answer relation
   \[
   F_\oplus(x,y)={\rm Maj}_3(x)\oplus y_1,\qquad
   F_\wedge(x,y)={\rm Maj}_3(x)\wedge\neg y_1
   \]
   both fail decisively: their critical support has only \(12\) inputs, and tree counting forces
   \(b_f(\delta_k)=a_f-O(\delta_k a_f)\), so they automatically fall into the second positive regime and produce no logarithmic loss.
5. This failure is not a notational issue but a structural obstruction of single-valuedness: if a single coordinate that determines the output is missed, then at least one of the two opposite completions is wrong; therefore, "saving one query at per-input error \(1/k\)" cannot replace the \(n-1/n\) advantage of "choose a random legal index" in the multi-answer relation. To enter the middle regime, a Boolean function must have both a linearly growing critical support as in the multi-answer relation and an expensive zero-error review on erroneous branches; the existing balanced pointer function satisfies only the former, not the latter.

Below we give checkable proofs and the scope of the results.

---

## 1. Two Regimes Where the Logarithm Can Be Removed

### 1.1 A Parametric Mixed-Block Bound

Recall the mixing inequality from the original draft: for \(0<d\le \delta<1\),

\[
0\le b_f(d)-b_f(\delta)
   \le a_f\,\frac{\delta-d}{\delta}.
\tag{1.1}
\]

Fix \(0<\rho\le1\). On \(r=\lfloor(1-\rho)k\rfloor\) blocks use an error strategy achieving
\(b_f(\delta_k)\), and on the remaining \(\lceil\rho k\rceil\) blocks use a zero-error strategy.
Take the budget-truncation margin \(\eta:=\varepsilon\rho\), and let \(L=\ln(1/\eta)\). The argument of Lemma 2 of the original draft—geometric interruption followed by zero-error recovery—applies verbatim, with only the baseline expected cost changed from \(kb_f\) to
\(kb+k\rho\Delta\). Therefore, for sufficiently large \(k\) (\(k\ge4L\)),

\[
\boxed{
R_\varepsilon(f^k)
 \le
 \left\lceil
 kb+k\rho\Delta
 +3a_f\sqrt{k\ln\frac1{\varepsilon\rho}}
 +O(a_f)
 \right\rceil .
}
\tag{1.2}
\]

One detail is worth spelling out here. The probability that the batch of error blocks contains at least one error is at most

\[
1-(1-\delta_k)^{(1-\rho)k}
 =1-(1-\varepsilon)^{1-\rho}
 \le (1-\rho)\varepsilon ,
\]

so the remaining error margin is indeed \(\rho\varepsilon\), enough to pay for a budget truncation of probability at most
\(\eta=\varepsilon\rho\). The recovery blocks in the geometric restart are zero-error, so interruptions do not
change the final error rate. Rounding adds at most one zero-error block, costing only an extra \(O(a_f)\). Equation
(1.2) also holds for interleaved algorithms, since it allocates strategies only among blocks and does not restrict the execution order.

### 1.2 The Regime Near the Zero-Error Cost

If

\[
\Delta\le \frac{a_f}{\sqrt{k}},
\tag{1.3}
\]

then set \(\rho=1\) in (1.2). In this case \(L=\ln(1/\varepsilon)=O_\varepsilon(1)\), and

\[
k\Delta\le a_f\sqrt{k},
\]

so

\[
\boxed{
R_\varepsilon(f^k)
 \le k b_f(\delta_k)+O_\varepsilon\!\bigl(a_f\sqrt{k}\bigr).
}
\tag{1.4}
\]

This covers the fixed tasks of the original draft and the sensitivity-saturated families of Section 1.4 below. It strengthens the general
theorem by only one step, but that step is exactly the first regime in which the logarithm is completely removed.

### 1.3 The Regime of Very Cheap Error Strategies

Now suppose

\[
b=b_f(\delta_k)\le C_\varepsilon\,\frac{a_f}{\sqrt{k}}
\tag{1.5}
\]

(the constant can be fixed arbitrarily and absorbed into \(O_\varepsilon\)). Take three independent \(\delta_k\)-error strategies achieving \(b\),
and take the majority of the three Boolean answers. Since the output has only one bit, the error bound for majority voting
requires no condition beyond independence. For each input, the probability that all three are wrong or exactly two are wrong is at most

\[
3\delta_k^2+\delta_k^3\le 4\delta_k^2 .
\tag{1.6}
\]

Thus, without truncation within the batch, the total error rate is at most

\[
1-(1-4\delta_k^2)^k\le 4k\delta_k^2
 \le \frac{4c^2}{k},
 \qquad c:=-\ln(1-\varepsilon),
\tag{1.7}
\]

where we used \(1-e^{-x}\le x\) and
\(\delta_k=1-e^{-c/k}\le c/k\). For sufficiently large \(k\), the right-hand side of (1.7) is at most
\(\varepsilon/2\). Leave the entire remaining \(\varepsilon/2\) for budget truncation with the fixed constant parameter
\(\eta=\varepsilon/2\); Lemma 2 of the original draft gives an extra
\(O(a_f\sqrt{k\ln(2/\varepsilon)})=O_\varepsilon(a_f\sqrt{k})\). The baseline cost of threefold
voting is \(3kb\), so

\[
R_\varepsilon(f^k)
 \le 3kb+O_\varepsilon(a_f\sqrt{k})
 =kb+O_\varepsilon(a_f\sqrt{k}),
\tag{1.8}
\]

The last step is exactly (1.5). This gives the second regime in which the logarithm can be removed:

\[
\boxed{
b_f(\delta_k)\le C_\varepsilon\,\frac{a_f}{\sqrt{k}}
\quad\Longrightarrow\quad
R_\varepsilon(f^k)\le k b_f(\delta_k)+O_\varepsilon(a_f\sqrt{k}).
}
\tag{1.9}
\]

Threefold repetition suffices here because the target single-block error is already \(O(1/k)\); after squaring, the batch
error is only \(O(1/k)\), so there is no longer a need for \(O(\log k)\) repetitions to gain a constant margin. This is a substantial
difference between the exact error scale \(\delta_k\) and a constant error scale.

### 1.4 Growing Families Whose Maximum Sensitivity Is Close to the Zero-Error Cost

For an input \(x\), define the block sensitivity
\[
s_x(f)=|\{i:f(x\oplus e_i)\ne f(x)\}|,
\qquad s(f)=\max_x s_x(f).
\]
Fix an \(x^\ast\) attaining the maximum, write \(s=s(f)\), and denote by \(P\) the \(s\) sensitive coordinates of \(x^\ast\).

#### Lemma 1 (Sensitive coordinates must be queried with high probability)

For every \(0\le u<1/2\),

\[
\boxed{\qquad b_f(u)\ge s(f)(1-2u).\qquad}
\tag{1.10}
\]

**Proof.** View a randomized \(u\)-error algorithm as a distribution over deterministic trees. Fix a tree \(T\), and let
\(U_T\) be the number of coordinates in \(P\) that it misses along the path for \(x^\ast\).

If \(T(x^\ast)=f(x^\ast)\), then for every missed sensitive coordinate \(i\), the tree follows the same path on
\(x^\ast\oplus e_i\) and outputs the old value, hence errs on that neighbor. If
\(T(x^\ast)\ne f(x^\ast)\), then the tree errs on \(x^\ast\) itself and misses at most \(s\)
coordinates. Therefore

\[
\mathbb E[U_T]
 \le \sum_i \Pr\bigl[T\text{ at }x^\ast\oplus e_i\text{ errs}\bigr]
     + s\,\Pr[T\text{ at }x^\ast\text{ errs}]
 \le 2su .
\tag{1.11}
\]

Along \(x^\ast\), at least \(s-U_T\) coordinates in \(P\) are queried; taking expectations gives
\(\mathbb E[Q_T(x^\ast)]\ge s(1-2u)\), and taking the lower bound over the worst-case input completes the proof. \(\square\)

Hence

\[
\Delta=a_f-b_f(\delta_k)
 \le \bigl(a_f-s(f)\bigr)+2s(f)\delta_k
 \le \bigl(a_f-s(f)\bigr)+2a_f\delta_k .
\tag{1.12}
\]

Therefore, for any family varying with \(k\), as long as

\[
a_f-s(f)=o\!\left(\frac{a_f}{\sqrt{k}}\right),
\tag{1.13}
\]

for all sufficiently large \(k\) we have \(\Delta\le a_f/\sqrt{k}\), and hence (1.4) yields (0.1).
This is a genuine condition on infinitely growing families, not merely a restatement of "fixed \(f\)."

Typical examples:

- Parity and its complement: every nonempty coordinate is sensitive, so \(s=a=n\).
- \({\rm OR}_n\) and \({\rm AND}_n\): at the all-zero/all-one inputs, \(s=a=n\).
- More generally, any family satisfying \(a_f=s(f)+O(a_f/\sqrt{k})\). Note that for balanced thresholds,
  \(a_f\) is the expected position in a random permutation at which the last required certificate is found, which may be significantly larger than
  \(\max(t+1,n-t)=s(f)\), so this lemma does not claim to cover all symmetric functions; it covers only
  the exact instances of (1.13).

---

## 2. Why the Two Most Direct Single-Valued Versions Fail

The exclusion component of the original counterexample is a multi-answer relation: when \(y\) has weight \(1\), the legal output is any index other than
"the position of the 1." Let \(n=\lceil1/\delta_k\rceil\) and \(p=1-1/n\).
Returning a random index with zero queries fails with probability only \(1/n\) on weight-one inputs, and with probability \(0\) on other
inputs. This is precisely why it can save one query at single-block error \(O(1/k)\).

If only one Boolean answer is allowed, the most natural substitute is to combine the majority value \(M={\rm Maj}_3(x)\) with a
rare bit \(y_1\). Consider

\[
F_\oplus(x,y)=M(x)\oplus y_1,
\qquad
F_\wedge(x,y)=M(x)\wedge\neg y_1 .
\tag{2.1}
\]

Here \(y_1\) is viewed as the indicator of whether "the excluded position contains a 1"; under the weight-one hard distribution,
it equals 1 with probability only \(1/n\).

### Lemma 2 (Constant critical support forces error savings of order \(O(\delta a)\))

For \(F_\oplus\) and \(F_\wedge\),

\[
b_F(\delta)\ge (1-12\delta)a_F,
\qquad \delta<1/12.
\tag{2.2}
\]

More precisely, restrict the majority input to the six nonconstant 3-bit strings and let \(y_1\) be independent and uniform. Then
every deterministic zero-error tree on this twelve-point distribution has expected query cost at least \(m+1\), where
\(m=8/3\); while the collection of trees that err on at least one of the twelve points has total distribution mass at most
\(12\delta\).

**Proof.** The total error probability over the twelve points is at most \(\delta\), so the distribution mass \(\mu_{\rm bad}\)
of erroneous trees satisfies

\[
\mu_{\rm bad}\cdot 1
 \le \sum_{(x,y_1)}\Pr[\text{wrong}]
 \le 12\delta .
\tag{2.3}
\]

A zero-error tree must query \(y_1\), otherwise it cannot give two opposite
\(F\) values for the same \(x\). After querying \(y_1\), the output value on the corresponding branch determines \(M(x)\), so its
\(x\)-query part forms a zero-error majority tree on the six nonconstant strings, with expectation at least \(m=8/3\). Hence a good tree has expected cost at least
\(m+1\). The expected cost of a bad tree is nonnegative, so

\[
\mathbb E[Q]\ge (1-\mu_{\rm bad})(m+1)
 \ge (1-12\delta)(m+1).
\tag{2.4}
\]

By Yao's principle, the inequality also holds for the worst-case expected cost \(b_F(\delta)\); taking
\(a_F\ge m+1\) gives (2.2). \(\square\)

Therefore, for these two functions,

\[
a_F-b_F(\delta_k)=O(\delta_k a_F)=O(a_F/k)
 \le \frac{a_F}{\sqrt{k}}
\]

for all sufficiently large \(k\); hence both lie in the positive regime of Section 1.2 and never produce an excess of
\(\Omega(a_F\sqrt{k\log k})\).

### Structural Explanation

The key to (2.3) is that the critical support has size only \(12\). The exclusion domain of the multi-answer counterexample in the original draft has
\(n=\Theta(k)\) weight-one inputs, so tree counting can give only

\[
\mu_{\rm bad}\le n\delta_k=O_\varepsilon(1),
\tag{2.5}
\]

and cannot force the bad-tree mass to tend to zero. By contrast, for a Boolean function with a constant number of effective bits, the critical support is constant and
\(\mu_{\rm bad}=O(\delta_k)\), so bad strategies can contribute only a first-order saving of \(O(\delta_ka)\).

More directly: if a single coordinate determines the output at some transcript and both opposite completions can occur, then a randomized output distribution that makes no query to that coordinate must achieve hit probability at least
\(1-\delta\) on both opposite values; when \(\delta<1/2\), the sum of the two probabilities exceeds one, which is impossible. The multi-answer
exclusion relation avoids this contradiction because "all indices except one" are legal, and the first \(n-1\)
default answers share the same correctness region. Single-valuedness compresses the error tolerance of "choose any legal answer" down to a single dividing line.

Therefore, any Booleanization intended to preserve the logarithmic counterexample must:

1. have a critical support growing with \(k\), so that the total mass of bad trees need not tend to zero;
2. on the inputs where these bad trees occur, zero-error review must still incur cost of the same order as \(a_f\).

The templates in (2.1) violate point 1. The next section explains why the existing pointer-function template fails point 2.

---

## 3. Precise Shape of the Remaining Middle Regime

By Sections 1.2 and 1.3, any possible single-valued counterexample must satisfy

\[
\boxed{
b_f(\delta_k)=\omega\!\left(\frac{a_f}{\sqrt{k}}\right),
\qquad
\Delta=a_f-b_f(\delta_k)=\omega\!\left(\frac{a_f}{\sqrt{k}}\right).
}
\tag{3.1}
\]

When \(a_f\) and \(k\) have no special relationship, this usually means that both \(b\) and \(\Delta\) attain
a nonvanishing fraction of the zero-error cost; in the weaker case, both grow much more slowly than \(a_f/\sqrt{k}\), yet remain far from the two endpoints.

The direct limit of the general mixed-block formula (1.2) in the middle regime can also be written explicitly. Let

\[
X:=\frac{\Delta\sqrt{k}}{a_f}.
\]

If \(X\ge1\), take \(\rho=1/X\); then

\[
k\rho\Delta=a_f\sqrt{k},
\qquad
\ln\frac1{\varepsilon\rho}\le \frac12\ln k+\ln\frac1\varepsilon ,
\]

which yields the usual \(\sqrt{k\ln k}\) upper bound. To improve this to
\(a_f\sqrt{k}\) in the middle regime, a new argument must accomplish at least one of the following:

- **Reduce the review cost:** replace the zero-error recovery cost \(a_f\) in (1.2) by a
  review procedure with \(r_f=o(a_f\sqrt{\log k})\), while also counting the review failure rate toward
  \(\varepsilon\);
- **Exploit single-valuedness to create margin:** prove that majority voting, requerying, two-answer consistency checks, or another
  mechanism valid only for single-valued outputs can reduce the batch
  error rate from \(\varepsilon\) to \(\varepsilon-\Theta(1/\sqrt{k})\) while adding only \(O(a_f\sqrt{k})\) to the total budget and absorbing the truncation
  requirement as well;
- **Construct a genuine middle-regime counterexample:** find a total Boolean \(f\) and a hard distribution such that every strategy achieving
  \(b_f(\delta_k)\) has incompressible cost fluctuations of scale \(\Theta(a_f)\)
  on the critical inputs where errors are decided, and zero-error review must also have the same scale.

The two restricted classes considered below explain why these steps do not hold automatically.

### 3.1 The Balanced Pointer Function Fails Point 2

The existing growing total Boolean family \(G_{n,n}\) satisfies

\[
a(G_{n,n})=\Omega(n^2),\qquad
R_{1/4}(G_{n,n})=\widetilde O(n).
\]

Repeating one of its constant-error algorithms \(t=\lceil\log_2(1/\delta_k)\rceil=\Theta(\log k)\)
times and accepting if any run accepts gives a single-block \(\delta_k\)-error strategy with cost
\(\widetilde O(n\log k)\). Therefore:

- When \(k\) is at most polynomial (for example, \(k\le n^2/\operatorname{polylog}n\)),
  \(\widetilde O(n\log k)\le a/\sqrt{k}\), and Section 1.3 gives the \(\sqrt{k}\) bound;
- For larger \(k\), it may enter the middle regime. However, errors in this family occur only on positive inputs; to push the one-sided
  error down to \(1/k\), one needs \(\Theta(\log k)\) independent witness searches. If the searches fail,
  the **zero-error** answer for the corresponding positive input needs only one witness and can be verified at the same order of cost as a single search,
  without paying \(\Omega(n^2)\). The expensive objects on bad branches are negative inputs where "no witness exists,"
  but the cheap witness algorithm never errs on negative inputs. In other words, expensive review and error
  occurrence are anticorrelated here, so point 2 required for a middle-regime counterexample is not satisfied.

This is not a complete formal lower bound for the middle-regime behavior of the pointer function, but it shows that merely rewriting the original draft's
"majority \(+\) exclusion" as a pointer-style one-sided search does not directly transfer the logarithmic mechanism.

### 3.2 Why Detectable Errors Are Not Necessarily Repairable

A single-valued output allows one to compare the answers of two independent runs, but one cannot determine which run is correct at no cost. If the two
answers agree, both may be wrong; if they disagree, a single zero-error review costs \(a_f\).
Two agreeing runs reduce the error rate from \(\delta\) to \(O(\delta^2)\), which is the basis of the threefold majority
in Section 1.3; it is cheap enough only when \(b_f(\delta_k)=O(a_f/\sqrt{k})\). After entering the middle regime,
the single-block strategy itself already pays \(\Theta(a_f)\), so constant-factor repetition directly adds
\(\Theta(k a_f)\), far exceeding the allowed \(O(a_f\sqrt{k})\). Thus "comparability" alone does not
solve the middle regime; the key question is whether review can be completed with an expected incremental cost below \(a_f\).

---

## 4. A Conditional Criterion for Further Testing

The obstruction above can be stated as the following "review criterion." Suppose there exist a single-block \(0\)-error procedure \(V\) and
a \(\delta_k\)-error procedure \(A\) such that:

1. on every possible error event of \(A\), running \(V\) detects that error with probability at least
   \(1-O(\delta_k)\);
2. the expected incremental cost of detection is \(r_k\), and if no error is detected then \(V\) leaves the output unchanged;
3. \(r_k\sqrt{k}=o(a_f\sqrt{k\ln k})\) (in particular, \(r_k=o(a_f\sqrt{\ln k})\)),

then merging "error detection" into geometric interruption replaces the recovery cost \(a_f\) by \(r_k\), yielding the \(\sqrt{k}\) bound of (0.1) in the middle regime. The proof runs \(V\) on every interrupted or failed block,
and adds the truncation probability to the undetected error rate while keeping the sum at most \(\varepsilon\).

However, for general total Boolean functions, there is no reason for condition 1 to hold: a wrong answer and the correct answer differ in only one
bit, and their local transcripts may be identical. A multi-answer relation can do this because "returning an excluded
index" can be recognized directly by one query; a Boolean output has no such multi-valued certificate. Hence the review criterion
is currently only a sufficient condition and must not be passed off as a universal theorem.

---

## 5. Item-by-Item Self-Check

1. **Signs.** \(b_f\) is nonincreasing as the allowed error increases, so
   \(\Delta=a_f-b_f(\delta_k)\ge0\); the direction of the mixing inequality (1.1) is
   \(b_f(d)-b_f(\delta)\le a(\delta-d)/\delta\), where \(d<\delta\).
2. **Error budget of the mixed-block bound.** The error blocks contribute at most
   \(1-(1-\varepsilon)^{1-\rho}\le(1-\rho)\varepsilon\), the truncation budget is
   \(\eta=\varepsilon\rho\), and their sum is \(\varepsilon\); there is no double counting.
3. **Cost of threefold majority.** The total cost of three strategies is at most \(3kb\), so fitting it into
   \(kb+O(a_f\sqrt{k})\) requires exactly \(2kb=O(a_f\sqrt{k})\), i.e.,
   \(b=O(a_f/\sqrt{k})\); this is precisely (1.5), and the coverage is not overstated.
4. **Batch error of threefold majority.** The single-block error is at most \(4\delta_k^2\), and the union bound gives
   \(4k\delta_k^2\le4c^2/k\to0\); this uses the fact that Boolean majority squares the error rate,
   and does not apply to multi-output relations.
5. **Sensitivity lemma.** If a tree outputs correctly on \(x^\ast\), then each missed sensitive coordinate corresponds
   to a neighbor error; if it outputs incorrectly, it contributes \(s\Pr[\text{wrong}]\). The two together total at most
   \(2su\), with the correct direction, and no independence between trees is required.
6. **Constant in sensitivity saturation.** By (1.12), one needs
   \(a_f-s(f)\le a_f/(4\sqrt{k})\) to ensure
   \(\Delta\le a_f/\sqrt{k}\); writing \(o(a_f/\sqrt{k})\) in the text is a sufficient
   asymptotic statement and does not claim that the constant is exactly 1.
7. **Support size of the single-valued counterexamples.** \(F_\oplus\) and \(F_\wedge\) actually depend only on
   \(x\in\{0,1\}^3\) and \(y_1\); the remaining \(n-1\) coordinates do not affect the function value. Including them in
   the input length does not change the single-block complexity or the fact that the critical distribution has only twelve points; hence
   the constant \(12\) in (2.3) is correct.
8. **Cost of good trees.** On the twelve-point distribution, a zero-error tree must query \(y_1\) and
   determine \(M(x)\) on the corresponding branch; the zero-error expectation of majority on the six nonconstant 3-bit strings is
   \(m=8/3\), so a good tree has cost at least \(m+1\). Taking \(a_F\) to be the zero-error worst-case
   complexity, which is at least this number, only weakens the lower bound and does not reverse it.
9. **Strength of the middle-regime conclusion.** Section 3 gives only the necessary condition (3.1) and does not claim on that basis that a counterexample exists or
   does not exist; the discussion of the pointer function in Section 3.1 only shows that "error and expensive review are anticorrelated,"
   and does not turn it into a middle-regime lower-bound theorem.
10. **Scope.** The entire document treats only single-valued total Boolean functions without a promise; it neither implicitly extends
    theorems for multi-output relations nor treats the conditional review criterion as a proved general upper bound.

In summary, what is currently established for the single-valued total Boolean setting is this: in both extreme regimes the logarithm has been rigorously removed,
and among growing families at least parity, \({\rm OR}_n\), \({\rm AND}_n\), and every family satisfying
\(a_f-s(f)=o(a_f/\sqrt{k})\) obey \(O_\varepsilon(a_f\sqrt{k})\);
any genuine counterexample must lie in the middle regime (3.1) and must have both a linearly growing critical support and
zero-error review that is equally expensive on erroneous branches. The majority \(+\) exclusion mechanism of the original draft does not satisfy this condition after Booleanization by XOR or AND, so it cannot be used to claim that the logarithmic factor is irreducible in the single-valued Boolean setting.
