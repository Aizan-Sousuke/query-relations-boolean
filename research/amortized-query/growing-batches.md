# Relative Direct Sums for Arbitrary Finite Query Tasks with Growing Batch Size

Each query reads one position in one component. The input set is finite, promises and multiple answers are allowed, and the batch requires all answers to be correct. Let a be the single-instance zero-error worst-case expected cost, assume a>0 (hence a≥1), and let b(δ) be the single-instance worst-case expected cost with per-input error at most δ. R is a per-path hard budget. Fix 0<ε<1 and set c=−ln(1−ε).

## Finite-batch squeeze

For any 0<u<1 and any k≥2, set L=⌈a k^{1/3}⌉. Then
\[
\boxed{\frac{b(u)}a-\frac{c}{ku}
\le\frac{K_f(u/a)}u-\frac{c}{ku}
\le\frac{R_\varepsilon(f^k)}{ka}
\le\frac{b(\varepsilon/(2k))}a+
\sqrt{\frac{4L}{\varepsilon ka}}+\frac{4a}{\varepsilon L}+\frac1{ka}.}
\]
The last three terms sum to Oε(k^{-1/3}), independent of the task size.

**Lower bound.** Take a single-instance randomized tree attaining V(t)=exp(−K(t)). Just before each query, independently abort with probability 1−exp(−t) and output an arbitrary answer. Conditioned on an original path of length q, the probability of not aborting is exp(−tq), and the conditional expected number of actual queries is
\[
\sum_{j=1}^q e^{-tj}=(1-e^{-tq})/(e^t-1).
\]
Thus the per-input error is at most 1−V, and the expected cost is at most (1−V)/(exp(t)−1)≤K(t)/t. By the optimal zero-error strategy and Jensen's inequality, K(t)≤at. Taking t=u/a gives b(u)≤K(t)/t. The second inequality follows from the weighted product bound in general-case.md, which also holds for interleaved queries.

**Upper bound.** Independently on each block, run the strategy attaining b(ε/(2k)); after L queries, if another query is still needed, abandon that attempt and restart the optimal zero-error strategy from scratch with fresh coins. The union bound for errors of the original attempts is at most ε/2. Fix any entire input tuple. The first-round cost satisfies X_i≤L, has mean at most b≤a, and variance at most La. By independence and Chebyshev's inequality, the probability that the total first-round cost exceeds kb+√(4kLa/ε) is at most ε/4. The restart probability per block is at most a/L, so the expected total restart cost is at most ka²/L; by Markov's inequality, the probability that it exceeds 4ka²/(εL) is at most ε/4. Round the sum of the two budgets upward, and interrupt only when a query is still needed at the cap. The three failure types total at most ε. This argument does not assume that the depth of the optimal tree is bounded by D.

## Improving the upper bound to a square-root rate

Geometric random stopping can replace the fixed L above. Write b=b(ε/(2k)) and take any t>0. Independently on each block, run the strategy attaining b, aborting the first round before each query with probability 1−exp(−t); if aborted, restart from scratch with independent fresh coins to run the zero-error strategy. Let X be the number of actual queries in the first round. Conditioned on a path on which the original strategy would make q queries, Pr(X≥j)=exp(−tj) (1≤j≤q). By a telescoping sum,
\[
E[e^{tX}\mid q]=1+\sum_{j=1}^q(e^{tj}-e^{t(j-1)})e^{-tj}
=1+q(1-e^{-t}).
\]
Thus, for each input, E exp(tX)≤exp(tb). By independence and the exponential Markov bound, the probability that the total first-round cost exceeds kb+ln(4/ε)/t is at most ε/4. The restart probability per block is E[1−exp(−tq)]≤tb, so the expected total restart cost is at most ktba. Set the restart budget to 4ktba/ε; the probability of exceeding it is at most ε/4. The probability that a retained first-round answer is wrong is at most k·ε/(2k), since being retained and wrong implies an error on the original path. Round the combined budget upward and set t=1/(a√k); using b≤a gives
\[
\boxed{\frac{R_\varepsilon(f^k)}{ka}
\le\frac{b(\varepsilon/(2k))}{a}
+\frac{\ln(4/\varepsilon)+4/\varepsilon}{\sqrt{k}}+\frac1{ka}.}
\]
Only a one-sided upper bound is given here. If an exact verifier as below is also available, combining the two sides yields absolute relative error at most v/a+Oε(1/√k). The variance of the zero-error strategy itself cannot guarantee the lower side; see [variance counterexample](growing-necessity.md).

## Characterization theorem

For any sequence k→∞, with the instances f allowed to vary freely, the following four conditions are equivalent.

1. Rε(f^k)/(ka)→1.
2. b(1/k)/a→1.
3. For every fixed 0<η<1, kaτ_f(η)→∞.
4. The lower bound ℓε(f,k)/a in general-case.md, equation (3.2), satisfies ℓε(f,k)/a→1.

The key to the proof is a mixture strategy. For 0<δ≤d<1, run the d-error strategy with probability δ/d and the zero-error strategy otherwise, obtaining
\[
a-b(\delta)\ge(\delta/d)(a-b(d)).
\]
Thus item 2 is equivalent to b(M/k)/a→1 for every fixed M>0 (taking only k>M), by monotonicity and comparison in both directions using the displayed inequality.

1 implies 2 by the finite-batch upper bound, b≤a, and monotonicity. For 2 implies 4, take u=M/k; the middle term in the lower bound is at most ℓε/a, so liminf ℓε/a≥1−c/M. First fix M and send k→∞, then send M→∞, and use ℓε≤a. 4 implies 1 by the squeeze. For the equivalence of 3 and 4, see Theorem 3 in general-case.md.

In particular, convergence for one fixed whole-tuple error implies convergence for every fixed 0<ε<1. This requires k→∞; for counterexamples at fixed k, see ../../reports/direct-sum-review.md. The statements above concern relative convergence and do not assert that the unnormalized difference tends to zero.

## A positive class not requiring computation of the profile

Suppose that, given an input and a candidate answer, validity can be verified exactly with expected query cost at most v, for every input and every answer. For any δ-error strategy, first verify the answer and, if it is invalid, solve from scratch with zero error; then a≤b(δ)+v+δa. Hence if v=o(a), item 2 holds, and relative direct sum holds for any k→∞.

More quantitatively, substituting u=1/√k into the finite-batch lower bound gives loss at most v/a+(1+c)/√k. For example, when finding any one 1 among n bits under the promise of at least m ones, verification requires one query, and m=o(n) gives a→∞. When multiple independent subtasks require all outputs, verification costs can be added one by one; the same argument applies whenever the ratio of total verification cost to total a tends to zero.
