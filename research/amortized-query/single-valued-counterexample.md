# 单值函数直和反例：密度间隙函数 `Gap_n`

日期：2026-12-23。承接 `general-profile.md`。本文回答“多输出反例是否能避开单值限制”：不能。即使输出只有一位、函数在输入集上处处有定义，批量复杂度仍可严格小于 `k a(f)`。

## 1. 密度间隙任务

取偶数 `n≥4`，令 `r=n/2`。定义有限输入集

\[
\mathcal X_n=\{S\subseteq[n]: |S|=0\ \text{或}\ |S|\ge r\},
\]

以及单值布尔函数

\[
g_n:\mathcal X_n\to\{0,1\},\qquad
g_n(S)=
\begin{cases}
0,&S=\varnothing,\\
1,&|S|\ge r.
\end{cases}
\tag{1}
\]

允许的查询是成员查询“`j∈S` 吗？”。这是有限输入集上的完全单值函数，不是多输出关系。

## 2. 零错误复杂度精确值

先看空输入 `S=∅`。任意零错误确定性树在这条全零回答路径结束时，若只查了至多 `r-1` 个坐标，则至少还剩 `n-r+1=r+1` 个未查坐标，可任取其中 `r` 个组成合法集合 `S'`。`S'` 在所有已查坐标上也回答 `0`，与空集产生同一叶子，但

\[
g_n(\varnothing)=0\ne1=g_n(S'),
\]

矛盾。因此空输入路径必须查询至少 `r+1` 个坐标，故

\[
D(g_n)\ge r+1.
\]

反过来，固定查询任意 `r+1` 个坐标：只要看见一个 `1` 就输出 `1`，若全是 `0` 就输出 `0`。若某个合法 `S` 在这 `r+1` 个坐标上全为 `0`，则 `S` 只能位于剩余 `r-1` 个坐标中，与 `|S|≥r` 矛盾。因此该确定性树零错误，且最多查询 `r+1` 位。于是

\[
\boxed{a(g_n)=D(g_n)=r+1=\frac n2+1.}
\tag{2}
\]

随机化也不能改善下界：在空输入上，每一个随机币结果对应一条仍须正确的确定性路径，都必须查询至少 `r+1` 位，所以期望也至少是 `r+1`。

## 3. 批量小错误上界

对每块独立均匀有放回采样 `q` 个坐标：

- 若采到任何 `1`，输出 `1`；
- 否则输出 `0`。

空输入永远输出正确。非空合法输入满足 `|S|≥r=n/2`，故漏掉全部 `1` 的概率至多

\[
\left(1-\frac{|S|}{n}\right)^q\le 2^{-q}.
\tag{3}
\]

对 `k` 块并行使用同一方案，取

\[
q=\left\lceil\log_2\frac{k}{\varepsilon}\right\rceil.
\]

由并集界，整批至少一块出错的概率不超过 `k 2^{-q}≤epsilon`，且每个随机币结果上的硬查询预算都是 `kq`。若 `q>r+1`，直接改用上节的 `r+1` 次确定性策略。因此

\[
\boxed{
R_\varepsilon(g_n^k)\le
k\min\left\{r+1,\left\lceil\log_2\frac{k}{\varepsilon}\right\rceil\right\}.
}
\tag{4}
\]

## 4. 直接和与通用剖面同时失败

取并行块数 `k=n`。由式 (2)、(4)，

\[
\frac{R_\varepsilon(g_n^n)}{n}
\le
\left\lceil\log_2\frac n\varepsilon\right\rceil,
\qquad
a(g_n)=\frac n2+1.
\]

于是

\[
\boxed{
\frac{R_\varepsilon(g_n^n)}{n\,a(g_n)}
\le
\frac{\lceil\log_2(n/\varepsilon)\rceil}{n/2+1}
\longrightarrow0.
}
\tag{5}
\]

这比多输出反例更强：比值不仅不趋于 `1`，而是趋于 `0`；同时 `R_\varepsilon(g_n^n)=O_\varepsilon(n\log n)`，而 `ka(g_n)~n^2/2`。因此

\[
R_\varepsilon(f_n^k)\ge k a(f_n)-O(D(f_n)\sqrt k)
\]

在单值布尔函数上也会失败（取 `k=n` 即可）。

从剖面看，固定采样 `q` 次的算法对每个输入至少以概率 `1-2^{-q}` 正确且恰好查询 `q` 次，故

\[
V_{g_n}(t)\ge(1-2^{-q})e^{-qt},
\qquad
K_{g_n}(t)\le qt-\ln(1-2^{-q}).
\]

取 `t=1/n` 和 `q=\lceil\log_2(n/\varepsilon)\rceil`，有 `2^{-q}≤epsilon/n`，从而

\[
\frac{K_{g_n}(1/n)}{1/n}
\le
\left\lceil\log_2\frac n\varepsilon\right\rceil+O(\varepsilon)
=O_\varepsilon(\log n),
\]

而 `a(g_n)~n/2`。正是 `K_{g_n}(t)/t` 在 `t=1/n` 处下沉，使式 (16) 的充要判据失败。

这也与固定 `n` 的极限定理不矛盾：固定 `n` 后，随 `k→∞`，`q(k)=O(log k)` 最终会超过 `r+1`，式 (4) 又回到 `R/k≤r+1=a(g_n)`。统一收敛失效的转折批量约为

\[
k\approx 2^{r+1},
\]

远大于本文选取的 `k=n`。

## 5. 边界

这里的 `g_n` 是在有限输入集 `X_n` 上处处定义的单值布尔函数，完全符合 `report.md` 的查询模型；它允许输入集本身只包含空集与半满以上的集合。若额外要求函数定义在整个立方体 `{0,1}^n` 的每个串上，则这是一个更强的“无承诺 total Boolean function”问题，本文构造不直接覆盖该要求。

## 6. 复算

- `research/amortized-query/single_valued_counterexample.mjs` 枚举小规模合法集合，核对 `r+1` 次确定性证书、`r` 次不足的下界证书、采样漏检界，并生成大 `n` 的比值表；
- 结果在 `research/amortized-query/single_valued_results.json`。当前脚本共执行 18,097 项断言，零失败。