# 任意查询任务的一般直和：通用剖面定理与单值反例

日期：2026-12-23。承接 `report.md` 与 `uniform-direct-sum.md`。本文回答“任意函数族到底怎么办”。核心结论是：对任意多输出查询任务，只依赖 `a(f)` 与 `D(f)` 的统一摊销界是假的；进一步，即使限制为无承诺、定义在整个布尔立方体上的 total Boolean single-valued function，统一强直和仍为假（第 5 节）；但对所有任务，存在一个精确的一维通用剖面 `K_f(t)`，剖面给出一般下界。

## 1. 结论摘要

1. 对一般的多输出关系/任务，即使 `a(f)=1`、`D(f)=1`，仍可出现 `R_epsilon(f^k)=0` 而 `ka(f)=k`；取 `k=n` 时 `R_epsilon(f^n)/n` 收敛到 `max{0, 1+ln(1-epsilon)}<1`。因此任何只依赖 `a,D` 的统一 `R/k -> a` 或 `ka-O(D sqrt(k))` 型界都不存在。
2. 单值布尔函数也不够：密度间隙函数 `Gap_n` 满足 `a=D=n/2+1`，但 `R_epsilon(Gap_n^n)=O_epsilon(n log n)`，所以 `R/(n a)->0`。更强地，无承诺全立方体上的平衡指针函数 `G_{n,n}` 有 `a=Ω(n²)`、`R_{1/4}=Õ(n)`，放大后同样得 `R/(n a)->0`。两者都见第 5 节。
3. 对所有有限任务 `f`，定义单块**最大最小加权剖面**
   \[
   V_f(t)=\max_{\text{随机算法 }p}\ \min_x
   \mathbb E_{T\sim p}\bigl[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ 合法}\}\bigr],
   \qquad K_f(t)=-\ln V_f(t).
   \tag{1}
   \]
   则有精确通用的下界
   \[
   R_\epsilon(f^k)\ \ge\
   \max\left\{0,\left\lceil
   \max_{t>0}\frac{kK_f(t)-c_\epsilon}{t}
   \right\rceil\right\},
   \qquad c_\epsilon=-\ln(1-\epsilon).
   \tag{2}
   \]
   这是所有权重/乘积分佈证明所能给出的最强下界：它等价于对所有输入分布 `mu` 取下确界，而不是猜一个满支撑分布。
4. 固定 `f` 时 `K_f(t)=a(f)t+O(t^2)`（`t downarrow 0`），式 (2) 立即重证固定有限任务的极限 `R_epsilon(f^k)/k -> a(f)`。
5. 增长规模时的真正参数不是 `a,D` 两个数，而是整个剖面 `K_f(t)`（尤其其在 `t ~ 1/sqrt(k)` 附近的平台与曲率）。`Search_n` 的剖面无小 `t` 平台，故得到上一文的均匀界；`Exclude_n` 在 `t~1/n` 出现常数级平台，`Gap_n` 在 `t=1/n` 已把 `K/t` 压到 `O(log n)`，二者都破坏了统一估计。

## 2. 反例：仅靠 `a(f)` 与 `D(f)` 的统一界不可能

### 2.1 任务 `Exclude_n`

输入域是 `n` 个单位向量

\[
\mathcal X_n=\{e_1,\ldots,e_n\},
\]

查询第 `j` 位可知是否 `x=e_j`。输出集合为 `[n]`，合法关系为

\[
f_n(e_i)=[n]\setminus\{i\}.
\]

即给定「被排除的编号 `i`」，输出任意一个**不等于 `i`** 的编号。这是多输出关系；若只允许单值函数，`f_n` 不是函数。

### 2.2 单块复杂度

问任意一个坐标 `j`：

- 若回答 `0`，则 `i≠j`，输出 `j` 合法；
- 若回答 `1`，则 `i=j`，输出任意 `j'≠j` 合法。

所以一次查询即可零错误求解，且零次查询不能求解（所有合法集的交集为空）。因此

\[
a(f_n)=D(f_n)=1.
\tag{3}
\]

然而零查询随机猜一个输出 `j`，对任意固定输入 `e_i`，命中合法输出的概率是 `1-1/n`。这使误差模型的成本出现一个随 `n` 变化的平台。

### 2.3 批量精确值

记

\[
t_n=-\ln\left(1-\frac1n\right)>0,
\qquad
m_{n,\epsilon}=\left\lfloor\frac{c_\epsilon}{t_n}\right\rfloor.
\tag{4}
\]

则对任意 `k≥1`、`0<epsilon<1`，

\[
\boxed{
R_\epsilon(f_n^k)=\max\{0,\ k-m_{n,\epsilon}\}.
}
\tag{5}
\]

**上界。** 若 `m_{n,epsilon}≥k`，对所有 `k` 块零查询、独立均匀猜输出；每块成功概率 `1-1/n`，整组成功率

\[
\left(1-\frac1n\right)^k
\ge
\left(1-\frac1n\right)^{m_{n,\epsilon}}
\ge 1-\epsilon.
\]

若 `m<k`，对其中 `k-m` 块各做一次查询（必对），剩下 `m` 块均匀猜；总预算 `k-m`，成功率至少 `(1-1/n)^m≥1-epsilon`。

**下界。** 令每块输入独立均匀取自 `[n]`。考虑任意确定性批量树，查询总数为 `B`。至少有 `k-B` 个块完全未被查询。条件在其余块与随机币后，对每个未查询块的私有输入仍均匀，且输出与之独立，故该块猜中的概率至多 `1-1/n`。各块输入独立，整组成功率至多

\[
\left(1-\frac1n\right)^{k-B}.
\]

若 `B<k-m`，则 `k-B≥m+1`，由 `m=floor(c_epsilon/t_n)` 的定义，

\[
\left(1-\frac1n\right)^{m+1}=e^{-(m+1)t_n}<e^{-c_\epsilon}=1-\epsilon,
\]

与 `epsilon`-错误保证矛盾。故任何公开随机算法的硬预算至少 `k-m`。取平均（Yao）即得下界。上下界合并即式 (5)。

### 2.4 直接推论

取 `0<epsilon<1`，`c_epsilon=-ln(1-epsilon)`，则 `t_n ~ 1/n`，`m_{n,epsilon} ~ c_epsilon n`。

- 若 `k=o(n)`，则 `m≥k`，于是 `R_epsilon(f_n^k)=0`，而 `k a(f_n)=k`。任何统一形如 `R≥ka-O(D sqrt(k))` 的界在 `D=1,a=1` 时都会失败。
- 取 `k=n`，则
  \[
  \frac{R_\epsilon(f_n^n)}n\longrightarrow
  \max\{0,1-c_\epsilon\}
  =\max\{0,1+\ln(1-\epsilon)\}<1=a(f_n).
  \tag{6}
  \]
  所以对任意增长任务族，`R_epsilon(f_n^k)/k -> a(f_n)` 并非自动成立。
- 取 `k=n²` 时相对误差为 `O(1/n)=O(1/sqrt(k))`。误差收敛尺度由剖面平台位置决定。

这否定了上一文 `uniform-direct-sum.md` 第 5 节把「恒定 `t_epsilon` 加权证书」和 `ka-O(D sqrt(k))` 当作对所有任务等价的推测；两者都只对受限任务类成立。单值函数也不能避开这类反例，见第 5 节。

## 3. 通用剖面 `V_f(t)`：任意任务的精确归约

设 `mathcal T` 是所有深度不超过输入长度的确定性决策树（去重后有限）。对 `t>0`、树 `T`、输入 `x`，令

\[
w_T(x)=e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ 合法}\}.
\]

定义

\[
V_f(t)=\max_{p\in\Delta(\mathcal T)}\min_{x\in\mathcal X}
\mathbb E_{T\sim p}[w_T(x)],
\qquad K_f(t)=-\ln V_f(t).
\tag{7}
\]

有限零和极小极大定理给出

\[
V_f(t)
=\min_{\mu\in\Delta(\mathcal X)}
\max_{T\in\mathcal T}\mathbb E_{x\sim\mu}[w_T(x)]
=\min_\mu W_\mu(t).
\tag{8}
\]

也就是说，`V_f(t)` 正是所有输入分布下最优权重值的下确界；之前所有找 `mu` 的工作，最终都只是在逼近这个数。

### 3.1 通用下界定理

**定理 1.** 对任意有限查询任务 `f`、任意 `k≥1`、`0<epsilon<1`，有

\[
R_\epsilon(f^k)\ \ge\
\max\left\{0,\left\lceil
\max_{t>0}\frac{kK_f(t)-c_\epsilon}{t}
\right\rceil\right\},
\qquad c_\epsilon=-\ln(1-\epsilon).
\tag{9}
\]

**证明。** 对任意 `mu`，权重乘积引理与批量算法给出 `e^{-tB}(1-epsilon)≤W_mu(t)^k`。对所有 `mu` 取下确界，再利用 (8) 的 `min_mu W_mu(t)=V_f(t)`，得到 `e^{-tB}(1-epsilon)≤V_f(t)^k`，故

\[
B\ge \frac{-k\ln V_f(t)-c_\epsilon}{t}
=\frac{kK_f(t)-c_\epsilon}{t}.
\]

对 `t>0` 取最大即得。证毕。

这个下界不需要满支撑扰动，不需要选择 `mu`，而且对多输出关系同样成立；由极小极大，它囊括了所有只以 `W_mu(t)^k` 为唯一上界的乘积分布权重证明的极限能力。

### 3.2 通用上界
 B(f) 为去重后可用的统一深度上界，可取输入位置数，区别于最小确定性最坏深度 D(f)。
对任意任务，取达到 `a(f)` 的零错误策略并独立重复 `k` 次，再由 Chebyshev：

\[
R_\epsilon(f^k)\ \le\
\left\lceil k a(f)+\frac{B(f)}2\sqrt{\frac{k}{\epsilon}}\right\rceil.
\tag{10}
\]

因此任意任务的批量复杂度被夹在式 (9) 与 (10) 之间：

\[
\max\left\{0,\left\lceil\max_{t>0}\frac{kK_f(t)-c_\epsilon}{t}\right\rceil\right\}
\ \le R_\epsilon(f^k)\le\
\left\lceil k a(f)+\frac{B(f)}2\sqrt{\frac{k}{\epsilon}}\right\rceil.
\tag{11}
\]

### 3.3 固定任务的极限由剖面在 0 处的斜率给出

固定 f 时，按坏树质量分情形估计，见 positive-classes.md 引理 1，结合 Jensen 下界得到

\[
V_f(t)=1-a(f)t+O(t^2),
\qquad
K_f(t)=a(f)t+O(t^2).
\tag{12}
\]

代入 (9) 并取 `t downarrow 0` 就重现固定有限任务的极限。增长规模时，不能对无限族取统一的 `O(t^2)`；真正的困难就是控制 `K_f(t)` 在 `t∼1/sqrt(k)` 附近的行为。

## 4. 用剖面解释反例与 `Search_n`

### 4.1 `Exclude_n` 的剖面出现平台

对任意随机算法，在 `Exclude_n` 上：

- 根处不查询的树，在某个输入上必有至少 `1/n` 的失败质量，故最坏输入加权值至多 `1-1/n`；
- 根处查询的树，对每个输入都付出至少一次查询，加权值至多 `e^{-t}`。

于是

\[
V_{f_n}(t)=\max\left\{e^{-t},\,1-\frac1n\right\},
\qquad
K_{f_n}(t)=\min\left\{t,\,t_n\right\},
\quad t_n=-\ln\left(1-\frac1n\right).
\tag{13}
\]

把 (13) 代入 (9)：

\[
R_\epsilon(f_n^k)\ge
\max\left\{0,
\max_{0<t\le t_n}\frac{kt-c_\epsilon}{t}\right\}
=\max\left\{0,k-\frac{c_\epsilon}{t_n}\right\}.
\]

取整后正好给出式 (5)，说明通用剖面界在这个反例上是精确的。平台位置 `t_n~1/n` 导致只有 `k>c_epsilon/t_n~c_epsilon n` 时下界才为正；`k=o(n)` 时它只能给出负下界，而真实复杂度确实是 0。

### 4.2 `Search_n` 没有小 `t` 平台

对 `Search_n`，均匀单元素分布的最优权重函数 `W_n(t)` 对所有 `t` 都是最坏分布，故 `V_n(t)=W_n(t)`。在 `t≤ln 2` 区间由完整查询树给出，展开为

\[
K_n(t)=a_n t-\frac{\sigma_n^2}{2}t^2+O(n^3t^3),
\]

没有提前封顶，因而得到上一文的均匀界。

### 4.3 一般任务的统一模板

若对某个任务族能找到 `t_0>0`、`gamma>0` 使

\[
K_f(t)\ge a(f)t-\gamma t^2,\qquad 0<t\le t_0,
\tag{14}
\]

则由 (9) 取 `t_k=min(t_0,sqrt(c_epsilon/(k gamma)))`：

\[
\frac{R_\epsilon(f^k)}k\ \ge\
\begin{cases}
a(f)-2\sqrt{c_\epsilon\gamma/k},&k\ge c_\epsilon/(\gamma t_0^2),\\[1mm]
a(f)-\gamma t_0^2-c_\epsilon/(k t_0),&k<c_\epsilon/(\gamma t_0^2).
\end{cases}
\tag{15}
\]

因此对任意任务的处理流程只有两步：

1. 估计单块加权极小极大剖面 `K_f(t)`（或直接给出它在相关 `t` 区间的下界）；
2. 与通用上界 (10) 比较。

任务间的差异完全体现在 `K_f(t)` 的小 `t` 平台 `t_0` 与曲率 `gamma`。

若 B(f_n)/√k_n→0，由 (9)、(10) 得到如下充分条件
\[
\max_{t>0}\left\{\frac{K_{f_n}(t)}t-\frac{c_\epsilon}{k_n t}\right\}_+
-a(f_n)\longrightarrow0
\Longrightarrow
\frac{R_\epsilon(f_n^{k_n})}{k_n}-a(f_n)\longrightarrow0.
\tag{16}
\]
正部表示与零取大。此处未证明绝对误差的逆向。当 k→∞ 且 a>0 时，真实相对直和、单份最坏期望成本 b(1/k)/a→1、剖面下界相对收敛和所有 0<η<1 的 kaτ(η)→∞ 四者等价。固定 k 的逆向推论不成立。见 [增长批量定理](growing-batches.md)。

## 5. 单值布尔函数反例：从密度间隙到无承诺 total Boolean

前一节的 `Exclude_n` 是多输出。即使限制为输出唯一的单值布尔函数，统一强直和仍为假。取偶数 `n≥4`、`r=n/2`，令

\[
\mathcal X_n=\{S\subseteq[n]: |S|=0\ \text{或}\ |S|\ge r\},
\qquad
g_n(S)=
\begin{cases}
0,&S=\varnothing,\\
1,&|S|\ge r.
\end{cases}
\]

查询是成员查询“`j∈S` 吗？”。`g_n` 在有限输入集 `X_n` 上处处定义、输出唯一，是单值布尔函数。

在空输入上，任何零错误树若只查至多 `r-1` 位，还剩至少 `r+1` 位未查，可从中取 `r` 位构成非空合法集合，与空集产生同一全零记录。因此每条零错误路径至少查 `r+1` 位。固定查询 `r+1` 位则足够：非空合法集合不可能避开这 `r+1` 位。故

\[
a(g_n)=D(g_n)=r+1=\frac n2+1.
\]

对批量 `k`，每块均匀有放回采样 `q` 位，采到 `1` 就输出 `1`，否则输出 `0`。非空块满足 `|S|≥r`，漏检率至多 `2^{-q}`。取 `q=ceil(log_2(k/epsilon))`，并集界给出

\[
R_\epsilon(g_n^k)\le
k\min\left\{r+1,\left\lceil\log_2\frac{k}{\epsilon}\right\rceil\right\}.
\]

取 `k=n`：

\[
\frac{R_\epsilon(g_n^n)}{n\,a(g_n)}
\le
\frac{\lceil\log_2(n/\epsilon)\rceil}{n/2+1}
\longrightarrow0.
\]

因此单值布尔函数上的 `R/k -> a` 均匀极限与 `R≥ka-O(D sqrt(k))` 型界同样为假。其剖面由 `q` 次采样得到

\[
K_{g_n}(t)\le qt-\ln(1-2^{-q}),
\qquad
\frac{K_{g_n}(1/n)}{1/n}=O_\epsilon(\log n)\ll a(g_n).
\]

固定 `n` 后，`q=O(log k)` 最终超过 `r+1`，上界回到 `R/k≤r+1`，所以这不违背固定有限任务的极限；转折批量约为 `2^{r+1}`，而反例取的是 `k=n`。

这里 `X_n` 是任意有限输入集，符合 `report.md` 的模型；`Gap_n` 本身尚未覆盖整个立方体。该强化要求可由下述平衡指针函数覆盖。

### 5.1 无承诺 total Boolean 版本

取 GPW 型平衡指针函数 `G_{n,n}`：输入为整个立方体上的指针对齐格子编码，不需要任何 promise。单块满足

\[
a(G_{n,n})=\Omega(n^2),\qquad
R_{1/4}(G_{n,n})=\widetilde O(n),\qquad
D(G_{n,n})=O(n^2\log n).
\]

把单块 `\widetilde O(n)` 次查询的单边错误算法独立重复 `O(\log(k/\epsilon))` 次，并对 `k` 块取并集界，得

\[
R_\epsilon(G_{n,n}^k)=
\widetilde O_\epsilon\!\left(kn\log\frac{k}{\epsilon}\right).
\]

取 `k=n` 后，

\[
R_\epsilon(G_{n,n}^n)=\widetilde O_\epsilon(n^2),
\qquad
n\,a(G_{n,n})=\Omega(n^3),
\]

故 `R_\epsilon(G_{n,n}^n)/(n\,a(G_{n,n}))->0`，且 `D(G_{n,n})\sqrt n=O(n^{2.5}\log n)` 远小于 `n a`，加性 `O(D\sqrt k)` 界也失败。完整定义与证明见 `total-boolean-counterexample.md`。

## 6. 最终状态表

| 对象 | 结论 |
|---|---|
| 固定有限任务（函数或关系） | 已解决：`lim_{k→∞}R_epsilon(f^k)/k=a(f)` |
| 多输出任务族 | 仅靠 `a,D` 的均匀强极限/加性界为假；式 (5) 给出 `a=D=1` 的反例 |
| 任意有限任务 | 已有精确通用归约 (11)；`K_{f^k}=kK_f`，相对收敛的下界当且仅当线性化半径满足 `k a tau_f(eta)->infinity`（见 `general-case.md`） |
| `Search_n` 全族 | 已证均匀 `a_n(1±O_epsilon(k^{-1/2}))`，无 `n,k` 耦合门槛 |
| 单值布尔函数族 | 统一强形式为假；promise 版本 `Gap_n` 有 `a=D=n/2+1`、`R=O(n log n)` |
| 无承诺 total Boolean 族 | 统一强形式也为假；指针函数 `G_{n,n}` 有 `a=Ω(n²)`、`R_{1/4}=Õ(n)`，放大后 `R_ε(G^n)=Õ(n²)=o(n a)` |

## 7. 复现

- `research/amortized-query/amortized_query.mjs`：固定任务权重函数与有限 `k` 数值；
- `research/amortized-query/uniform_scaling.mjs`：`Search_n` 全 `n` 均匀界核对；
- `research/amortized-query/exclude_counterexample.mjs`：核对多输出反例的精确计数公式，并写出 `exclude_results.json`；
- `research/amortized-query/single_valued_counterexample.mjs`：枚举核对单值反例的确定性证书与采样界，并写出 `single_valued_results.json`；
- `research/amortized-query/total_boolean_counterexample.mjs`：判定正例与硬负例，并核对 `Good(j)` 候选消去、随机扰动、势函数常数与批量并集界，写出 `total_boolean_results.json`；
- `research/amortized-query/general-case.md`：剖面乘法、反演上界、线性化半径与阈值判据；
- `research/amortized-query/general_profile_checks.mjs`：一般剖面夹逼与 `tau(eta)` 数值核对，写出 `general_profile_results.json`；
- `research/amortized-query/verify-all.mjs`：统一运行以上全部复算，写出 `verification-summary.json`；最终汇总报告见 `reports/direct-sum-conjecture.md`。
