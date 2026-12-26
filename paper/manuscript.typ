#set math.equation(numbering:"(1)")
#set document(title: "A sharp finite-batch penalty for randomized query relations", author: "Anonymous")
#set page(paper: "a4", margin: (x: 25mm,y: 24mm), numbering: "1", header: context if counter(page).get().first() > 1 {set text(size: 9pt); smallcaps[Randomized query relations] ; h(1fr); [Finite-batch bounds]; line(length:100%,stroke:0.4pt)})
#set text(size:11pt,lang:"en")
#set par(justify:true, leading:0.62em)
#set heading(numbering:"1.")
#show heading.where(level:1): set text(size:15pt)
#show heading.where(level:2): set text(size:12pt)
#let E = math.bb("E")
#let P = math.bb("P")
#let R = math.italic("R")
#let eps = math.epsilon
#let gap = math.Delta
#let stmt(title, body) = block(inset:(left:9pt),stroke:(left:1pt+rgb("#3f5976")),[*#title.* #body])
#align(center)[
#text(size:20pt,weight:"bold")[A sharp finite-batch penalty for \ randomized query relations]

Anonymous manuscript #h(1em) $dot$ #h(1em) December 2026 \
#link("mailto:bhhh08576@gmail.com")[bhhh08576\@gmail.com]
]
#v(5pt)
#block(inset: (x:12pt), width:100%)[
*Abstract.* How much worst-case query budget is needed to run $k$ copies of a small-error randomized algorithm whose cost is controlled only in expectation? For fixed joint error $0<eps<1$, the supremal normalized excess above $k$ times the single-copy expected cost at error $delta_k = 1-(1-eps)^(1/k)$ has exact order $sqrt(k ln k)$. The upper bound uses geometric interruption with zero-error recovery (leading constant at most $sqrt(2)$). The lower bound pairs a three-bit majority with a growing exclusion relation on a full Boolean cube; a latent-cost coupling rules out interleaving gains and gives the exact leading coefficient $sqrt(2)/3$. We also characterize relative convergence $R_eps(f^k)/(k a_f)->1$ for varying relations, isolate when the remainder drops to $O_eps(a_f sqrt(k))$, and derive quantitative fixed-task and fixed-distribution bounds via discounted tensorization.
]
= Introduction
Independently solving each instance with error at most $delta_k=1-(1-eps)^(1/k)$ gives joint success at least $1-eps$. This leaves no failure probability for a cutoff on total queries. Reserving a constant part of the error budget for that cutoff changes the single-copy optimization problem. For growing relations, that change can affect the first-order cost.

For a finite query relation $f$, write $b_f(u)$ for the minimum worst-input expected cost at pointwise error $u$, $a_f=b_f(0)$, and $R_eps(f^k)$ for the minimum hard budget at pointwise joint error $eps$. Define
$ gap_k(f) = (R_eps(f^k)-k b_f(delta_k))/a_f. $
#stmt("Theorem 1")[
For each fixed $0<eps<1$, as $k$ tends to infinity,
$ sup_(f: a_f>0) gap_k(f) = Theta_eps(sqrt(k ln k)). $
The supremum ranges over all finite relations and may use a different relation for each $k$. The assertion concerns the signed upper excess.
]
The lower example is a total relation on a Boolean cube with $a_f=11/3$ throughout, and its unnormalized excess divided by $sqrt(k ln k)$ tends to $sqrt(2)/3$. Thus even a bounded zero-error cost permits a logarithmic loss, whereas Section 6 shows any fixed relation incurs only $O_(f,eps)(sqrt(k))$. The accompanying supplement extends the $sqrt(k ln k)$ lower bound to partial Boolean functions and gives strong obstructions against total Boolean counterexamples.

*Organization.* Section 2 sets up the model and mixing interpolation; Sections 3–4 prove the upper bound (Lemma 2) and matching lower bound (Theorem 3); Section 5 characterizes relative convergence (Corollary 4) and square-root remainders; Section 6 treats fixed tasks and distributions; Section 7 records limitations and exact finite checks.

#pagebreak()
= Model and related work
An input is a string over finite alphabets, drawn from a finite nonempty domain which may encode a promise. A query reads one position. A relation assigns a nonempty subset of a finite answer alphabet to each input. Randomized algorithms are distributions on decision trees. In $f^k$ a query reads one position of one copy, the input ranges over the entire product domain, and all answers must be valid. Queries may be arbitrarily interleaved. All logarithms are natural.

At each input the probability of an invalid answer is at most the prescribed error. Expected cost means the maximum over inputs of the expected number of queries over the coins. A hard budget bounds the number on every path. We always return answers, including on truncation. Deleting repeated queries gives a finite strategy space of pure trees, so optima exist. If $a_f>0$, every zero-error tree needs at least one query and $a_f>=1$. We abbreviate $a=a_f$ and $b=b_f$.

== Relation to earlier bounds
Blais and Brody [1] studied strong direct sums and separations for randomized queries. Ben-David and Blais [2] established direct product theorems using discounted scores. We use their tensorization idea (Lemma 5) in Section 5 and include a proof for relations. A multiplicative comparison can absorb a term of size $sqrt(k ln k)$ when the reference cost is linear. Our question fixes its coefficient to one and asks for the remaining additive cost.

Suruga [3, Theorem 1] distinguishes individual error constraints from joint error. We use joint error throughout. Suruga [4, Theorem 1, (4)] identified the amortized expected cost at fixed joint error for a fixed relation. The hard-budget and distributional limits in [4, Section 1.4] motivate Section 6. Our extremal family varies with $k$ and addresses a distinct finite-batch question. We make no priority claim for discounted scores or for the elementary concentration tools used below.

== A useful interpolation
Mixing a $u$-error strategy with a zero-error strategy independently of the input gives, for $0<d<=u<=1$,
$ 0 <= b(d)-b(u) <= (1-d/u)(a-b(u)) <= a (u-d)/u. $ <mix>
In particular, $b(M/k)/a -> 1$ for every fixed $M>0$ if it holds for $M=1$, by monotonicity for $M<=1$ and @mix for $M>1$. This statement allows $f$ to vary.

#pagebreak()
= From expected cost to a hard budget
#stmt("Lemma 2")[
Let $f$ be a finite relation with $a_f>0$, and let $0<eta<eps$, $L=ln(1/eta)$, $k>=4L$, and $d=1-(1-eps+eta)^(1/k)$. Then
$ R_eps(f^k) <= ceil(k b(d)+3a sqrt(k L)). $
]
*Proof.* Fix an input. At each query of an optimal $d$-error algorithm, interrupt before the query with independent probability $1-e^(-s)$, where $0<s a<1$. On interruption, restart from scratch with an optimal zero-error strategy and fresh coins. Apply the same interruption rule to every recovery attempt until one finishes. A completed initial attempt keeps its answer.

Condition on the uninterrupted path of an attempt having length $q$. Weight an attempt of actual length $j$ by $e^(s j)$. Completion contributes exactly one to its exponential moment, since its probability is $e^(-s q)$. Interruptions contribute
$ sum_(j=0)^(q-1) e^(s j)e^(-s j)(1-e^(-s))=q(1-e^(-s))<=s q. $
For recovery attempts the expected weighted interruption contribution $h$ is at most $s a$. The exponential moment of all recovery queries is $sum_(j>=0) h^j <= 1/(1-s a)$, by summing over the number of interruptions. With the first attempt included the total cost $Y$ for a copy thus satisfies
$ E e^(s Y) <= 1+ (s b(d))/(1-s a) <= exp((s b(d))/(1-s a)). $
Empty recovery attempts can be removed by conditioning on passing the first interruption test. That test is input independent since a zero-error tree must query. This preserves the total cost and output law and ensures that after imposing a hard cutoff even a path with repeated restarts terminates.

Use independent coins across copies. Put $s=sqrt(L/k)/a$. By the exponential Markov inequality the probability that total cost exceeds $k b(d)+3a sqrt(k L)$ is at most
$ exp((k s^2 a b(d))/(1-s a)-3L) <= e^(-L). $
The probability of any wrong initial answer in the uninterrupted simulations is at most $1-(1-d)^k=eps-eta$. Recovery cannot add errors. Truncating at the stated budget and using the union bound proves the lemma. $square$

*Upper bound in Theorem 1.* Take $eta=1/sqrt(k)$ for sufficiently large $k$. Then $delta_k>=eps/k$ and the mean value theorem gives $delta_k-d<=eta/(k(1-eps))$. By @mix the increase in total expected cost is at most $a sqrt(k)/(eps(1-eps))$. Lemma 2 gives the claimed order. A fixed $eta$ instead gives a square-root remainder at the smaller error $d$.

The same proof gives a numerical upper constant. Keeping $s$ as above and replacing $3a sqrt(k L)$ by $a sqrt(k L)(1+1/(1-s a))$ still makes the exponent at most $-L$. Since $L=(ln k)/2$, this gives
$ limsup_(k -> infinity) (sup_(f:a_f>0) gap_k(f))/sqrt(k ln k) <= sqrt(2). $

#pagebreak()
= A family requiring the logarithm
Let $c=-ln(1-eps)$, $n=ceil(1/delta_k)$, $p=1-1/n$ and $lambda=-ln p$. For large $k$, $n>=2$ and
$ lambda=c/k+O_eps(k^(-2)), quad p^k >= 1-eps, quad p^k = 1-eps+O_eps(1/k). $ <round>
Indeed $0<=delta_k-1/n<=delta_k^2$, and $-ln(1-x)$ has bounded derivative near zero, whence $p^k = e^(-lambda k) = e^(-c + O_eps(1/k)) = 1-eps+O_eps(1/k)$.

Each copy $f_k$ takes an arbitrary string in $\{0,1\}^(3+n)$ split into two fields. Its first answer is the majority of the first three bits. Its second answer is an index in the last field of length $n$. When that field has weight one the index must avoid the one, and otherwise every index is valid. Queries read single bits. Under our hard distribution all fields are independent. Each triple is uniform on the six nonconstant strings and each exclusion field is uniform on the weight-one strings.

Read the triple in random order until two bits agree. On a nonconstant triple the cost $C$ is two with probability $1/3$ and three otherwise. Its mean is $m=8/3$ and its standard deviation is $sigma=sqrt(2)/3$. Constant triples cost two. Under the hard law a correct tree must read two bits and a third if they disagree, giving mean at least $m$. Exclusion requires one query for certainty, and one suffices by returning the queried position on a miss and another on a hit. Fixing either field and simulating its replies for free gives separate lower bounds on expected queries. Hence $a_(f_k)=m+1$.

Uniform guessing on exclusion costs nothing and fails with probability $1/n<=delta_k$. Further, fixing the exclusion input turns any feasible algorithm into a majority algorithm. A deterministic tree wrong on the six-point support fails with probability at least $1/6$. Thus the mass of such trees is at most $6delta_k$, giving
$ m(1-6delta_k)<=b_(f_k)(delta_k)<=m, quad k b_(f_k)(delta_k)=k m+O_eps(1). $ <base>

== Interleaving cannot offset the majority tail
Let $S$ be the sum of $k$ independent copies of $C$. For an arbitrary deterministic tree of budget $B$, let $T$ count exclusion queries and $U$ count unresolved majority fields at its final leaf. We couple its execution to $S$ as follows. Pre-sample, independently per triple, a fair first bit and an independent indicator of agreement of the first two distinct probes with probability $1/3$. If they agree the last bit is opposite, and if they disagree it is a fresh fair bit. Repeated probes reuse replies. These are exactly the conditional laws under uniform nonconstant triples, even for adaptive choices. Set latent costs to two on agreement and three otherwise, including for unqueried triples. A triple is resolved if its majority is fixed by the transcript on the support. Every resolved triple used at least its latent cost. Unresolved triples contribute at most $3U$. Therefore
$ T<=B-S+3U. $ <couple>

#pagebreak()
At a leaf the conditional law is uniform on a product of remaining candidate sets, since each transcript fixes only separate coordinate constraints. For an unresolved triple the best conditional success is $1/2$ before any probe, $2/3$ after one and $1/2$ after a disagreement. At least $k-T$ exclusion fields were untouched, so the conditional success probability is at most $(2/3)^U p^(k-T)$. This bound is a function of the leaf; we now bound that function pointwise on the enlarged probability space. By @couple,
$ (2/3)^U p^(k-T) <= p^k e^(lambda(B-S)) (2e^(3lambda)/3)^U. $
For large $k$, $2e^(3lambda)/3<=3/4$. On the event $S>B$, @couple with $T>=0$ forces $U>=1$, and since $e^(lambda(B-S))<1$ we obtain $e^(lambda(B-S))(3/4)^U <= 3/4 = 1 - 1/4$. On the complementary event $S<=B$, bounding $(3/4)^U<=1$ gives $e^(lambda(B-S))(3/4)^U <= 1 + (e^(lambda(B-S))-1)_+$. Combining both cases pointwise and averaging over transcripts and then coins yields
$ P("success") <= p^k (1+E[(e^(lambda(B-S))-1)_+] - 1/4 P(S>B)). $ <positive>

== The sharp coefficient
#stmt("Theorem 3")[
For the family above and every fixed $0<eps<1$,
$ R_eps(f_k^k)=k b_(f_k)(delta_k)+(sigma+o(1))sqrt(k ln k). $
]
*Lower bound.* Take $B=floor(k m+x sqrt(k ln k))$ with $0<x<sigma$. Since $S>=0$ we have $B-S<=B$, and $e^u-1<=e^(lambda B) u$ for $0<=u<=lambda B$. As $lambda B=O_eps(1)$, the positive-part expectation in @positive is at most
$ e^(lambda B)lambda E[(B-S)_+] <= e^(lambda B)lambda (abs(B-k m)+sigma sqrt(k))=O_eps(sqrt((ln k)/k)). $
By Berry–Esseen [5], the upper tail of $S$ differs from the normal tail at $x sqrt(ln k)/sigma$ by $O(k^(-1/2))$, including rounding. The normal tail there is of order $k^(-x^2/(2sigma^2))/sqrt(ln k)$, by integration over an interval of length reciprocal to the argument for the lower bound and the usual density bound for the upper bound. This dominates both errors. By @round and @positive average success is strictly less than $1-eps$, ruling out the budget. Let $x$ increase to $sigma$ and use @base.

*Upper bound.* Fix $x>sigma$. Solve $r=ceil(sqrt(k))$ exclusion fields exactly and guess the others independently. Their joint success is
$ p^(k-r) >= (1-eps) exp(lambda r) >= (1-eps)(1+c/(2sqrt(k))) $
for all sufficiently large $k$. Independently solve majority by random permutations with budget $ceil(k m+x sqrt(k ln k))$. Its cost before truncation is stochastically dominated by $S$ on every input. Since $C$ is bounded,
$ ln E exp(t(C-m))=sigma^2 t^2/2+O(t^3). $
The exponential Markov inequality at $t=x sqrt((ln k)/k)/sigma^2$ bounds the overflow probability by $exp(-x^2 ln k/(2sigma^2)+o(1))=o(k^(-1/2))$. Thus the product success is at least $1-eps$. The extra $r$ queries are lower order. Letting $x$ decrease to $sigma$ and invoking @base proves Theorem 3 and the lower half of Theorem 1. $square$

#pagebreak()
= Relative convergence for growing tasks
For a single input law $mu$, let $W_mu(t)$ be the maximum, over deterministic trees, of the mean of $e^(-t Q)$ times the indicator of a valid answer, where $Q$ counts queries. Let $V(t)=min_mu W_mu(t)$ and $K(t)=-ln V(t)$. Finite minimax identifies $V$ with the largest weighted success guaranteed on every input by a randomized tree.

For product laws the optimal discounted score is the product of the individual scores [2]. To see this, at a leaf the validity probabilities multiply. At a query only the queried factor changes conditionally. Apply induction on tree height, average its conditional optimum and multiply by $e^(-t)$. The resulting factor is bounded by its original optimum, since the same first query followed by optimal continuations is feasible. Independent optimal trees give equality. Applying this to a minimizing product of identical laws gives
$ R_eps(f^k) >= (k K(t)-c)/t. $ <disc>
For a tree attaining the minimax guarantee, interrupt before each query as in Lemma 2 (with survival probability $e^(-t)$) and return an arbitrary answer immediately on interruption. On a path of length $q$ the $j$-th query is made with probability $e^(-t j)$, so the expected cost is $sum_(j=1)^q e^(-t j)=(1-e^(-t q))/(e^t-1)$. Averaging over the tree gives error at most $1-V(t)$ and, since $E[e^(-t Q)]>=E[e^(-t Q) 1_("valid")]>=V(t)$, expected cost at most $(1-V(t))/(e^t-1)<=K(t)/t$ (using $1-x<=-ln x$ and $e^t-1>=t$). Hence $b(1-V(t))<=K(t)/t$. Jensen applied to a zero-error strategy yields $V(t)>=e^(-a t)$, so $K(t)<=a t$ and $1-V(t)<=a t$. Taking $t=u/a$ in @disc gives $b(u)<=b(1-V(t))<=K(t)/t$ and therefore
$ R_eps(f^k)/(k a)>=b(u)/a-c/(k u), quad 0<u<1. $ <lower>


#stmt("Corollary 4")[
For any sequence of finite relations with $a>0$ and $k -> infinity$,
$ R_eps(f^k)/(k a) -> 1 quad arrow.l.r.double quad b(1/k)/a -> 1. $
]
*Proof.* The upper bound of Theorem 1 gives a limit superior at most one. If the left side tends to one, use Lemma 2 with $eta=eps/2$. Its error $d<=ln(2)/k<1/k$, and @mix gives $a-b(d)>=k d(a-b(1/k))$ and $k d>=eps/2$. Hence the right side tends to one. Conversely, take $u=M/k$ in @lower, use @mix, then let the fixed constant $M$ grow. $square$

== When a square-root remainder suffices
A refinement of the upper bound accounts for the saving at the exact single-copy error. Write $D=a-b(delta_k)$, $X=D sqrt(k)/a$ and $H=max(1,X)$. For all sufficiently large $k$ depending only on $eps$,
$ gap_k(f)/sqrt(k) <= 1/(2(1-eps)) + 3 sqrt(ln(2H/eps)) + 1/sqrt(k). $

To see this, use Lemma 2 with $eta=eps/(2H)$. Its size condition holds uniformly since $H<=sqrt(k)$. As in Section 3 the sharper first inequality in @mix gives
$ k(b(d)-b(delta_k))<= k eta D/(eps(1-eps))<= a sqrt(k)/(2(1-eps)). $
Divide by $a sqrt(k)$ and use $a>=1$. Thus bounded $X$ suffices for a square-root upper remainder. In Theorem 3 the saving tends to one, and $X$ is of order $sqrt(k)$.

#pagebreak()
= Fixed relations and distributions
For a fixed input distribution $mu$ let $d$ be the minimum mean cost of a tree correct on its support. Denote by $D_eps^(mu^k)$ the least deterministic hard budget under average error at most $eps$ and by $overline(D)_eps^(mu^k)$ the least expected cost under the same error, allowing randomization as in [4, Section 2.3]. For a fixed finite relation,
$ D_eps^(mu^k)(f^k)=k d+O(sqrt(k)), quad overline(D)_eps^(mu^k)(f^k)=(1-eps)k d+O(sqrt(k)). $
Constants here may depend on the law, relation and error. Indeed an incorrect tree loses at least the mass of the smallest positive atom of $mu$, while a support-correct tree of depth at most the input length $B$ scores at least $e^(-t B)$. Hence for small positive $t$ only support-correct trees maximize $W_mu(t)$. Since $e^(-t Q)<=1-t Q+t^2 B^2/2$ for $0<=Q<=B$, averaging gives $W_mu(t)<=1-t d+t^2 B^2/2<=exp(-t d+t^2 B^2/2)$, so $-ln W_mu(t)>=t d-t^2 B^2/2$. For a success event $A$ of probability $s>=1-eps$, tensorization and conditional Jensen give
$ s exp(-t E[Q mid A]) <= E[e^(-t Q) 1_A] <= W_mu(t)^k. $
Take $t=1/sqrt(k)$. The conditional mean is at least $k d-O(sqrt(k))$. It lower bounds the hard budget, and its product with $s$ lower bounds the full mean. For the hard upper bound repeat the optimal deterministic tree independently on the product input and truncate at $ceil(k d+B sqrt(k/eps))$ by Chebyshev. For the expected upper bound run all trees with probability $1-eps$, guessing otherwise.

== A quantitative fixed-task comparison
Fix a relation with $a>0$ and input domain of cardinality $H$. Every deterministic tree that errs somewhere fails with probability at least $1/H$ on a uniform input. A strategy feasible at error $u$ thus places mass at most $H u$ on such trees. Conditioning on the other trees yields a zero-error strategy when $H u<1$. Since query counts are nonnegative, taking the worst input shows $b(u)>=(1-H u)a$. Put $u=1/sqrt(k)$ in @lower and use Lemma 2 with fixed $eta=eps/2$ on the upper side. We obtain
$ R_eps(f^k)=k a+O_(f,eps)(sqrt(k)). $
For $a=0$ the claim is immediate. Also $k b(delta_k)=k a+O_(f,eps)(1)$. Thus the logarithmic penalty in Theorem 1 is specific to uniformity over changing tasks. In our construction even the support of the chosen single-copy law grows linearly, and the conditioning estimate cannot force $b(delta_k)$ to approach $a$.

 These three limits address the cases of [4, Theorem 1, (3), (5), (6)] for positive fixed error below one.

#pagebreak()
= Limitations and reproducibility
The example exploits a growing answer set and two separate fields. Its exclusion field has a zero-query success probability just above the required threshold for the entire batch. Extra queries buy only a small increase in that success, whereas the majority cost fluctuates independently. This mechanism does not give a matching example for total single-valued Boolean functions (see the accompanying supplement for a matching partial Boolean example and structural obstructions in the total Boolean case). Other open questions include the best universal leading constant in Theorem 1—currently bracketed between $sqrt(2)/11$ (from $sigma/a = (sqrt(2)/3)/(11/3)$) and $sqrt(2)$—and lower bounds for the signed difference at the exact error parameter.

The accompanying script checks small cases by integer arithmetic. Under the hard law, let $i,j,r$ count triples with zero probes, one probe and a disagreement, respectively. With $l$ untouched exclusions the best immediate success is
$ 2^(-i-r)(2/3)^j p^l. $
A first probe moves a triple from $i$ to $j$. A second resolves it with probability $1/3$ and otherwise moves it to $r$. A third resolves disagreement. One query resolves an exclusion. Maximizing over these actions checks @positive for 2,268 parameter combinations using exact integers. These calculations illustrate the bounds; the proofs do not assume that small instances are representative.

*Disclosure.* This anonymous research manuscript was developed with generative AI for mathematical derivations, checking, programming and drafting. The reported computational checks are finite. The manuscript has not undergone external peer review.

#heading(numbering:none)[References]
#set par(hanging-indent:1.6em)
[1] Eric Blais and Joshua Brody. _Optimal Separation and Strong Direct Sum for Randomized Query Complexity._ 2019. #link("https://arxiv.org/abs/1908.01020")[arXiv:1908.01020].

[2] Shalev Ben-David and Eric Blais. _Direct Product Theorems for Randomized Query Complexity._ 2025. #link("https://arxiv.org/abs/2512.08268")[arXiv:2512.08268].

[3] Daiki Suruga. _Direct sum theorems beyond query complexity._ 2024. #link("https://arxiv.org/abs/2408.15570")[arXiv:2408.15570].

[4] Daiki Suruga. _Zero-error expectation equals amortized query complexity._ 2026. #link("https://arxiv.org/abs/2608.04152")[arXiv:2608.04152].

[5] Andrew C. Berry. The accuracy of the Gaussian approximation to the sum of independent variates. _Transactions of the American Mathematical Society_ 49 (1941), 122–136.

