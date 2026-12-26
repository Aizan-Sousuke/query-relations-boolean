# Direct Sum Conjecture and Randomized Query Complexity

This repository collects research related to the **Direct Sum Conjecture**: papers, complete proofs, counterexamples, literature reviews, and reproducible verification scripts. It covers randomized query complexity, hard-budget models, zero-error and bounded-error models, and exact asymptotics for finite-batch error scaling.

## Main Results

- For fixed finite query tasks, `D(f^k) = k D(f)` and `a(f^k) = k a(f)`, and for fixed error `R_ε(f^k)/k → a(f) = R̄_0(f)`. This closes the worst-case gap left in the hard-budget query model of arXiv:2608.04152v1; the general exact lower bound is given by the profile `K_f(t)`.
- The full family `Search_n` satisfies uniformly `R_ε(Search_n^k)/(k a_n) = 1 ± O_ε(k^{-1/2})`.
- Positive class I: for any fixed finite library of tasks `{g_i}`, the product `F_m = ∏ g_i^{m_i}` (`N = ∑ m_i`) satisfies `R_ε(F_m^k)/(k a(F_m)) = 1 ± C_ε/√(kN)` for all `k ≥ 1`; in particular, `k = 1` gives `R_ε(g^N) = N a(g) ± O_ε(√N)`.
- Positive class II: the promise search family `S_{n,m}` (`|S| ≥ m`, output any `i ∈ S`) has exact `a_{n,m} = (n+1)/(m+1) - 1/C(n,m)`. When `k ≥ (c_ε/C_0) max{1, (m+1)^4/n²}`, it satisfies `R_ε(S_{n,m}^k)/(k a_{n,m}) = 1 ± C_ε/√k` with constants independent of `n,m`; for fixed `m` or `m = O(√n)` only a constant threshold is needed. For fixed error, the uniform relative error over all `m` is `O_ε(1/√k + n/k)`. As `n → ∞`, uniform convergence holds if and only if `k/n → ∞`; in the intermediate regime `n ≪ k ≪ n²` the limit is `1`, but the endpoint `m = n − 1` rules out a uniform square-root rate.
- When task size grows with the batch, a uniform strong direct sum fails: the multi-output `Exclude_n`, the single-valued promise function `Gap_n`, and the promise-free total Boolean balanced pointer function `G_{n,n}` provide counterexamples. `G_{n,n}` also refutes additive bounds of the form `R_ε(f^k) ≥ k a(f) − C D(f) √k`.
- For general growing task families, the profile satisfies mixed-product additivity `K_{g×h} = K_g + K_h` and exact power multiplicativity `K_{f^k} = k K_f`. Introducing the linearization radius `τ_f(η) = sup{t : K_f(t) ≥ (1−η) a(f) t}`, the relative convergence of the universal profile lower bound holds if and only if `k a(f) τ_f(η) → ∞`.
- When `k → ∞` and `a > 0`, the following are equivalent: the true relative direct sum, convergence of the single-copy worst-case expected cost `b(1/k)/a → 1`, relative convergence of the profile lower bound, and `k a τ(η) → ∞` for every `0 < η < 1`. The converse fails for fixed `k`; see [Growing Batches](research/amortized-query/growing-batches.md).
- Growing task families admit an exact phase diagram: along `k_n = ⌊λn⌋`, the amortized ratio of `Exclude_n` tends to `max{0, 1 − c_ε/λ}` and attains every value in `[0,1]`. The hard budget `R_ε(f^k)` and `k R_{δ_k}(f)` can differ by an unbounded factor, and for every task there is an error-budget allocation upper bound `R_ε(f^k) ≤ min_{∏(1−δ_i) ≥ 1−ε} Σ R_{δ_i}(f)`.
- The finite-batch paper at exact error scaling proves that under fixed joint error, the maximum normalized positive excess over all finite relations is `Θ(√(k ln k))`. The construction is a multi-answer relation on the full Boolean cube and does not extend to single-valued Boolean functions.

## Papers

- [Main paper](paper/manuscript.pdf)
- [Boolean outputs and the finite-batch penalty (supplement)](paper/boolean.pdf)
- [Main paper source](paper/manuscript.typ)
- [Supplement source](paper/boolean.typ)
- [Reproduction notes](paper/README.md)
- [Full paper bundle](query-relations-boolean.zip)
- [Main paper bundle](query-relations-preprint.zip)

## Research Reports

- [Final report on the Direct Sum Conjecture](reports/direct-sum-conjecture.md)
- [Independent review report](reports/direct-sum-review.md)
- [Audit of the finite-batch logarithmic factor](reports/log-penalty-audit.md)
- [Open problems and pre-submission review](reports/query-publication-review.md)

## Verification

Run all query-complexity checks and structural assertions:

```powershell
node .\research\amortized-query\verify-all.mjs
```

The checks cover the upper and lower bounds for fixed finite tasks, the uniform `Search_n` bound, `Exclude_n`, `Gap_n`, the balanced pointer function, the general profile inversion and linearization radius, the exact phase diagram and error allocation for growing families, the explicit constants and boundary cases of the positive theorems, and the exact finite-batch formulas. Results are written to [verification-summary.json](research/amortized-query/verification-summary.json).

## Repository Layout

- `paper/`: the English papers, Typst sources, and independent integer verification scripts.
- `reports/`: reports and reviews on the Direct Sum Conjecture.
- `research/amortized-query/`: full proofs, counterexamples, positive classes, and verification scripts.
- `query-relations-boolean.zip`, `query-relations-preprint.zip`: convenience bundles of the papers and reproduction materials.

## Contact

bhhh08576@gmail.com
