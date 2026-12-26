# 一般情形的再推进：硬预算间隙、增长相图与误差分配

日期：2026-12-23。承接 `general-case.md`、`general-profile.md` 与 `report.md`。本文不把一般情形继续写成“对某个剖面量取阈值”的判据，而是给出三项可直接检验的新结论：

1. 对任意有限 total relation，**硬预算 worst-case 随机查询的摊销极限存在且等于零错误最坏期望复杂度**，从而闭合 Daiki Suruga（arXiv:2608.04152v1）明确留下的 worst-case 间隙。
2. 对随 `n` 增长的任务族，即使限制在 `a(f_n)=D(f_n)=1`，强直和比值也能取遍 `[0,1]` 的每一个常数；给出精确相图而不是存在性判据。
3. 硬预算模型下 `R_epsilon(f^k)` 与 `k R_{delta_k}(f)` 不存在常数因子可比性；误差不能在块间按单副本最坏误差简单分摊。作为替代，给出对所有有限任务成立的误差预算分配上界，并在 `Exclude_n` 上达到精确值。

本文所有新证明都只用有限决策树极小极大、权重乘积引理与初等不等式；没有把预印本证明当作独立证明，也没有把查询模型结论推到通信复杂度。

固定分布版本另见 [审校补充](../../reports/query-publication-review.md)。

## 0. 结论摘要

设 `f` 为有限输入集上的 total relation，`R_epsilon(f)` 是“所有输入、所有随机币路径都不超过预算且逐点误差至多 `epsilon`”的硬预算随机查询复杂度，`\bar R_epsilon(f)` 是期望查询成本版本，`a(f)=\bar R_0(f)`。

**定理 1（固定任务硬预算极限）.** 对任意有限 total relation `f`、任意 `0<epsilon<1`，

\[
\lim_{k\to\infty}\frac{R_\epsilon(f^k)}k=\bar R_0(f)=a(f).
\tag{0.1}
\]

因此 Suruga 在 arXiv:2608.04152v1 定理 1 给出的

\[
(1-\epsilon)\bar R_0(f)
\le\liminf_{k\to\infty}\frac{R_\epsilon(f^k)}k
\le\limsup_{k\to\infty}\frac{R_\epsilon(f^k)}k
\le \bar R_0(f)
\tag{0.2}
\]

在查询模型中已经闭合：极限存在且总取上端点 `\bar R_0(f)`；当 `epsilon\in(0,1)` 且 `a(f)>0` 时，下端点严格更弱。与之对照，同一论文证明期望版本满足

\[
\lim_{k\to\infty}\frac{\bar R_\epsilon(f^k)}k
=(1-\epsilon)\bar R_0(f).
\tag{0.3}
\]

所以硬预算与期望成本的摊销系数在固定任务上分别为 `1` 与 `1-epsilon`。这是模型差异，不是矛盾。该结论只关闭查询模型的 randomized worst-case 分支；分布最坏成本分支、量子查询和通信复杂度不在其覆盖范围内。

**定理 2（增长族精确相图）.** 对 `Exclude_n`（定义见 `general-profile.md`），记

\[
c_\epsilon=-\ln(1-\epsilon),\qquad
t_n=-\ln(1-\tfrac1n),\qquad
m_{n,\epsilon}=\left\lfloor\frac{c_\epsilon}{t_n}\right\rfloor,
\tag{0.4}
\]

已有精确值 `R_epsilon(f_n^k)=\max{0,k-m_{n,\epsilon}}` 且 `a(f_n)=D(f_n)=1`。对固定 `lambda>0` 取 `k_n=\lfloor lambda n\rfloor`，则

\[
\lim_{n\to\infty}\frac{R_\epsilon(f_n^{k_n})}{k_n a(f_n)}
=\max\left\{0,\,1-\frac{c_\epsilon}{\lambda}\right\}.
\tag{0.5}
\]

令 `lambda` 从 `0` 变到无穷（`lambda=c_epsilon/(1-c)` 或令 `lambda_n\to\infty`），右侧取遍 `[0,1]`。所以一般增长任务族上不存在任何正常数 `c>0` 使 `R_epsilon(f_n^{k_n})>=c k_n a(f_n)` 恒成立；失败不是“某个反例”，而是有精确可调的连续相图。

**定理 3（误差预算分配上界）.** 对任意 `f,k,epsilon`，约定 `R_0(f)=D(f)`，则

\[
\boxed{
R_\epsilon(f^k)\le
\min_{\substack{0\le\delta_1,\ldots,\delta_k<1\\
\prod_{i=1}^k(1-\delta_i)\ge 1-\epsilon}}
\ \sum_{i=1}^k R_{\delta_i}(f).
}
\tag{0.6}
\]

它同时包含两种机制：均匀误差放大（所有 `delta_i=delta_k` 给出 `k R_{delta_k}(f)`）和牺牲少数块以零查询换误差（部分 `delta_i` 很大、其余为 `0`）。在 `Exclude_n` 上取 `m` 块 `delta_i=1/n`（成本 `0`）和其余块 `delta_i=0`（成本 `1`），`m=min(k,m_{n,\epsilon})`，右边正好等于 `max{0,k-m_{n,\epsilon}}`，即与精确值相等。

**定理 4（`k R_{delta_k}` 强直和失败）.** 取 `k_n=m_{n,\epsilon}+1`，则

\[
R_\epsilon(f_n^{k_n})=1,
\qquad
\delta_n:=1-(1-\epsilon)^{1/k_n}<\frac1n,
\qquad
R_{\delta_n}(f_n)=1,
\tag{0.7}
\]

于是

\[
\frac{R_\epsilon(f_n^{k_n})}{k_n R_{\delta_n}(f_n)}
=\frac1{k_n}\longrightarrow0,
\qquad
k_n\asymp c_\epsilon n.
\tag{0.8}
\]

因此硬预算模型下不存在常数 `C>0` 使 `R_epsilon(f^k)>=C k R_{delta_k}(f)` 对所有任务和 `k` 成立。与 Blais-Brody 及 Suruga 的**期望成本**强直和定理相比，差别在于硬预算随机化不能在 `0` 次和 `1` 次查询之间用概率插值；单副本硬精度曲线出现跳跃，而批量可利用误差的乘积结构跳过这个跳跃。

## 1. 定理 1：硬预算 worst-case 摊销极限

先把 Suruga 的记号与仓库记号对齐：

- `\bar R_0(f)=inf_{A\epsilon[f,0]}\max_x E_{\mathrm{coins}}Q_A(x)=a(f)`，即零错误最坏期望查询复杂度；
- `R_\epsilon(f)` 是 Suruga 的 worst-case cost 复杂度：存在随机算法，对所有输入逐点错误率至多 `epsilon`，且每条输入-随机币路径的查询数都不超过 `R_\epsilon(f)`；
- 本文的 `R_\epsilon(f^k)` 与其完全一致。

设输入为 `X\subseteq\{0,1\}^m`，输出宇宙 `Z` 有限，`f(x)\ne\emptyset`。删除重复查询后，任意确定性决策树深度不超过 `m`，因此零错误确定性决策树只有有限棵。记其集合为 `\mathcal T_0`。

### 1.1 下界

有限零和极小极大给出

\[
a(f)=\max_{\mu\in\Delta(\mathcal X)}
\min_{T\in\mathcal T_0}\mathbb E_{x\sim\mu}Q_T(x).
\tag{1.1}
\]

令 `mu*` 达到最大值。对任意 `delta>0`，令 `mu_delta=(1-delta)mu*+delta U`，其中 `U` 为 `X` 上均匀分布。`mu_delta` 满支撑，且对每个 `T\in T_0` 有

\[
c(\mu_\delta):=\min_{T\in\mathcal T_0}\mathbb E_{\mu_\delta}Q_T
\ge(1-\delta)\min_{T\in\mathcal T_0}\mathbb E_{\mu^*}Q_T
=(1-\delta)a(f).
\tag{1.2}
\]

对任意分布 `mu` 和任意 `t>0`，定义全树加权成功率

\[
W_\mu(t):=\max_T\mathbb E_{x\sim\mu}
\left[e^{-tQ_T(x)}\mathbf 1\{T(x)\in f(x)\}\right],
\tag{1.3}
\]

其中最大值遍历所有确定性决策树（允许猜错或提前猜测）。

**关键展开.** 取 `mu=mu_delta`。因为 `mu_delta` 满支撑且树总数有限，任一非零错误树在 `mu_delta` 下的合法概率至少比 `1` 低某个固定 `gamma_delta>0`；而零错误树深度至多 `m`，权重至少 `e^{-tm}=1-O(t)`。故当 `t` 足够小时，(1.3) 的最大值只在零错误树上取到。于是

\[
W_{\mu_\delta}(t)
=\max_{T\in\mathcal T_0}\mathbb E_{\mu_\delta}[e^{-tQ_T}]
=1-t\,c(\mu_\delta)+O(t^2),
\tag{1.4}
\]

从而

\[
\lim_{t\downarrow0}\frac{-\ln W_{\mu_\delta}(t)}{t}=c(\mu_\delta).
\tag{1.5}
\]

**乘积权重引理.** 对任意 `k` 份乘积输入上的确定性批量树 `T`（允许跨块交错查询），

\[
\mathbb E_{\mu^k}\left[
e^{-tQ_T}\mathbf 1\{T(x_1,\ldots,x_k)\text{ 全对}\}
\right]\le W_\mu(t)^k.
\tag{1.6}
\]

证明按树高归纳：根查询块 `j` 的一个回答后，条件分布为 `\mu_j|b\times\mu^{k-1}`，乘上本次查询折扣并对回答平均，单块部分恰好不超过 `W_\mu(t)` 的定义值；其余块保持独立。

若一个批量随机算法预算为 `B`、逐点误差至多 `epsilon`，则在 `mu_delta^k` 下正确率至少 `1-epsilon` 且 `Q<=B`，故对任意 `t>0`：

\[
e^{-tB}(1-\epsilon)
\le \mathbb E_{\mu_\delta^k}[e^{-tQ}\mathbf 1\{\text{全对}\}]
\le W_{\mu_\delta}(t)^k.
\tag{1.7}
\]

记 `c_epsilon=-\ln(1-epsilon)`，解得

\[
R_\epsilon(f^k)
\ge \frac{-k\ln W_{\mu_\delta}(t)-c_\epsilon}{t}.
\tag{1.8}
\]

取 `t=t_k=1/\sqrt{k}`，除以 `k`：

\[
\frac{R_\epsilon(f^k)}k
\ge
\frac{-\ln W_{\mu_\delta}(t_k)}{t_k}
-\frac{c_\epsilon}{k t_k}.
\tag{1.9}
\]

由 (1.5)，第一项趋于 `c(mu_delta)`；第二项为 `c_epsilon/\sqrt{k}->0`。结合 (1.2) 得

\[
\liminf_{k\to\infty}\frac{R_\epsilon(f^k)}k
\ge(1-\delta)a(f).
\tag{1.10}
\]

令 `delta\downarrow0` 得 `\liminf\ge a(f)`。

### 1.2 上界

取达到 `a(f)` 的零错误随机策略（有限零和博弈， attainment 成立），其支撑在所有深度不超过 `m` 的零错误树上。对 `k` 份实例独立使用新随机币，设总查询数为 `Q`。对每个固定输入，`E[Q]<=k a(f)`；每棵树查询数位于 `[0,m]`，故每块方差至多 `m^2/4`，独立性给出 `Var(Q)<=k m^2/4`。Chebyshev：

\[
\Pr\left(Q>k a(f)+\frac m2\sqrt{\frac k\epsilon}\right)\le\epsilon.
\tag{1.11}
\]

超过该预算就中止并任意输出，得到逐点误差至多 `epsilon`、硬预算为 `ceil(k a(f)+(m/2)\sqrt{k/\epsilon})` 的算法。因此

\[
R_\epsilon(f^k)\le
\left\lceil k a(f)+\frac m2\sqrt{\frac k\epsilon}\right\rceil,
\qquad
\limsup_{k\to\infty}\frac{R_\epsilon(f^k)}k\le a(f).
\tag{1.12}
\]

合并上下界即得定理 1。

### 1.3 与 Suruga 间隙的关系

Suruga 的 (0.2) 由“截断重复零错误算法”的上界和“与期望成本比较”的下界组成；他把最坏情形极限是否存在、是否等于某个端点列为开放问题（arXiv:2608.04152v1，第 1.1、1.4 节）。定理 1 表明：

- 查询模型中极限存在；
- 极限不是下端点 `(1-\epsilon)\bar R_0(f)`，而是上端点 `\bar R_0(f)`；
- 对所有 `0<epsilon<1`、`a(f)>0`，下端点严格小于真实极限；
- `epsilon=1` 时 `R_1(f^k)=0`，平凡。

这与 (0.3) 的期望极限并不冲突：同一任务族在期望成本下允许每块以概率牺牲来换取 `(1-\epsilon)` 折扣；硬预算摊销极限则完全由零错误期望成本决定。换言之，**摊销把固定任务的 bounded-error 硬预算逼回零错误期望成本，而期望成本仍保留 `1-epsilon` 系数**。

## 2. 定理 2：增长任务族的精确相图

`Exclude_n` 的输入为 `e_i`，查询坐标是否等于 `i`，输出任意 `j\ne i`。它满足 `a=D=1`，且由 `general-profile.md` 的精确论证，

\[
R_\epsilon(f_n^k)=\max\{0,k-m_{n,\epsilon}\},
\qquad
m_{n,\epsilon}=\left\lfloor\frac{-\ln(1-\epsilon)}{-\ln(1-1/n)}\right\rfloor.
\tag{2.1}
\]

当 `n\to\infty` 时 `t_n=-\ln(1-1/n)=1/n+O(n^{-2})`，所以 `m_{n,\epsilon}/n\to c_epsilon`。取 `k_n=\lfloor lambda n\rfloor`：

- 若 `lambda<c_epsilon`，则 `m_{n,\epsilon}\ge k_n` 最终成立，`R=0`；
- 若 `lambda=c_epsilon`，`R=O(1)` 且除以 `k_n` 后仍趋于 `0`；
- 若 `lambda>c_epsilon`，则
  \[
  \frac{R_\epsilon(f_n^{k_n})}{k_n}
  =\frac{k_n-m_{n,\epsilon}}{k_n}
  \longrightarrow 1-\frac{c_\epsilon}{\lambda}.
  \]

合并即 (0.5)。

由于 `a(f_n)=1`，左侧就是 `R/(k a)`。对任意 `c\in[0,1)`，当 `c>0` 时取 `lambda=c_epsilon/(1-c)>c_epsilon`；`c=0` 取 `lambda\le c_epsilon`；`c=1` 取 `lambda_n\to\infty`。故所有 `[0,1]` 中的常数都能实现。特别地：

- `lambda` 在临界值 `c_epsilon` 以下时，摊销比为 `0`（批量可全体零查询）；这比 `1-epsilon` 小得多。
- 临界点本身的宽度为 `O(1)`；即从“零查询全对”到“需 `Theta(k)` 次查询”的切换只发生在 `k-c_epsilon n=O(1)` 的窗口内。这是精确的一阶相变，而不是模糊的阈值判据。

例：`epsilon=0.25` 时 `c_epsilon=0.28768`。

| `lambda` | `k_n`（`n=8192`） | `R/(k a)`（精确） | 极限 `max(0,1-c_epsilon/lambda)` |
|---:|---:|---:|---:|
| `0.5 c_epsilon` | 1178 | 0 | 0 |
| `c_epsilon` | 2356 | 0 | 0 |
| `1.5 c_epsilon` | 3535 | 0.33352 | 0.33333 |
| `3 c_epsilon` | 7070 | 0.66676 | 0.66667 |
| `8 c_epsilon` | 18856 | 0.87508 | 0.87500 |

该表由 `general_family_checks.mjs` 直接复算。

## 3. 定理 3--4：误差分配与硬预算强直和的失败

### 3.1 误差分配上界

对每个块 `i`，独立运行一个预算 `R_{delta_i}(f)`、逐点误差至多 `delta_i` 的硬预算算法；`delta_i=0` 时使用确定性最优树 `D(f)`。对任意固定块输入组，各块随机币独立，整组全对概率至少

\[
\prod_{i=1}^k(1-\delta_i)\ge1-\epsilon,
\tag{3.1}
\]

总查询预算不超过 `\sum_i R_{\delta_i}(f)`。对所有满足约束的 `delta_i` 取最小值即得 (0.6)。

该定理把“复制同一个单副本算法”的通常上界放入一个更大的可行域中。以 `Exclude_n` 为例，若某块允许误差 `1/n`，零查询均匀猜测已经满足逐点误差 `1/n`，硬成本为 `0`；若要求误差 `0`，则必须查询一次，硬成本为 `D=1`。因此允许误差的块数最多为 `m_{n,epsilon}`，其余块必须付一次查询：

\[
R_\epsilon(f_n^k)
\le k-\min(k,m_{n,\epsilon})
=\max(0,k-m_{n,\epsilon}),
\tag{3.2}
\]

恰好等于 (2.1)。这说明分配定理不是松的：它精确覆盖了“牺牲一批块来消化全局误差”的机制。

### 3.2 硬预算 `k R_{delta_k}` 强直和失败

取 `k_n=m_{n,epsilon}+1`。由 (2.1) 得 `R_epsilon(f_n^{k_n})=1`。令

\[
\delta_n:=1-(1-\epsilon)^{1/k_n}.
\tag{3.3}
\]

由 `m_{n,epsilon}=\lfloor c_epsilon/t_n\rfloor` 与 `k_n=m+1` 得 `k_n t_n>c_epsilon`，故

\[
(1-1/n)^{k_n}=e^{-k_n t_n}<e^{-c_\epsilon}=1-\epsilon
=(1-\delta_n)^{k_n}.
\tag{3.4}
\]

取 `k_n` 次根：`1-1/n<1-\delta_n`，即 `delta_n<1/n`。零查询均匀猜测对 `Exclude_n` 的逐点误差恰为 `1/n>delta_n`，因此预算 `0` 的算法不满足 `delta_n` 误差；一次查询即可零错误，故

\[
R_{\delta_n}(f_n)=1.
\tag{3.5}
\]

于是

\[
\frac{R_\epsilon(f_n^{k_n})}{k_n R_{\delta_n}(f_n)}
=\frac{1}{m_{n,\epsilon}+1}\longrightarrow0,
\qquad
m_{n,\epsilon}\sim c_\epsilon n.
\tag{3.6}
\]

这给出的是无界比值，而非常数因子差异。直观上，硬预算的 `R_delta` 作为 `delta` 的函数是阶梯状：`Exclude_n` 上它在 `delta=1/n` 处从 `1` 直接跳到 `0`；而期望成本 `\bar R_delta` 可用“以概率 `1-n delta` 查询”线性插值。因此期望模型中的强直和（Blais-Brody 2019；Suruga 的精确版）不能照搬到硬预算模型。

## 4. 一般图景与边界

把本文与 `general-case.md` 合并，当前状态是：

| 层 | 结论 |
|---|---|
| 任意固定有限 total relation | 极限 `\lim_k R_\epsilon(f^k)/k=a(f)=\bar R_0(f)` 已证（定理 1），同时闭合 Suruga 查询模型的 worst-case 间隙 |
| 任意固定有限任务的有限 `k` | 精确上下界：`max_t (kK_f(t)-c_\epsilon)/t <= R_\epsilon(f^k) <= min` 剖面反演 / Markov / Chebyshev |
| 增长任务族 `(f_n,k_n)` | 比值可以取遍 `[0,1]`（定理 2）；不存在只依赖 `a,D` 的统一正下界 |
| 单副本误差曲线的直和 | 硬预算 `R_\epsilon(f^k)` 与 `k R_{\delta_k}(f)` 可相差无界因子（定理 4）；误差分配上界 (0.6) 精确覆盖 `Exclude_n` |
| 仍开放 | 对一般自然函数族计算 `K_f(t)` 或 `tau_f(eta)`；一般任务硬预算上侧的最优集中界；通信复杂度对应 worst-case 极限（Suruga 的通信论文 2608.04141 仍给夹逼） |

因此，“一般情形”不再能由一个标量 `a(f)` 或单副本曲线 `R_delta(f)` 概括；但也不是只能写在剖面判据里：固定任务已经精确解决，增长族已经有可实现的完整相图、无界失败机制和可操作的误差分配上界。

## 5. 复算

新增脚本：

```powershell
node research\amortized-query\general_family_checks.mjs
```

核对内容与最近一次输出（`general_family_results.json`）：

- 总计 `295` 项断言；
- `75` 组相图检查：`epsilon\in{0.05,0.1,0.25,0.5,0.8}`、`lambda` 取 `{0.5,1,1.5,3,8} c_epsilon`、`n\in{512,2048,8192}`，验证 (0.5) 与误差尺度 `O(1/n)`；
- `20` 组阈值检查：`k=m+1` 时 `R=1` 且 `delta_k<1/n`，验证定理 4 的跳跃；
- `80` 组分配检查：误差分配上界在 `Exclude_n` 各 `n,k,epsilon` 上与精确值一致。

统一复算入口同步加入该脚本：

```powershell
node research\amortized-query\verify-all.mjs
```

最近一次全量结果为 `status: "ok"`。