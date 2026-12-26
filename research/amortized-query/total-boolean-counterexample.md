# A Direct-Sum Counterexample for Promise-Free Total Boolean Functions: Balanced Pointer Functions

Date: 2026-12-23. This continues `single-valued-counterexample.md`. The previous paper's `Gap_n` still restricted inputs to the empty set and sets of size at least half. This paper removes that restriction: we construct a family of single-valued Boolean functions `G_{n,n}` defined on the entire Boolean cube, whose zero-error complexity is `Ω(n²)`, while a constant-error randomized algorithm needs only `Õ(n)`; after batch amplification with `k=n`, we obtain `R_ε(G_{n,n}^n)=Õ_ε(n²)=o(n a(G_{n,n}))`.

Here we use a GPW-type balanced pointer function as the single-block separation engine; the new part is connecting it to a counterexample for batch direct sum.

## 1. Explicit total Boolean function `g_{n,n}`

Fix an even `n`. Take a balanced directed binary tree `T` with `n` leaves, labeled `1,...,n` from left to right, of height `O(log n)`. For leaf `j`, let `T(j)∈{L,R}^{O(log n)}` be the path from the root to leaf `j`.

In each cell of the grid `M=[n]×[n]`, place a symbol

\[
(v,\ell,r,p)\in\{0,1\}\times(M\cup\{\bot\})^3.
\]

where `v` is the value, `ell` and `r` are left/right pointers, and `p` is a back pointer. Define `g_{n,n}(x)∈{0,1}`: it outputs `1` if and only if all four conditions below hold simultaneously, and outputs `0` otherwise:

1. Exactly one column `b∈[n]` (the marked column) has `v=1` in all `n` of its cells;
2. In column `b`, exactly one cell `a` has a tuple different from `(1,\bot,\bot,\bot)`; call `a` the special cell;
3. For every unmarked column `j≠b`, starting from `a` and following the left/right pointers along the path `T(j)` must reach, without interruption, a cell `ell_j` of value `0` in column `j`;
4. The set
   \[
   G=\{j∈[n]\setminus\{b\}: p(\ell_j)=a\}
   \]
   has size exactly `n/2`.

This is a Boolean function with a deterministic output for every assignment of cells, so there is no promise.

## 2. Superlinear separation between two complexities for a single block

Let `R_0^{cell}` and `R_1^{cell}` be the zero-error and one-sided-error randomized query complexities when one query may read an entire cell. When `m=n`, the balanced pointer function satisfies

\[
R_0^{cell}(g_{n,n})=\Omega(n^2),
\qquad
R_1^{cell}(g_{n,n})=\widetilde O(n).
\tag{1}
\]

### 2.1 One-sided-error upper bound

A positive input has exactly `n/2` good columns, namely `G` in condition 4; a negative input has no good column. We construct a deterministic subroutine `Good(j)` that exactly decides "the input is positive and `j∈G`," using `O(n log n)` queries in total.

Let `h_k=O(log n)` be the depth of leaf `k` in the tree, and let `col(a)` be the column containing cell `a`. The algorithm is as follows:

1. Scan all `n` cells of column `j`. For each cell `z` with value `v=0` and back pointer `\pi(z)∈M`, add `\pi(z)` to the candidate cell set `C`. Let `B=\{col(a):a∈C\}`. If `C` is empty, reject.
2. While `|B|≥2`, pick any `a∈C`, let `b=col(a)`, and pick any `k∈B\setminus\{b\}`. Starting from `a`, read the left/right pointers along `T(k)`: if one can walk all `h_k` steps without interruption and the endpoint lies in column `k` with value `0`, then column `k` contains a zero and cannot be an all-`1` column, so delete from `C` all candidates in column `k` and set `B:=B\setminus\{k\}`; otherwise candidate `a` cannot be the special cell, so delete `a`, and if column `b` has no candidates left, also set `B:=B\setminus\{b\}`. Each test deletes at least one candidate, so there are at most `|C|≤n` rounds; each round makes at most `h_k=O(log n)` cell queries, for `O(n log n)` queries in total.
3. If `C` is empty when the loop ends, reject. Otherwise `B` contains only one column `b`. Scan all `n` cells of column `b`, checking that all values are `1` and that exactly one cell `a` has a tuple different from `(1,\bot,\bot,\bot)`; if not, reject.
4. Starting from `a`, for every `k\ne b`, walk along `T(k)` to the endpoint `z_k`. Require each walk to be uninterrupted, with `z_k` in column `k` and `v(z_k)=0`. Let
   \[
   G_a=\{k\ne b:\pi(z_k)=a\}.
   \]
   Finally check `|G_a|=n/2`, `j\ne b`, and `j∈G_a`; accept only if all pass, otherwise reject.

**No false positives.** When `Good(j)` accepts, steps 1–4 directly verify conditions 1–4 of the function definition; step 2 never treats an unconfirmed cell as a positive condition, but only deletes impossible objects, so acceptance by `Good(j)` implies `g_{n,n}=1` and `j∈G`.

**Positive inputs always pass.** Suppose the input is positive and `j∈G`, with unique special cell `a^*` and marked column `b^*`. Conditions 3 and 4 imply that column `j` has an endpoint `z_j` with `v(z_j)=0` and `\pi(z_j)=a^*`, so after step 1, `a^*∈C`. During the candidate-elimination loop:

- If the tested candidate is `a^*`, the chosen `k\ne b^*`, and condition 3 guarantees that walking from `a^*` along `T(k)` reaches a zero cell in column `k`; hence only candidates in column `k` are deleted, and `a^*` is not deleted;
- If a test succeeds and deletes all candidates in column `k`, then column `k` contains a zero; but column `b^*` is all `1`s, so `k=b^*` is impossible, and `a^*` is still not deleted;
- If a test fails, only the tested candidate is deleted; by the previous item it cannot be `a^*`.

Therefore, when the loop ends, `C` is nonempty and contains only candidates from the marked column `b^*`, and `a^*∈C`. Step 3 finds the unique `a^*` by conditions 1 and 2, and step 4 passes by conditions 3 and 4 and `j∈G`. Hence `Good(j)` exactly decides the predicate "`g_{n,n}=1` and `j∈G`," using `O(n log n)` queries.

Choose `j∈[n]` uniformly at random and run `Good(j)`. A negative input has no good columns, so it is never falsely accepted; a positive input has exactly `n/2` good columns, so the missed-detection probability is `1/2`. This is a randomized algorithm with one-sided error `1/2`, making at most `O(n log n)` cell queries per run. Repeating it independently twice and accepting if either run accepts, negative inputs are still never falsely accepted, while the error probability on positive inputs drops to `(1/2)^2=1/4`, with the query count still `O(n log n)=Õ(n)`. Denote this one-sided-error `1/4` algorithm by `A`.

### 2.2 Zero-error lower bound: complete proof

We prove below that `R_0^{cell}(g_{n,n})≥n²/64` holds for every even `n≥8`. To highlight the structure, the numbers of rows and columns are fixed to the even number `n` throughout, and we write the threshold as `r=n/2`.

#### Hard distribution

Each negative input is given by a function `ell:[n]→[n]`:

\[
x_{i,j}=
\begin{cases}
(0,\bot,\bot,\bot),& i=\ell(j),\\
(1,\bot,\bot,\bot),& i\ne\ell(j).
\end{cases}
\tag{2}
\]

Let `ell(1),...,ell(n)` be drawn independently and uniformly from `[n]`, and denote the resulting distribution by `\mathsf{hard}`. Every such input has exactly one zero in each column and all pointers null, so it is certainly a negative input.

#### Claim 1: Any transcript that does not meet the rejection conditions can always be completed to a positive input

Suppose that in some transcript:

- only `z<r` zeros have been found;
- the total number of queries satisfies `q≤n(n-1)-2n`.

Let `B` be the set of columns in which no zero has been found yet; then `|B|=n-z≥r+1`. Pick `b∈B`, then pick `G⊆B\setminus\{b\}` with `|G|=r`.

Delete leaf `b` from tree `T`, keeping all internal nodes, to obtain `T'`; set the pointers leading to the deleted leaf to `\bot`. For every `j\ne b`, the original path `T(j)` still exists in full, because it does not pass through another leaf `b`.

Refill the grid as follows to obtain an input `y`:

1. Let the special cell be `a=(\ell(b),b)`, set its value to `1`, set its left and right pointers to the two children of the root of `T'` (a missing child is `\bot`), and set its back pointer to `\bot`;
2. For each `j\ne b`, place leaf `j` of `T'` in cell `(\ell(j),j)` with value `0` and left/right pointers `\bot`;
3. Place the `n-2` internal nodes of `T'` other than the root into unqueried non-leaf cells, all outside column `b`; for an internal node `u` placed in cell `pos(u)`, fill that cell with `(0,\operatorname{pos}(u_L),\operatorname{pos}(u_R),\bot)`, with missing children written as `\bot`;
4. For `j∈G`, set the back pointer in the leaf cell equal to `a`; for all other leaves `j\ne b` (including `j\notin B`), set the back pointer to `\bot`;
5. Fill all remaining cells with `(1,\bot,\bot,\bot)`.

It remains to check that step 3 has enough empty cells. Outside column `b` there are `n(n-1)` cells, of which `n-1` are fixed leaf positions, so there are `(n-1)^2` non-leaf cells. At most `q` have been queried, and the number of unqueried non-leaf cells is at least

\[
(n-1)^2-q
\ge (n-1)^2-\bigl(n(n-1)-2n\bigr)
=n+1>n-2.
\]

so the internal nodes certainly fit.

Now check each item:

- **Consistency with the transcript.** Queried zero cells all lie in columns `j\notin B` and remain `(0,\bot,\bot,\bot)`; queried `1` cells remain `(1,\bot,\bot,\bot)`. `G⊆B` ensures that the zero cells in `G` have not been queried; `b∈B` ensures that `a=(\ell(b),b)` has not been queried; internal nodes are placed only in unqueried cells.
- **Condition 1.** Column `b` is all `1`s, and every column `j\ne b` has a leaf cell of value `0`, so exactly one column is all `1`s.
- **Condition 2.** In column `b`, only `a` has a tuple different from `(1,\bot,\bot,\bot)`.
- **Condition 3.** Walking from `a` along the original path `T(j)` reaches exactly `(\ell(j),j)`, a leaf of value `0`.
- **Condition 4.** The leaves whose back pointer equals `a` are exactly `G`, whose size is `r=n/2`.

Thus `y` is a positive input yet is completely consistent with the original query transcript. Therefore, if a zero-error deterministic tree rejects on a hard-distribution input, it must already have found at least `r` zeros or have queried more than `n(n-1)-2n` cells.

#### Claim 2: Single-step expected increment of the potential function

Fix any deterministic zero-error decision tree `\mathcal D`; we may assume it does not query the same cell twice. After `t` queries on input `x`, define:

- `k_j(t,x)`: the number of queried cells in column `j`;
- column `j` is called fallen if a zero has already been found in column `j`, or if `k_j(t,x)>n/2`;
- `A_t(x)`: the number of fallen columns;
- `B_t(x)=\sum_{j\ {\rm unfallen}} k_j(t,x)`: the cumulative number of queries in currently unfallen columns;
- `I_t(x)=A_t(x)+\frac2n B_t(x)`.

If the tree has already halted before step `t`, it makes no further queries, and we keep `I_t` unchanged.

**Claim:**

\[
\mathbb E_{x\sim\mathsf{hard}}\!\left[I_{t+1}(x)-I_t(x)\right]\le\frac4n.
\tag{3}
\]

At any decision-tree node at depth `t`, fix the input equivalence class reaching that node. Suppose the next query is cell `(i,j)`, and the node has not halted. Then `k_j` and which columns are fallen depend only on the existing transcript. There are three cases:

1. **Column `j` has already fallen.** The new query changes neither `A` nor `B`, so `ΔI=0`.

2. **Column `j` has not fallen, but the query count after the query exceeds `n/2`.** Since `n` is even and the column had not fallen before the query, we must have `k_j=n/2`. Regardless of the answer, after the query column `j` falls because the query count becomes `n/2+1`:
   \[
   A_{t+1}=A_t+1,\qquad B_{t+1}=B_t-\frac n2,
   \]
   so
   \[
   \Delta I=1-\frac2n\cdot\frac n2=0.
   \]

3. **Column `j` still has at most `n/2` queries after the query.** Then `k_j≤n/2-1`, and no zero has been found in column `j`. Given the existing transcript, `\ell(j)` is uniform over the remaining `n-k_j` row indices, so the probability that the next query hits a zero is
   \[
   p=\frac1{n-k_j}≤\frac1{n/2+1}<\frac2n.
   \]

   - Hit a zero: column `j` newly falls, `A` increases by `1`, and `B` decreases by the previous `k_j` queries, so
     \[
     \Delta I=1-\frac2n k_j\le1.
     \]
   - Miss a zero: `A` is unchanged and `B` increases by `1`, so `\Delta I=2/n`.

   Taking conditional expectation:
   \[
   \mathbb E[\Delta I\mid\text{current node}]
   \le p\cdot1+(1-p)\cdot\frac2n
   \le\frac2n+\frac2n=\frac4n.
   \]

The three cases cover all nodes; averaging over the input equivalence class yields the increment bound (3).

#### Completing the lower bound from the potential function

Initially `I_0=0`; applying the increment bound (3) repeatedly and summing gives

\[
\mathbb E_{\mathsf{hard}}[I_t]\le\frac{4t}{n}.
\tag{4}
\]

Take

\[
t_0=\left\lfloor\frac{n^2}{16}\right\rfloor.
\]

Substituting into (4):

\[
\mathbb E_{\mathsf{hard}}[I_{t_0}]\le\frac n4.
\]

By Markov's inequality,

\[
\Pr_{\mathsf{hard}}\!\left[I_{t_0}\ge\frac n2\right]
\le
\frac{n/4}{n/2}
=\frac12.
\tag{5}
\]

Consider the event `I_{t_0}<n/2`. On this event:

- `A_{t_0}≤I_{t_0}<n/2`, so fewer than `n/2` zeros have been found by the `t_0`-th query;
- If the algorithm halts at or before the `t_0`-th query, then the total number of queries at halting is at most `t_0`. For `n≥8`,
  \[
  t_0=\left\lfloor\frac{n^2}{16}\right\rfloor≤n^2-3n=n(n-1)-2n.
  \]
  so at halting both "fewer than `n/2` zeros found" and "at most `n(n-1)-2n` queries" hold; by Claim 1 there should exist a positive input consistent with the history, so outputting `0` must be wrong—a contradiction.

Hence, on hard-distribution inputs, which occur with probability at least `1/2`, the algorithm must make at least `t_0` queries before it can reject. For all `n≥8`,

\[
\mathbb E_{\mathsf{hard}}[Q_{\mathcal D}]
\ge
\frac12\left\lfloor\frac{n^2}{16}\right\rfloor
\ge\frac{n^2}{64}.
\tag{6}
\]

Finally apply Yao's principle. Almost every random-coin outcome of any zero-error public-coin randomized algorithm `\mathcal A` is a zero-error deterministic tree, so

\[
a(g_{n,n})
=\max_x\mathbb E_{\mathcal A}[Q_{\mathcal A}(x)]
\ge
\mathbb E_{x\sim\mathsf{hard}}\mathbb E_{\mathcal A}[Q_{\mathcal A}(x)]
\ge\frac{n^2}{64}.
\tag{7}
\]

This proves

\[
\boxed{R_0^{cell}(g_{n,n})\ge\frac{n^2}{64}=\Omega(n^2).}
\tag{8}
\]

## 3. Encoding as promise-free Boolean variables

Each pointer belongs to `M∪{\bot}`, whose size is `n²+1`, and can be encoded with

\[
\ell_n=\left\lceil\log_2(n^2+1)\right\rceil
\]

bits; each cell has one additional value bit. Thus each `g_{n,n}` instance is a Boolean string of length

\[
N_n=n^2(3\ell_n+1)=O(n^2\log n)
\]

Pointer codes outside the valid range are uniformly interpreted as `\bot`. The resulting

\[
G_{n,n}:\{0,1\}^{N_n}\to\{0,1\}
\]

is defined everywhere on the entire cube, has a unique output, and is still a promise-free total Boolean function.

One full cell query can be simulated by `3ell_n+1=O(log n)` bit queries; conversely, one bit query is subsumed by one cell query. Therefore

\[
\boxed{
\begin{aligned}
a(G_{n,n})&=R_0(G_{n,n})\ge R_0^{cell}(g_{n,n})=\Omega(n^2),\\
R_{1/4}(G_{n,n})&=\widetilde O(n),\\
D(G_{n,n})&\le N_n=O(n^2\log n).
\end{aligned}}
\tag{9}
\]

## 4. Batch direct-sum counterexample

First compute the cost in the bit-query model. Each cell encoding has length `1+3\ell_n=O(log n)` bits, so each cell query of `A` can be simulated by `O(log n)` bit queries. Let the single-block worst-case bit-query count of `A` be

\[
r_n=O(n\log^2 n)=\widetilde O(n).
\]

Now fix batch size `k` and error parameter `\varepsilon∈(0,1)`. For each of the `k` blocks, run `A` independently

\[
t=\left\lceil\log_4\frac{4k}{\varepsilon}\right\rceil=O\left(\log\frac{k}{\varepsilon}\right)
\]

times and accept if any run accepts. For a single block:

- If the block is a negative input, every run of `A` rejects, so the block is never falsely accepted;
- If the block is a positive input, an error occurs only if all `t` runs reject, with probability at most
  \[
  (1/4)^t
  \le (1/4)^{\log_4(4k/\varepsilon)}
  =\frac{\varepsilon}{4k}.
  \]

Each block makes at most `t r_n` bit queries, and this upper bound holds for every random-coin outcome and every input. After running independently on the `k` blocks, a batch error can only come from some positive block being rejected in all runs; by the union bound, the batch error probability is at most

\[
k\cdot\frac{\varepsilon}{4k}=\frac{\varepsilon}{4}<\varepsilon.
\]

Hence there is a batch algorithm with hard query budget `k t r_n`, so

\[
R_\varepsilon(G_{n,n}^k)
\le
k\,t\,r_n
=
O_\varepsilon\!\left(k n\log^2 n\log\frac{k}{\varepsilon}\right)
=\widetilde O_\varepsilon\!\left(k n\log\frac{k}{\varepsilon}\right).
\tag{10}
\]

Take batch size `k=n`. By (8), (9), and (10),

\[
R_\varepsilon(G_{n,n}^n)
=O_\varepsilon\!\left(n^2\log^2 n\log\frac n\varepsilon\right)
=\widetilde O_\varepsilon(n^2),
\qquad
a(G_{n,n})\ge\frac{n^2}{64},
\]

and therefore

\[
\boxed{
\frac{R_\varepsilon(G_{n,n}^n)}{n\,a(G_{n,n})}
\le
O_\varepsilon\!\left(
\frac{\log^2 n\log(n/\varepsilon)}{n}
\right)
\longrightarrow0.
}
\tag{11}
\]

Moreover,

\[
D(G_{n,n})\le N_n=O(n^2\log n),
\qquad
D(G_{n,n})\sqrt n=O(n^{2.5}\log n)=o(n^3).
\]

Thus for any constant `C>0`, the additive direct-sum bound

\[
R_\varepsilon(f^k)\ge k a(f)-C D(f)\sqrt k
\]

at `k=n` would require

\[
R_\varepsilon(G_{n,n}^n)
\ge
n\,a(G_{n,n})-C D(G_{n,n})\sqrt n
=\Omega(n^3),
\]

but the explicit upper bound on the left is `\widetilde O_\varepsilon(n^2)=o(n^3)`, a contradiction. Hence such additive `O(D\sqrt k)` bounds also fail for promise-free total Boolean functions.

After fixing `n`, comparing the upper bounds, when `t r_n` reaches `D(G_{n,n})=O(n^2\log n)` of the deterministic zero-error algorithm, one can switch directly to that zero-error algorithm and return to the fixed single-block scale. Since `r_n=O(n\log^2 n)`, the corresponding transition scale is approximately

\[
k\asymp \exp\!\left(\Omega\!\left(\frac{n}{\polylog n}\right)\right),
\]

while this paper takes `k=n`, far below the exponential transition scale; thus this gives a uniform counterexample when `n` and `k` grow together, and does not conflict with the limit theorem for fixed `n` and `k→∞`.

## 5. Scope of propagation

- `G_{n,n}` is defined on the entire Boolean cube, and every input outputs a Boolean value;
- queries are encoded bit coordinates, in the standard decision-tree model;
- there is no promise, no multi-output valid relation, and no auxiliary input;
- the lower bound `Ω(n²)` is an unconditional randomized zero-error query lower bound, and the upper bound `Õ(n)` is an explicit randomized query algorithm.

## 6. Reproduction

- `research/amortized-query/total_boolean_counterexample.mjs` implements the cell definition, balanced-tree path traversal, full positive/negative decision procedure, and `Good(j)` candidate elimination; it checks 1,020 `Good(j)` decision comparisons, 192 randomly perturbed inputs, elimination rounds with junk candidates, the zero-error potential-function constant and the batch union bound, and retains 8 basic positive/negative checks;
- results are written to `research/amortized-query/total_boolean_results.json`;
- running `node research/amortized-query/verify-all.mjs` performs a full recalculation together with the fixed finite tasks, `Search_n`, `Exclude_n`, and `Gap_n`, and writes the summary to `verification-summary.json`.