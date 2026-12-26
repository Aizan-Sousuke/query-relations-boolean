# Hard-Budget Query Direct-Sum Audit Record

The audit covers positive-classes.md and the general query bounds it cites. Communication, tensor, and literature priority were not independently audited. The following is the pre-revision audit snapshot; line numbers refer to the original manuscript. After revision, the necessity of growing batches is supplied by [the independent proof](../research/amortized-query/growing-batches.md).

## 1. The rate holds for fixed libraries; the explicit constant requires revision

Lines 145 and 183 of positive-classes.md treat the minimum deterministic worst-case depth D as a path-length upper bound for strategies attaining the optimal zero-error expectation a. The following example refutes that premise.

The input consists of a five-bit vector with exactly two 1s and two additional free bits. A valid answer may be either a labeled position holding 1 or the labeled complete assignment of the two free bits. Each query asks for one bit.

Reading the two free bits suffices, and every possible first question has a branch that cannot stop, so D=2. Indeed, if the first query asks a bit of the vector and returns 0, two 1s remain among the other four positions, and after one more query the answer may still be undetermined. Hence any zero-error tree of depth at most 2 must query a free bit first and must use two queries. Randomly permuting the queries to the vector, stopping upon a hit, and inferring directly after three consecutive 0s gives, for each fixed input, the expectation
\[
1+3/5+3/10=1.9<2.
\]
Thus no strategy attaining a can guarantee depth at most D. For the uniform distribution over the 40 inputs, enumerating the first query with the residual input set and depth as the state gives minimum average costs for depths 1, 2, 3, and 7 equal to infeasible, 2, 1.9, and 1.9, respectively. The recurrence sets the cost to zero when there is a common answer; otherwise it pays one query and minimizes the input-weighted average over the two branches.

The revision replaces D_i in the upper-bound proof with the number B_i of queryable positions in each block and removes duplicate queries. The per-input mean is at most A. Independent repetitions give variance at most kN max_i B_i²/4, so the relative error for a fixed finite library remains O(1/√(kN)). The original proof of the D constant has a gap; this example does not refute the numerical bound itself.

## 2. General necessity does not hold

Line 228 of general-case.md and line 105 of the main report transfer a necessary condition for the profile lower bound to the actual cost. Take every item to be Exclude_2, with k=1 and error 1/4. With zero queries the worst-case success probability is 1/2, while one query suffices, so R=a=1. However, K(t)=min(t,ln 2), hence for every fixed 0<η<1,
\[
ka\tau(\eta)=\ln 2/(1-\eta)
\]
is bounded. Even if the input length is required to grow, irrelevant bits may be added. This example refutes the arbitrary-sequence version in the original text. If k is additionally required to tend to infinity, this example makes no determination. The equivalence at line 69 of the main report, which carries an additional concentration condition, also requires an independent proof; the lower bound alone cannot yield the converse.

## 3. Thresholds and rates for promise search

The lower bound in Proposition 2 should state that every zero-error tree has average cost at least the value of the formula, with equality attained by a tree that stops as soon as possible. For all 136 pairs of parameters with n from 2 to 17, enumerating the inputs with exactly m ones verified the mean, a≥n/(m+1), and the second-moment bound. The induction in which the query term dominates in the recurrence is valid, and the sufficiency condition and rate in Theorem 2 hold.

One can also directly handle the intermediate-regime limit posed at line 430 of the original manuscript. Write c=-ln(1-ε), C=7e/2, and a=a_{n,m}, and set
\[
h=\min\{1,a\ln(1+1/m)\},\qquad s=\min\{h,\sqrt{c/(Ck)}\}.
\]
Taking t=s/a in the established quadratic lower bound gives
\[
1-\frac{R_\varepsilon(S_{n,m}^k)}{ka}
\le Cs+\frac{c}{ks}
\le 2\sqrt{Cc/k}+\frac{c}{kh}
\le 2\sqrt{Cc/k}+\frac{cn}{k}.
\]
The last step uses a≥1 and ln(1+1/m)≥1/(m+1)≥1/n. Combined with equation (2.4) of the original manuscript, k/n→∞ at fixed error yields convergence to 1 uniformly over all m. For the converse, the exact formula at m=n−1 shows that, along n→∞, if k/n has a bounded subsequence, the loss along that subsequence does not tend to zero. Thus this is a necessary and sufficient condition for uniform convergence over all m. It does not guarantee a uniform O(1/√k) rate in the intermediate regime; the endpoint loss is about cn/k. Exact finite-batch values for all m are also not provided.

## 4. Scope of numerical checks

The nine original entry-point runs passed, including 3936 assertions for the positive class. positive_class_checks.mjs fits and rechecks the constants on the same set of 400 sample points, and computes mixed profiles directly from the additivity formula. It can check the algebra and examples, but it cannot independently prove constants on continuous intervals, product identities, or general strategy depth bounds.
