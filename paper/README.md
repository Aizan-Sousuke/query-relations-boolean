# A sharp finite-batch penalty for randomized query relations

Anonymous preprint package. The manuscript contains the proofs. No author, institution, or external endorsement is implied.

## Reproduction

The PDF was built on Windows with Node 26.14.0. The source is self-contained Typst. From this directory, run the following commands to use the same compiler.

~~~sh
npm install --no-save --no-package-lock @myriaddreamin/typst-ts-node-compiler@0.7.0
node build.cjs
node check.mjs
node boolean_checks.mjs
~~~

The two checks require only Node. The first checks Equation (13) using a dynamic program over candidate counts with integer arithmetic. Expected output is 2,268 comparisons, 1,159,340 memoized states and status ok. The values of n are 27, 28, 29, 32, 40, 64 and 100. For each k from 1 through 12, every budget from 0 through 4k is checked. The restriction on n ensures that the coefficient in Equation (12) is at most 3/4. This check is independent of epsilon and does not attempt to estimate the asymptotic coefficient from small k.

The second checks the supplement boolean.pdf. Its 256 comparisons use lengths 45, 50, 64 and 100, batch sizes 1 through 4 and budgets 0 through 6k. It also checks 105 threshold layers and 181,811 prefixes. The lower bound in Proposition A requires a promise. Proposition B concerns total functions.

For Proposition C, it checks 276 truth tables, 16,656 input/subcube pairs and 2,120 Kraft inequalities. For Proposition D it checks the interpolation and exponential-tail algebra numerically. The corrected supplementary manuscript distinguishes necessary conditions along divergent subsequences from sufficient criteria for an upper bound.

The recurrence counts correct input tuples under the uniform hard distribution. The two possible first-bit replies each lead to three residual triples. After one probe, exactly one of those triples produces agreement on the next probe, and two produce disagreement. For an untouched exclusion, probing one bit makes every hidden location solvable. Coins cannot improve average success over a deterministic optimum. Redundant probes can be deleted. These facts justify the state reduction in check.mjs.

This is an AI-assisted research manuscript. Confirm attribution, disclosure and submission requirements before any external submission. No originality guarantee or peer review is asserted.
