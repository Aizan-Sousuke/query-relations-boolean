# Finite-Batch Excess for Single-Valued Boolean Tasks

We follow the notation of the main manuscript. Fix 0<ε<1 and δ=1−(1−ε)^(1/k); a is the zero-error worst-case expectation, b(δ) is the worst-case expectation for a single copy with per-input error δ, and R is the hard budget for error ε on the whole batch. The conclusions below concern two different input domains.

## 1. XOR of Arbitrary Disjoint Threshold Blocks on the Full Cube

Let F be the XOR of nonconstant threshold functions on arbitrarily many disjoint variable blocks, allowing input-bit negations and a final negation. All parameters may depend on k. Then there exists an absolute constant C such that
\[
0\le a(F)-b_F(u)\le C a(F)\sqrt u,\quad
R_\varepsilon(F^k)\le k b_F(\delta)+O_\varepsilon(a(F)\sqrt k).
\]

**Boundary layer.** For an n-bit threshold t, the answer is whether the weight is at least t. Query in random-permutation order, stopping upon seeing t ones or n−t+1 zeros. The worst-case weights on each answer side are t and t−1, respectively, which can be coupled by set inclusion. The corresponding cost is the position of the last pivotal bit in the permutation, and the number of pivotal bits is t or n−t+1. Let s be the maximum of these two numbers, and take the uniform distribution on the corresponding boundary layer. For any adaptive tree, delete repeated queries and, after halting, complete the query order arbitrarily; then the positions of the pivotal bits form a uniform s-subset, because conditioned on the transcript the remaining pivotal bits are still uniform. A zero-error algorithm must query all pivotal bits; otherwise, flipping an unqueried pivotal bit changes the answer. By the symmetry of uniform gaps, the expectation of the last position J is
\[
a_n=s(n+1)/(s+1)\ge n/2.
\]
For F, take the independent product of the layers. With the outer blocks and random coins fixed, the same argument applies: flipping any unqueried pivotal bit flips the XOR output, so a(F)=∑a_n.

**Error and savings.** Take any distribution over trees with per-input error at most u. Fix the entire input and compare it with the input obtained by flipping one pivotal bit, executed with the same random coins. If that bit is not queried, the two outputs are identical, so at least one is wrong. Hence each pivotal bit is missed with probability at most 2u. For a block, let Q be the actual number of queries, L=n−Q the remaining length, and M the number of remaining pivotal bits. Then E M≤2su. The expectations below are taken jointly over the input and the coins.

Let H_r be the number of pivotal bits among the last r entries of the completed sequence. Although L varies with the path, we still have M=H_L. Let
\[
Z=\max(\{r:1\le r\le n,\ H_r<r/4\}\cup\{0\}).
\]
For fixed r, expand 2 raised to the number of nonpivotal bits as the count of all nonpivotal subsets. Every j-element subset is entirely nonpivotal with probability at most 2^{-j}, so E 2^{r-H_r}≤(3/2)^r. Hence Pr(H_r<r/4)≤q^r, where q=(3/2)/2^{3/4}<1. Therefore E Z²≤∑_{r≥1}r²q^r=:C₀<∞, independently of the block length.

If M=0, then J≤Q; otherwise L≤4M+Z. Hence, by Cauchy–Schwarz,
\[
E(J-Q)_+\le4E M+\sqrt{C_0\Pr(M>0)}
\le8su+\sqrt{2C_0su}\le(8+\sqrt{2C_0})n\sqrt u .
\]
Summing over all blocks and using the fact that the worst-case expectation is at least the average under this product distribution yields the first inequality. Applying Lemma 2 of the main manuscript with η=ε/2, b(d)≤a, and δ≤−ln(1−ε)/k then yields the second. Finitely many small k can be absorbed by repeating the zero-error strategy and applying a Markov truncation. This proof does not simply add the lower bounds on the single-block worst-case expectations; it charges all blocks simultaneously under the same product input law.

**Matching order.** Take a single block of three-bit majority and the uniform distribution on the six nonconstant inputs. Under the deferred sampling of Section 4 of the main manuscript, the potential total cost S is the sum of k independent 2+Bernoulli(2/3) random variables. If the budget B is insufficient, the number of undetermined triples is at least (S−B)/3, and the leaf success probability is at most (2/3) raised to the number of undetermined triples. Therefore, for every h>0, the average success probability is at most Pr(S≤B+h)+(2/3)^(h/3). Take h=k^(1/4) and apply the central limit theorem. Random ordering and truncation at the budget give the reverse inequality. Hence R=8k/3+(√2/3)Φ⁻¹(1−ε)√k+o(√k). The mass of bad trees on the six points is at most 6δ, so kb(δ)=8k/3+Oε(1). When ε<1/2, the square-root order of the uniform upper bound within this class cannot be improved.

### Extension to Partially Symmetric Functions

Allow q of the threshold gates to be replaced by arbitrary nonconstant symmetric Boolean functions. For each replacement gate, choose any pair of adjacent weight levels with opposite values, and again take the layer with the larger number of pivotal bits. The pivotal-bit flipping argument and the suffix estimate remain unchanged. Although the position of the last pivotal bit no longer gives a zero-error upper bound, reading all n bits costs at most n−s(n+1)/(s+1)=(n−s)/(s+1)<1 extra queries. Thus a−b(u)≤q+Ca√u. When q=O(a/√k), the square-root upper bound still holds; this includes, in particular, a single arbitrary nonconstant symmetric function with n≥√k.

## 2. Single-Valued Boolean Functions with Promise Still Require a Logarithm

Let n=⌈1/δ⌉, and consider only n≥4. Take the XOR of three-bit majority with the decoded bit of an n-bit repetition code. The repetition-code input is promised to differ from the true value in at most one position. A single random read of the code errs with probability at most 1/n; querying three distinct positions decodes exactly. The worst-case zero-error expectation is bounded. Take the independent hard distribution in which the majority input is a uniform nonconstant triple, the true value is uniform, and exactly one uniformly random position is flipped. Let p=1−1/n and λ=−ln p.

Any algorithm that reads only one code position has optimal posterior success probability exactly p for the true value. When no code position is queried, the success probability is 1/2. When the majority bit is undetermined, its success probability is at most 2/3. Conditioned on a leaf, the components remain independent, and the optimal success probability for the XOR is at most that of either component (revealing the other component can only help). Hence if a single block has neither resolved the majority nor read the code, its conditional error is at least 1/3. This event has probability at most 3δ. Let the potential cost C be the two or three queries needed for the majority, with mean 8/3. Outside the above events, at least C+1 queries are made, so
\[
11/3-12\delta\le b(\delta)\le11/3.
\]

Let S be the sum of k independent copies of C+1, let U be the number of blocks where the majority is undetermined or the code is unread, and let T be the number of blocks where the majority is determined and at least two code positions are read. The budget B of any interleaved tree satisfies T≤B−S+4U. The leaf success probability is at most (2/3)^U p^{k−U−T}, so it is at most
\[
p^k e^{\lambda(B-S)}(2e^{5\lambda}/3)^U.
\]
For sufficiently large k, the parenthesized factor is at most 3/4. If S>B, then necessarily U≥1. Thus the estimate of equation (13) in the main manuscript applies verbatim. The only change in S is the deterministic shift k, so the normal-tail comparison in Theorem 3 of the main manuscript yields the lower bound. For the upper bound, additionally select ⌈√k⌉ blocks and read two more code positions in each to ensure correctness; in the remaining blocks, independently read one random position, and solve the majority independently by random ordering. The same tail bound as in the main manuscript yields
\[
R_\varepsilon(f_k^k)-k b_{f_k}(\delta)
=(\sqrt2/3+o(1))\sqrt{k\ln k}.
\]
Here single-valuedness does not eliminate the logarithm. Extending the repetition code directly to majority on all inputs would destroy the one-query error guarantee, so this construction does not settle the general problem on the full cube.

## 3. A Total-Boolean Condition Without an Input-Length Requirement

Let M(x) be the number of inclusion-minimal coordinate sets whose flip changes the function value, and let M be the maximum of M(x) over inputs. For every nonconstant total Boolean function,
\[
M\le2^a,\qquad a-b(u)\le 2uMa.
\]
Fix x. For each minimal set B, a zero-error tree must query all of B after x is flipped on B; otherwise, undoing an unqueried flip would change the answer. Minimal sets are pairwise non-nested, so these inputs land in distinct leaves. Applying Kraft's inequality to each tree, then averaging over the optimal zero-error strategy and using Jensen's inequality, yields M(x)·2⁻ᵃ≤1. If, after an erroneous strategy halts, the transcript still permits the opposite answer, then at least one entire minimal set has been missed. By the common-coin coupling, each fixed set is missed with probability at most 2u. Checking whether the transcript already determines the answer costs no queries; if it does not, rerun a zero-error algorithm with fresh coins. The union bound yields the second inequality. Consequently, M=O(√k) suffices to remove the logarithm; in particular, this holds when a≤(log₂ k)/2+O(1).

## 4. Low-Cost Regimes and Necessary Conditions for a Counterexample

Write β=b(δ)/a and H=max{1,(1−β)√k}, and fix 0<ε<1. For every finite relation,
\[
\frac{R_\varepsilon(f^k)-kb(\delta)}{a\sqrt{k}}
\le O_\varepsilon(1+\sqrt{\beta\ln H}).
\]
Take η=ε/(2H), d=1−(1−ε+η)^(1/k), w=b(d), and L=ln(1/η). Mixing gives k(w−b(δ))≤a√k/[2(1−ε)]. In the restart-moment bound of Lemma 2 of the main manuscript, retain w and set s=1/[a(1+√(kw/(aL)))]. When w>0, a budget of L/s+ksaw/(1−sa)=aL+2√(kawL) above kw suffices to push the overrun probability down to η. When w=0, use zero queries directly. Combining, rounding, and dividing by a√k yields the conclusion. See Proposition D of the English supplement.

If β=O(1/ln k), or if 1−β=O(1/√k), the logarithm can be removed. For a Boolean function, if b(1/3)(ln k)²=O(a), amplifying by independent majority Oε(ln k) times places it in the first regime. For example, using the existing bit-model estimate b(1/3)=O(n log² n), a=Ω(n²) for the balanced pointer function, ln k=O(√n/log n) suffices.

If the normalized excess tends to positive infinity along a subsequence, then along that subsequence we must simultaneously have β ln H→∞, M/√k→∞, and a−(log₂ k)/2→∞. If the excess is merely unbounded, these conditions are asserted only along the extracted divergent subsequence. No unified criterion for all total Boolean functions has yet been obtained.

## 5. Review Corrections to the Independent Draft

- The inequality for the mixed-block error originally pointed in the wrong direction. Taking ε=3/4 and ρ=1/2 gives 1−(1−ε)^(1−ρ)=1/2>3/8. Section 4 now uses single-copy mixing.
- On the uniform twelve-point distribution, the AND template can first query the control bit; half the cases stop immediately, giving mean 1+(8/3)/2=7/3, below the claimed 11/3. Both templates depend on only four bits; fixing the irrelevant inputs and taking the union over the 16 effective inputs yields b(u)≥(1−16u)a. No lower bound on the average cost of erroneous algorithms is needed.
- In the original draft, s counts single-coordinate sensitivity. For disjoint sensitive blocks, the same common-coin coupling can be applied block by block, yielding b(u)≥(1−2u)bs(f). Therefore a−bs(f)=O(a/√k) is also sufficient. The 3kb cost of threefold majority is an expectation upper bound, and in the low-cost regime one can also use a Markov truncation at total cost 6kb/ε.
- We do not adopt inferences such as "the critical support must grow linearly," the abstract review criterion, or the claim that all polynomial batch sizes satisfy the original low-cost condition. The range of applicability given here is guaranteed by explicit inequalities.

## 6. Literature and Recomputations

- [Podder, Yao, and Ye](https://d-nb.info/1367163196/34) discuss fine-grained complexity of symmetric functions, including the regime where the success probability is close to 1/2. This note compares the single-copy expectation at error about 1/k with the hard budget for the entire batch.
- [Aaronson, Ben-David, and Kothari](https://arxiv.org/abs/1511.01937) provide a technique for extending partial functions to total functions. Transferring it to the present problem also requires controlling the additive error after fixing the leading coefficient; a separation only in the order of complexity is not enough.
- The total-function separation of [Ben-David and Kothari](https://arxiv.org/abs/2609.15063) shows that one cannot assume certificates are cheap without justification. The positive results above use only flipped neighbors and uniform suffixes.
- The [supplement](../../paper/boolean.pdf) and the [integer recomputations](../../paper/boolean_checks.mjs) cover both versions. The examples check only discrete inequalities and recurrences; they do not prove asymptotic limits. The literature search did not confirm priority.
