#set math.equation(numbering:"(1)")
#set document(title: "Boolean outputs and the finite-batch penalty", author: "Aizan Sousuke")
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
#align(center)[#text(size:19pt,weight:"bold")[Boolean outputs and the finite-batch penalty]
 
Aizan Sousuke #h(1em) $dot$ #h(1em) December 2026 \
Supplement to _A sharp finite-batch penalty for randomized query relations_ \
#text(size:10pt)[#link("mailto:bhhh08576@gmail.com")[bhhh08576\@gmail.com]]]
#v(6pt)
We use the notation and Lemma 2 of the main manuscript. Fix $0<eps<1$, set $delta=1-(1-eps)^(1/k)$, and let $a$ and $b(u)$ denote the optimal worst-input expected costs at zero and at pointwise error $u$. The first result removes multiple answers from the lower example. The second rules out the logarithmic loss for a class of total functions of unbounded input size.

= One bit of output with a promise
#stmt("Proposition A")[
There are partial Boolean functions $g_k$ with $1<=a<=17/3$ such that
$ R_eps(g_k^k)-k b(delta)=(sqrt(2)/3+o(1))sqrt(k ln k). $
]
Let $n=ceil(1/delta)>=4$ for large $k$. The output is the XOR of a three-bit majority and the decoded bit of a length-$n$ repetition word containing at most one corruption. Three distinct code probes suffice for certainty. One uniformly random code probe has error at most $delta$. Writing $m=8/3$, majority has zero-error cost $m$, so $b(delta)<=m+1$.

Use the independent product of uniform nonconstant triples and uniform true bits with exactly one uniformly placed corruption. Given a leaf, the two fields remain independent. If one field's answer is difficult to predict, revealing the other for free shows that predicting the XOR is at least as hard. With one code probe, posterior success for the decoded bit is $p=1-1/n$; with none it is $1/2$. An unresolved majority has posterior success at most $2/3$.

As in Section 4 of the main paper, sample a latent majority cost $C$ of two on agreement of the first two distinct probes and three otherwise, even if the probes are never made. This is valid by exchangeability, with agreement probability $1/3$. If a single-copy algorithm leaves majority unresolved or skips the code entirely, independence of the two fields given the leaf implies (by revealing the other field for free) that its conditional error is at least $1/3$ on that leaf. Such leaves have mass at most $3delta$. Elsewhere the cost is at least $C+1$. Since $C+1<=4$, we obtain $b(delta)>=m+1-12delta$ and hence $k b(delta)=k(m+1)+O_eps(1)$.

#pagebreak()
== The budget inequality
Let $S$ sum $k$ independent copies of $C+1$. For a deterministic tree of budget $B$, let $U$ count the blocks with unresolved majority or no code probe. Let $T$ count blocks outside that set with at least two distinct code probes. The budget pays at least $S-4U+T$. The conditional success probability on the transcript is at most
$ (2/3)^U p^(k-U-T) <= p^k e^(lambda(B-S))(2e^(5lambda)/3)^U, quad lambda=-ln p. $
The first bound uses only the transcript. The second is a pointwise comparison on the space extended by the latent costs. In particular it does not condition the posterior calculation on $S$.

For large $k$ the final factor's base is at most $3/4$. On $S>B$, we have $U>=1$ and $e^(lambda(B-S))<1$, so the right-hand side is at most $(3/4) p^k$; on $S<=B$, bounding $(3/4)^U<=1$ yields at most $p^k(1+(e^(lambda(B-S))-1)_+)$. Averaging over transcripts and coins yields
$ P("success") <= p^k (1+E[(e^(lambda(B-S))-1)_+] - 1/4 P(S>B)). $
The law of $S$ is the one in Theorem 3 of the main paper shifted by $k$. For clarity, put $sigma=sqrt(2)/3$. At $B=floor(k(m+1)+x sqrt(k ln k))$ with $0<x<sigma$, the expected positive part is $O_eps(sqrt((ln k)/k))$ since $lambda=O_eps(1/k)$ and the standard deviation of $S$ is $sigma sqrt(k)$. By Berry–Esseen and the normal tail estimate, $P(S>B)$ is of order $k^(-x^2/(2sigma^2))/sqrt(ln k)$ and dominates this error. As $p^k=1-eps+O_eps(1/k)$, the budget is insufficient.

For $x>sigma$ use exactly three code probes on $ceil(sqrt(k))$ blocks and one uniformly random probe on each other block. The probability of all code answers being right is at least $p^(k-ceil(sqrt(k)))$, which exceeds $1-eps$ by at least a positive constant depending on $eps$ times $1/sqrt(k)$ for large $k$. Independently, majority computation by random permutations overflows $k m+x sqrt(k ln k)$ with probability $o(1/sqrt(k))$ by the exponential moment calculation of Theorem 3. The extra code probes cost only $O(sqrt(k))$. Sending $x$ to $sigma$ from both sides proves Proposition A. $square$

*Boundary.* Extending the decoder to ordinary majority on arbitrary words would allow inputs on which a single random probe has error close to one half. Proposition A therefore does not establish a lower bound on the full cube.

#pagebreak()
= Disjoint thresholds on the full cube
#stmt("Proposition B")[
Let $F$ be the XOR of arbitrarily many nonconstant threshold gates on disjoint sets of literals, each variable occurring once. For $0<=u<=1$,
$ a-b(u)<=C a sqrt(u), quad R_eps(F^k)<= k b(delta)+O_eps(a sqrt(k)), $
where $C$ is absolute. Gate counts, arities and thresholds may vary with $k$.
]
Flip the input bits of negated literals. A gate on $n$ bits accepts weights at least $t$. Query in random order until $t$ ones or $n-t+1$ zeros have appeared. By inclusion coupling, the worst layers on each side have weights $t$ and $t-1$. Choose the side with $s=max(t,n-t+1)$ pivotal bits, and take a uniform input on that layer. Use independent layers for different gates.

Fix outside inputs and coins. Complete the adaptive order in each gate after stopping, omitting repetitions. The pivotal ranks form a uniform $s$-subset because the unobserved bits are exchangeable after every reply. Zero error requires every pivotal bit, since flipping any one changes the XOR. The last pivotal rank $J$ has mean $s(n+1)/(s+1)>=n/2$ by symmetry of the gaps. This also equals the worst mean of the random-order strategy, so $a$ is the sum of these means.

For any bounded-error strategy each pivotal bit is missed with probability at most $2u$, by running on a fixed input and its neighbor using the same coins. Write $Q$ for the gate's queries, $L=n-Q$ and $H_r$ for the number of pivots in the last $r$ ranks. Hence $M=H_L$ has $E M<=2s u$. Set
$ Z=max(\{0\} union \{r: H_r<r/4\}). $
For fixed $r$ the mean of $2^(r-H_r)$ is at most $(3/2)^r$: count all subsets of nonpivotal ranks, noting that a prescribed $j$-subset is nonpivotal with probability at most $2^(-j)$. Consequently $E Z^2<=sum_(r>=1) r^2 ((3/2)/2^(3/4))^r=:C_0<infinity$. If $M=0$, $J<=Q$. Otherwise $L<=4M+Z$. Cauchy–Schwarz gives
$ E (J-Q)_+ <= 4 E M+sqrt(C_0 P(M>0)) <=8s u+sqrt(2C_0 s u). $
Sum over gates under the common input law. Since each gate is nonconstant we have $1<=s<=n$ and hence $sqrt(s)<=s<=n$, while $0<=u<=1$ gives $u<=sqrt(u)$, so each gate contributes at most $(8+sqrt(2C_0)) n sqrt(u)$. The worst mean dominates this average, and $sum n<=2a$ proves the first claim. Apply Lemma 2 with $eta=eps/2$ and $b(d)<=a$, using $delta<=-ln(1-eps)/k$. Markov truncation absorbs the finitely many smaller $k$. $square$

#pagebreak()
== Extensions and sharpness
*More general symmetric gates.* Replace some threshold gates by arbitrary nonconstant symmetric functions. For each such gate choose an adjacent pair of weights $t-1,t$ giving different values. On the same chosen layer as before every pivot is still sensitive. The suffix estimate bounds the mean cost from below by $s(n+1)/(s+1)-O(n sqrt(u))$. Exact evaluation by reading the entire gate costs $n$, and
$ n-s(n+1)/(s+1)=(n-s)/(s+1)<1. $
The exact zero-error identity for thresholds need not be used for these gates. Writing $q$ for the number of replacements and summing the lower bounds against the product law gives
$ a-b(u)<=q+C a sqrt(u). $
Indeed we still have $a>=sum n/2$, and the sum of threshold optima plus the lengths of the replacement gates upper bounds $a$. The square-root upper remainder follows whenever $q=O(a/sqrt(k))$. In particular one arbitrary nonconstant symmetric gate of length $n>=sqrt(k)$ is covered. This does not settle every intermediate growth rate.

*Sharpness for small fixed error.* Take a single three-bit majority. Use the hard law of Proposition A without the code field. Let $S$ sum $k$ latent majority costs and let $U$ be the number of unresolved triples. Then $3U>=S-B$. The posterior estimate of Proposition A implies, for every $h>0$,
$ P("success")<=P(S<=B+h)+(2/3)^(h/3). $
With $h=k^(1/4)$ the central limit theorem gives a lower bound at every standardized budget strictly below the normal quantile $Phi^(-1)(1-eps)$. Independent random orders give the matching upper bound at every standardized budget strictly above it, by truncation. Since the mass of deterministic trees failing on the six-point support is at most $6delta$, $k b(delta)=8k/3+O_eps(1)$. Hence
$ R_eps(F^k)-k b(delta)=(sqrt(2)/3)Phi^(-1)(1-eps)sqrt(k)+o(sqrt(k)). $
This forces a positive square-root term for $eps<1/2$.

*Checks.* The supplement's script enumerates completed pivotal orders for $n<=14$. For Proposition A it separately optimizes the next probe under the product law, including the option to inspect either field in any block. It checks the success bound for 256 budgets and parameter choices in exact integer arithmetic. These are finite regression tests.

#pagebreak()
= An input-length independent condition
For a total Boolean function $f$ and an input $x$, let $M(x)$ count the inclusion-minimal sets $B$ of coordinates for which $f(x^B)!=f(x)$, where $x^B$ flips the coordinates in $B$. Write $M=max_x M(x)$.

#stmt("Proposition C")[
For every nonconstant total Boolean function,
$ M<=2^a, quad 0<=a-b(u)<=2u M a. $
Consequently $R_eps(f^k)<=k b(delta)+O_(eps,L)(a sqrt(k))$ whenever $M<=L sqrt(k)$. In particular it suffices that $a<=1/2 log_2 k + log_2 L$, regardless of the input length.
]
*Proof.* Fix $x$. On $x^B$ every correct deterministic tree must query every coordinate of $B$: deleting a single flip restores the original answer. Different minimal sets give distinct leaves, since they are incomparable and the tree queries a coordinate in their difference. Thus for every zero-error tree with path lengths $Q$,
$ sum_B 2^(-Q(x^B))<=1. $
Apply this prefix-code inequality before averaging over an optimal zero-error strategy. Each tree of positive mass is correct everywhere. Jensen's inequality gives $M(x) 2^(-a)<=1$.

Run a strategy attaining $b(u)$. At the end, inspect the subcube consistent with the transcript. If the function is constant there, return that value. Otherwise rerun a zero-error strategy with fresh coins. Nonconstant transcripts on $x$ leave some minimal set entirely unqueried: take an opposite completion and shrink its difference set by inclusion. For each fixed $B$ the probability of missing it is at most $2u$, by using the same coins on $x$ and $x^B$. A union bound therefore charges at most $2u M a$ expected recovery queries. Inspection costs no queries. Apply Lemma 2 as in Proposition B. $square$

The full cube matters when deleting a flip. For the promise of Proposition A the intermediate strings may be illegal. In particular, a full-cube counterexample with unbounded normalized excess in units of $sqrt(k)$ must have $a-1/2 log_2 k$ unbounded above. By contrast the promised family has bounded $a$.

*Checks.* We enumerated all 276 truth tables in one through three variables. For each input the script maximizes the Kraft sum recursively over all correct decision trees without redundant probes. It also checks the minimal-set characterization of ambiguity on every subcube containing that input.

#pagebreak()
= A joint restriction on possible counterexamples
The following refinement of Section 5.1 of the main paper retains the small expected cost in the exponential moment bound. It also applies to finite relations. Put $b=b(delta)$, $beta=b/a$ and $H=max(1,(1-beta)sqrt(k))$, assuming $a>0$.

#stmt("Proposition D")[
Uniformly in the task and $k>=2$,
$ (R_eps(f^k)-k b)/(a sqrt(k)) <= O_eps(1+sqrt(beta ln H)). $
In particular $b=O(a/ln k)$ suffices for a square-root remainder, as does $a-b=O(a/sqrt(k))$.
]
*Proof.* Set $eta=eps/(2H)$, $L=ln(1/eta)$, $d=1-(1-eps+eta)^(1/k)$ and $w=b(d)$. The interpolation inequality of the main paper and the mean value theorem give
$ 0<=k(w-b)<=k(a-b)eta/(eps(1-eps))<= a sqrt(k)/(2(1-eps)). $
For $w>0$ run the interrupted algorithm from Lemma 2 with
$ r=sqrt(k w/(a L)), quad s=1/(a(1+r)). $
The total cost $Y$ before budget truncation satisfies
$ ln E exp(s(Y-k w))<=k s^2 a w/(1-s a). $
Thus a tail probability at most $eta$ requires only the following sufficient additive allowance:
$ L/s + k s a w/(1-s a) = a L + 2 sqrt(k a w L). $
The original errors cost at most $eps-eta$. Rounding the combined budget up adds at most one query. If $w=0$, zero queries suffice. Dividing the total excess $k(w-b)+a L+2sqrt(k a w L)+1$ by $a sqrt(k)$ proves the claim since $L=ln(2/eps)+ln H <= ln(2/eps)+1/2 ln k$ and $w/a<=beta+1/(2(1-eps)sqrt(k))$, whence $sqrt((w/a)L)=O_eps(1+sqrt(beta ln H))$. $square$

Along any subsequence on which the left side diverges to positive infinity, $beta ln H$ must tend to infinity. In particular $b ln k/a$ and $(a-b)sqrt(k)/a$ must both diverge there. A positive lower bound of order $sqrt(ln k)$ on the left forces $beta$ bounded away from zero and $H>=k^gamma$ for some fixed $gamma>0$, eventually on that subsequence. These are necessary conditions only.

*Boolean corollary.* Let $r_0=b(1/3)$. If $r_0 (ln k)^2=O(a)$, the square-root bound follows. Indeed, take an odd number $j>=18 ln(k/eps)$ of independent runs, rounding up by less than two. By Hoeffding's inequality the majority error is at most $exp(-j/18)<=eps/k<=delta$. Thus $b<=j r_0$. This applies even when the constant-error algorithm uses a variable number of queries.

