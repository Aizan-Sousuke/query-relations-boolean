# Finite-Batch Logarithmic Penalty Audit

The main manuscript is available as [English manuscript](../paper/manuscript.pdf) and [source file](../paper/manuscript.typ). This note does not treat numerical checks as proofs.

## Conclusion and quantifiers

Fix arbitrary 0<ε<1 and set δ=1−(1−ε)^(1/k). Let a be the zero-error worst-case expectation and b the worst-case expectation at a given error. Taking the supremum over all finite relations with a>0, the order of (Rε−kb(δ))/a is exactly √(k ln k). This is a one-sided excess. No matching-order bound for the absolute value is proved, and the optimal constant in the supremum is not determined.

Section 4 of the main manuscript combines three-way majority and an exclusion task into a multi-answer relation on the entire Boolean cube. If all majority bits agree, the procedure stops after two queries and does not worsen the worst-case input. The exclusion field allows all answers when the weight is not one. One cannot simply relax the singleton-search promise to arbitrary strings and retain the mean, because the all-zero string increases the search cost. The final manuscript avoids this pitfall.

## Item-by-item verification

1. Budget first, then count failure. Section 3 sums nonnegative exponential moments according to the number of aborts before completion. Removing empty retries ensures that every path terminates once the budget is truncated. The zero-error fallback does not increase the error event of the initial algorithm.
2. After fixing the exclusion inputs, simulating all exclusion queries allows each single-instance strategy to be projected onto three-bit majority. The total mass of trees that err on the six-point support is at most 6δ. Hence kb(δ) differs from 8k/3 by a bounded amount, and a=11/3.
3. At a leaf, first compute the conditional upper bound on the success rate, and then control it pointwise in the probability space containing the latent variable. One cannot additionally condition on the latent total cost and still assume that the original posterior is uniform. The loss on the over-budget branch is subtracted from the baseline 1, not directly from an exponential term that may be less than 1.
4. Rounding n=⌈1/δ⌉ causes a whole-tuple success-probability gain of O(1/k). If the budget exceeds 8k/3 by x√(k ln k) with x less than √2/3, the normal tail is larger than O(√(ln k/k)) and also dominates the Berry–Esseen error. If x is greater than √2/3, first solving ⌈√k⌉ exclusion blocks exactly suffices to pay for truncation failure. Both sides hold for fixed ε.
5. [The integer check](../paper/check.mjs) enumerates the optimal action at each step; the final promise-free version passes 2,268 comparisons. The earlier 1,722 comparisons correspond only to the singleton-search draft and are not included in the final count.

## Literature comparison

Search terms included randomized query complexity, discounted score, amortized query complexity, direct product, hard budget, second order, finite batch, and Suruga. Public web pages and arXiv originals were checked, and no identical statement giving both the coefficient in Section 4 and the supremum order in Section 1 was found. This is a related-work check, not an exhaustive search or a text-similarity certification.

- The strong direct sum of [Blais and Brody](https://arxiv.org/pdf/1908.01020) is important background. Comparing constant factors cannot directly determine the subleading difference here after the leading coefficient is fixed.
- Lemma 5 of [Ben-David and Blais](https://arxiv.org/pdf/2512.08268) already has a discounted-score tensorization. Section 5 of the main manuscript gives explicit attribution, and the core Sections 3 and 4 do not rely on a priority claim.
- Theorem 1 of [Suruga 2024](https://arxiv.org/pdf/2408.15570) concerns coordinatewise error. This work uses whole-tuple error.
- Theorem 1 and Section 1.4 of [Suruga 2026](https://arxiv.org/pdf/2608.04152) concern fixed tasks. Section 6 of the main manuscript corresponds to (3), (5), and (6), respectively, and does not claim (4) as a new contribution.
- [Berry's normal approximation](https://doi.org/10.1090/S0002-9947-1941-0003498-3) is used only for the majority query cost, a bounded i.i.d. sum.

The main manuscript is written as an anonymous English preprint and discloses AI use. It has not been uploaded to external websites or submitted for publication, and it has not undergone external peer review.
The original derivation of the partition upper bound misapplied the chord inequality for concave functions. It has been repaired using a mixture of single-instance strategies; see Section 5.1 of the main manuscript and [the original audit](../research/amortized-query/log-factor.md). When the single-instance saving a−b(δ) is at most O(a/√k), the logarithm can be removed. This condition is only sufficient.
