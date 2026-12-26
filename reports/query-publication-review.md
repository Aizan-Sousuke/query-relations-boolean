# Pre-Submission Review of Randomized Query Direct Sums

Research draft, not externally peer reviewed. Restricted to relations with finite inputs, finite answers, and valid answers that can be determined by queries, where each query reads one position in one block. Fix whole-tuple error 0<ε<1. Equation numbers below correspond to [Suruga's Theorem 1 and Section 1.4](https://arxiv.org/pdf/2608.04152). In its Section 2.3, distributional hard budget uses deterministic trees, distributional expected cost allows randomized trees, and both models forbid final abstention.

Subsequent exact error-scale results and the audit scope are in [Logarithmic Penalty Audit](log-penalty-audit.md).

## Two supplementary conclusions for fixed distributions

Fix a distribution μ, with batch inputs distributed as the k-fold independent product of μ. Let d be the minimum average query count for one block that is zero-error on the support of μ. Random mixtures cannot improve this minimum, because a zero-error mixture must almost surely select trees that are completely correct on the finite support. Then
\[
D_\varepsilon^{\mu^k}(f^k)=kd+O_{f,\mu,\varepsilon}(\sqrt k),\qquad
\overline D_\varepsilon^{\mu^k}(f^k)=(1-\varepsilon)kd+O_{f,\mu,\varepsilon}(\sqrt k).
\]
Here d corresponds to the single-block distributional zero-error expected cost in the original paper. When d=0, both quantities are identically zero.

**Discount upper bound.** For any single-block distribution ν, let Wν(t) be the maximum over deterministic trees of Eν[exp(−tQ)·1_correct]. For any product input ν₁×…×νₖ, the whole-tuple discounted success probability of any interleaved tree is at most the product of the respective W's. This holds at leaves by independence. If the root queries block i, then after conditioning on the answer the input is still a product input, with only the i-th distribution changed. Induct on the subtrees, then average the conditional optimum for the i-th term and multiply by exp(−t); the result is at most the original Wᵢ, because one can first ask that same query and then attach the respective optimal trees. Zero-probability answers are ignored. Randomized trees inherit the bound by averaging. This is a direct argument in the present model for [Ben-David et al.'s discounted-score tensorization idea, Lemma 5](https://arxiv.org/pdf/2512.08268).

After removing repeated queries, each tree has depth at most the number of positions B. Let p be the minimum positive atom mass of μ. A tree that is not completely correct has discounted success probability at most 1−p, while a tree that is correct on the support has at least exp(−tB). Therefore, for sufficiently small positive t, the optimal tree is correct on the support. Since exp(−z)≤1−z+z²/2 holds for z≥0,
\[
-\ln W_\mu(t)\ge dt-B^2t^2/2.
\]
The optimal tree here is tied to a fixed distribution and cannot be transplanted into a claim about a strategy obtained by minimizing over all inputs.

**Two lower bounds.** For any batch strategy, let S be its success event, with probability s≥1−ε. Applying Jensen to the cost conditioned on success,
\[
s\exp(-t E[Q\mid S])\le E[e^{-tQ}{\bf1}_S]\le W_\mu(t)^k.
\]
Taking t=1/√k and k sufficiently large gives
\[
E[Q\mid S]\ge kd-\big(B^2/2-\ln(1-\varepsilon)\big)\sqrt{k}.
\]
The hard budget is at least this conditional mean, and the total expectation is at least s times it. This yields the two lower bounds without assuming independence between failure paths and cost.

**Two upper bounds.** Run the same optimal zero-error deterministic tree on each block. The total cost has mean kd and variance at most kB²/4. For the hard budget, take kd+B√(k/ε)/2 rounded up and, upon exceeding it, output an arbitrary whole-tuple answer; Chebyshev ensures the distributional error is within bounds. The expected-cost version solves completely with probability 1−ε and otherwise directly outputs an arbitrary answer. Neither version abstains.

## Submission value and limitations

- The derivations above address equations (5) and (3) of the original paper, respectively. The worst-case-input hard-budget limit for fixed tasks corresponds to equation (6); see [the fixed-task proof](../research/amortized-query/report.md). Equation (4) is an existing result of the original paper. At the endpoint ε=1 one may make zero queries, so the positive-success-probability proof cannot be extended there.
- The two conversions in the [growing-batch theorem](../research/amortized-query/growing-batches.md) are worth making the main line. Geometric stopping turns discounted success probability into small-error expected cost, and restarting after geometric stopping turns the latter into a per-path hard budget. In checking the argument one must retain the error difference between b(ε/(2k)) and b(1/k); the two cannot be substituted directly at finite k. The mixture inequality transfers only relative convergence. The square-root remainder is currently a one-sided upper bound.
- [arXiv:2408.15570, Theorem 1](https://arxiv.org/pdf/2408.15570) uses coordinatewise error. This work uses whole-tuple error. [arXiv:2512.08268](https://arxiv.org/abs/2512.08268) already has discounted scores and tensorization, so these should not be claimed as original. The fixed-distribution derivation is very short and risks being viewed as a direct corollary of known tools.
- Before submission, priority, proofs, and neighboring theorems should be checked with an independent researcher familiar with decision-tree complexity. The existing computations are sample regressions and do not formally prove the theorems above. Novelty has not been confirmed. Writing a standalone query paper is recommended, avoiding communication, tensor-rank, and the retracted variance lines of inquiry.
