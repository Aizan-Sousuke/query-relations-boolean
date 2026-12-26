# 直和猜想研究报告（最终汇总）

日期：2026-12-23。本文把本仓库关于摊销查询的完整证明与反例，同通信复杂度、张量秩的截至当日文献状态汇总在一起。查询复杂度部分给出可检查的证明与复算脚本；通信复杂度和张量部分明确区分“独立证明”“文献结论”和“近期预印本”，未把预印本长证明冒充为已独立复核。

新增 [固定分布的两项极限证明与投稿审校](query-publication-review.md)，对应 Suruga 定理 1 的式 (3)、(5)。下文第 2.1.2 节只讨论式 (6)。这些推导尚未经过独立同行审查。

## 0. 核心结论

单值布尔版本见[审校补充](../research/amortized-query/boolean-audit.md)。允许承诺仍有精确对数损失反例。完整立方体上，任意不交阈值门的异或以及长度至少 √k 的对称布尔函数满足平方根上界。任意全布尔函数尚未统一判定。

[有限批量审校版](../research/amortized-query/finite-batch-sharpness.md) 补充精确误差尺度上的单侧上界及搜索族精确公式。设 S 为 k 个独立单元素随机排列搜索成本之和，则预算 B 下最优最坏成功率为 E[2^{−(S−B)₊}]。因此固定 0<ε<1、N≥3 时，
\[
R_\varepsilon(Search_N^k)=ka_N+\sigma_N\Phi^{-1}(1-\varepsilon)\sqrt{k}+O_\varepsilon(N).
\]
σ_N 是单块标准差。ε<1/2 时证明平方根正向损失不可普遍消除。对一般关系，精确 δ_k 尺度的 √log k 因子不可统一消除。见[英文预印本](../paper/manuscript.pdf)及[审校记录](log-penalty-audit.md)。固定任意 0<ε<1，对所有有限关系取上确界，(Rε−kb(δ_k))/a 的量级为 Θ(√(k ln k))。该结论仅针对有符号的上侧差值。

| 对象 | 状态 | 结论 |
|---|---|---|
| 确定性查询 | 完整证明 | 有限任务满足精确直和 `D(f^k)=kD(f)`。 |
| 零错误随机查询 | 完整证明 | 有限任务满足精确直和 `a(f^k)=ka(f)`。 |
| 固定有限任务、固定误差 | 完整证明 | `lim_{k→∞}R_ε(f^k)/k=a(f)=` zero-error worst-case expected，并有通用集中上界与精确剖面下界；同时闭合 arXiv:2608.04152v1 在查询硬预算 `R_ε` 上的 worst-case 间隙。 |
| 随机查询、任务规模同时增长 | 反例、精确相图与剖面判据 | 统一 `R/k→a` 与 `ka-O(D√k)` 型界均为假；`Exclude_n` 沿 `k_n=⌊λn⌋` 给出精确相图且可实现 `[0,1]` 中任意摊销比；`K_{f^k}=kK_f`，下界判据等价于 `k a τ_f(η)→∞`；`G_{n,n}` 在 `k=2` 已失败。 |
| `Search_n` 全族 | 完整证明 | 对任意 `n≥2`，`R_ε(Search_n^k)/(k a_n)=1±O_ε(k^{-1/2})`，无 `n,k` 耦合门槛。 |
| 固定有限库直积增长族 | 完整证明 | 对任意固定有限任务库 `{g_i}`，`F_m=∏g_i^{m_i}`、`N=∑m_i`，任意 `k≥1` 有 `R_ε(F_m^k)/(k a(F_m))=1±C_ε/√(kN)`；`k=1` 即 `R_ε(g^N)=N a(g)±O_ε(√N)`。 |
| 承诺搜索族 `S_{n,m}` | 完整证明 | 精确 `a_{n,m}=(n+1)/(m+1)-1/C(n,m)`；当 `k≥(c_ε/C_0)max{1,(m+1)^4/n²}` 时 `R_ε(S_{n,m}^k)/(k a_{n,m})=1±C_ε/√k`，常数不依赖 `n,m`；固定 `m` 或 `m=O(√n)` 只需常数级门槛。 |
| 多输出关系反例 `Exclude_n` | 完整证明 | `a=D=1`，`R_ε(f_n^k)=max{0,k-⌊c_ε/t_n⌋}`；`k_n=⌊λn⌋` 时比值趋于 `max{0,1-c_ε/λ}`，可精确取遍 `[0,1]`；硬预算 `k R_{δ_k}` 强直和可差无界因子。 |
| 单值 promise 反例 `Gap_n` | 完整证明 | `a=D=n/2+1`，取 `k=n` 时 `R_ε(Gap_n^n)=O_ε(n log n)=o(n a)`。 |
| 无承诺 total Boolean 反例 `G_{n,n}` | 完整证明 | 零错误 `Ω(n²)`，单边错误 `Õ(n)`；取 `k=n` 后 `R_ε(G^n)=Õ_ε(n²)=o(n a)`，加性 `O(D√k)` 界也失败。 |
| 确定性通信，全函数 | 文献反例 | 强直和已被反驳；统一线性下界仍开放。 |
| 随机通信，全函数最坏输入 | 部分反例与预印本 | 整组误差双侧线性界已被反驳；统一线性下界仍未解决。 |
| 复三阶张量 | 文献反例与部分证明 | 普通秩、边界秩均有严格次可加例子；同一张量重复直和部分开放。 |

## 1. 模型、误差与量词

设 `X` 为有限输入集，`f(x)⊆Y` 非空，单值函数是其特例。批量任务 `f^k` 要求一次输出全部 `k` 个答案。

- `D(f)`：确定性最坏查询数。 B(f) 为去重后可用的统一深度上界，可取输入位置数，区别于最小确定性最坏深度 D(f)。
- `a(f)`：零错误随机算法的最坏期望查询数，
  \[
  a(f)=\inf_{\mathcal A}\max_x \mathbb E_{\mathrm{coins}}[Q_{\mathcal A}(x)].
  \]
- `R_ε(f^k)`：公开随机币算法在每个输入、每个随机币结果上统一不超过的硬查询预算，且对每个输入以至少 `1-ε` 概率输出整组正确答案。
- `\bar R_ε`：先对币取期望、再对输入取最大的版本。

查询复杂度中，“格子查询”一次读取整个 `(v,L,R,\pi)` 四元组；“位查询”一次读取一位。把指针和值按二进制编码后，一次格子查询可用 `O(log n)` 次位查询模拟。因此格子模型越强，同一下界对位模型仍成立。

## 2. 查询复杂度

### 2.1 固定有限任务：精确直和与通用剖面

对任意固定有限查询任务和 `k` 份独立实例：

1. 确定性查询精确可加：`D(f^k)=kD(f)`。
2. 零错误随机查询精确可加：`a(f^k)=ka(f)`。
3. 对固定 `0<ε<1`，有完整证明
   \[
   \lim_{k\to\infty}\frac{R_\varepsilon(f^k)}{k}=a(f).
   \]

有限 `k` 的通用上下界为
\[
\left\lceil\max_{t>0}\frac{kK_f(t)-c_\varepsilon}{t}\right\rceil
\le R_\varepsilon(f^k)
\le
\left\lceil k a(f)+\frac{B(f)}2\sqrt{\frac{k}{\varepsilon}}\right\rceil,
\qquad c_\varepsilon=-\ln(1-\varepsilon),
\]
其中通用剖面
\[
V_f(t)=\max_{p\in\Delta(\mathcal T)}\min_x
\mathbb E_{T\sim p}\!\left[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ 合法}\}\right],
\qquad K_f(t)=-\ln V_f(t).
\]
由有限极小极大定理，`V_f(t)=\min_\mu W_\mu(t)`，所以该下界已经囊括所有只以 `W_\mu(t)^k` 为唯一乘积上界的证明。

固定 f 时 K_f(t)=a(f)t+O(t²)，见 positive-classes.md 引理 1。若 B(f_n)/√k_n→0，则有如下充分条件
\[
\frac{R_\varepsilon(f_n^{k_n})}{k_n}-a(f_n)\to0
\Longleftarrow
\max_{t>0}\left\{\frac{K_{f_n}(t)}t-\frac{c_\varepsilon}{k_n t}\right\}_+-a(f_n)\to0.
\]
这里不声称绝对误差的逆向。

进一步，剖面本身对直和严格乘法：
\[
V_{f^k}(t)=V_f(t)^k,\qquad K_{f^k}(t)=kK_f(t).
\]
同时，对 `0<alpha<1`，令 `c_alpha=-ln(1-(1-alpha)epsilon)`、`ell_alpha=ln(1/(alpha epsilon))` 且 `t_{alpha,k}=sup{t:kK_f(t)<=c_alpha}`，有剖面反演上界
\[
R_\varepsilon(f^k)\le \left\lceil\frac{\ell_\alpha}{t_{\alpha,k}}\right\rceil.
\]
取 `alpha=1/2` 并与通用下界、Markov 界、Chebyshev 界合并即得
\[
\max\left\{0,\left\lceil\max_{t>0}\frac{kK_f(t)-c_\varepsilon}{t}\right\rceil\right\}
\le R_\varepsilon(f^k)
\le \min\left\{
\left\lceil\frac{\ln(2/\varepsilon)}{t_{\varepsilon,k}}\right\rceil,\
\left\lceil\frac{k a(f)}{\varepsilon}\right\rceil,\
\left\lceil k a(f)+\frac{B(f)}2\sqrt{\frac{k}{\varepsilon}}\right\rceil
\right\}.
\]

#### 2.1.1 一般阈值：线性化半径

定义 `tau_f(eta)=sup{t>0:K_f(t)>=(1-eta)a(f)t}`（`0<eta<1`）。令 `ell_epsilon(f,k):=a(f)-inf_{t>0}(Delta_f(t)/t+c_epsilon/(k t))`，其中 `Delta_f(t)=a(f)t-K_f(t)>=0`。则对任意任务序列 `(f_n,k_n)`，
\[
\frac{\ell_\varepsilon(f_n,k_n)}{a(f_n)}\to1
\iff
\forall\eta>0,\quad k_n a(f_n)\tau_{f_n}(\eta)\to\infty.
\]
因此若再有一致零错误集中界（例如 `B(f_n)/(a(f_n)sqrt(k_n))->0`，或更弱地用最优零错误策略的方差 `v(f_n)` 满足 `v(f_n)/(a(f_n)^2 k_n)->0`），就有
\[
\frac{R_\varepsilon(f_n^{k_n})}{k_n a(f_n)}\to1.
\]
当 k→∞ 且 a>0 时，真实相对直和、单份最坏期望成本 b(1/k)/a→1、剖面下界相对收敛和所有 0<η<1 的 kaτ(η)→∞ 四者等价。固定 k 的逆向推论不成立。见 [增长批量定理](../research/amortized-query/growing-batches.md)。

随机停止并在中止时重做，给出任意任务的单侧估计
\[
\frac{R_\varepsilon(f^k)}{ka}\le\frac{b(\varepsilon/(2k))}{a}
+\frac{\ln(4/\varepsilon)+4/\varepsilon}{\sqrt{k}}+\frac1{ka}.
\]
若能以最坏期望成本 v 精确验证答案，则相对误差绝对值至多 v/a+Oε(1/√k)。此处 v 是验证成本。单靠零错误策略的方差或逐任务零点曲率无法推出相对收敛，见 [审校及反例](../research/amortized-query/growing-necessity.md)。

此外，对任意任务与 `k>=2` 有 `R_epsilon(f^k)<=k R_{delta_k}(f)`，其中 `delta_k=1-(1-epsilon)^{1/k}`。因此 `G_{n,n}` 在固定 `k=2` 时已经满足 `R_epsilon(G_{n,n}^2)=O_epsilon(R_epsilon(G_{n,n}))=o(2a(G_{n,n}))`：强摊销直和的失败并不需要 `k` 增长。完整推导与统一阈值表见 `research/amortized-query/general-case.md`。

#### 2.1.2 固定任务硬预算间隙的闭合与增长族精确相图

Daiki Suruga，[Zero-error expectation equals amortized query complexity](https://arxiv.org/abs/2608.04152v1)（2026 预印本），对有限 total relation 证明期望成本精确极限 `lim_k \bar R_ε(f^k)/k=(1-ε)\bar R_0(f)`，并对硬预算 worst-case 成本只给出

\[
(1-\varepsilon)\bar R_0(f)\le\liminf_k\frac{R_\varepsilon(f^k)}k\le\limsup_k\frac{R_\varepsilon(f^k)}k\le\bar R_0(f),
\]

并把最坏情形极限是否存在的问题列为开放问题。该论文的 `R_ε` 与本仓库硬预算 `R_ε` 定义完全一致。本仓库已证的固定任务极限 `R_ε(f^k)/k→a(f)` 与 `a(f)=\bar R_0(f)` 对齐后，直接得到

\[
\boxed{\lim_{k\to\infty}\frac{R_\varepsilon(f^k)}k=\bar R_0(f)}
\]

对任意有限 total relation 与 `0<ε<1` 成立。因此查询模型中的 worst-case 间隙已经闭合：极限存在并等于上端点，`(1-ε)\bar R_0(f)` 下端点对 `ε>0` 且 `a(f)>0` 严格不紧。期望成本极限仍为 `(1-ε)\bar R_0(f)`，二者差一个 `1/(1-ε)` 因子。该结论不涉及 Suruga 的通信论文 `arXiv:2608.04141`、分布最坏成本分支或量子查询。完整证明见 `research/amortized-query/general-family.md` 第 1 节。

本仓库进一步给出增长族上非判据型的定量结论。对 `Exclude_n`，记 `c_ε=-ln(1-ε)`、`t_n=-ln(1-1/n)`，取 `k_n=⌊λn⌋`，精确值 `R_ε(f_n^k)=max{0,k-⌊c_ε/t_n⌋}` 给出

\[
\lim_{n\to\infty}\frac{R_\varepsilon(f_n^{k_n})}{k_n a(f_n)}
=\max\left\{0,1-\frac{c_\varepsilon}{\lambda}\right\}.
\]

令 `λ` 变化，该比值取遍 `[0,1]`；而 `a(f_n)=D(f_n)=1`。因此不存在任何只依赖 `a,D` 的统一正常数下界。更进一步，硬预算模型下 `R_ε(f^k)` 不满足 `R_ε(f^k)≥C k R_{δ_k}(f)`（`δ_k=1-(1-ε)^{1/k}`）：在 `k_n=⌊c_ε/t_n⌋+1` 处 `R_ε(f_n^{k_n})=1`，但 `R_{δ_n}(f_n)=1` 且 `k_n \asymp c_ε n`，比值以 `1/n` 速率趋零。作为上界侧替代，对任意有限任务有误差分配定理

\[
R_\varepsilon(f^k)\le
\min_{\substack{0\le\delta_i<1\\\prod_i(1-\delta_i)\ge1-\varepsilon}}
\sum_{i=1}^k R_{\delta_i}(f),
\qquad R_0(f)=D(f),
\]

它在 `Exclude_n` 上取到精确值。完整证明与复算见 `research/amortized-query/general-family.md`。

### 2.2 `Search_n`：规模增长时的均匀解

输入为非空 `S⊆[n]`，查询 `i∈S`，输出任一 `i∈S`。单实例零错误复杂度为
\[
a_n=\frac{(n-1)(n+2)}{2n}.
\]
该任务的权重剖面没有小 `t` 平台，由此得到对所有 `n≥2` 同时成立的显式界
\[
\left|\frac{R_\varepsilon(\mathrm{Search}_n^k)}{k\,a_n}-1\right|
\le
\frac1{\sqrt{\varepsilon k}}
+\frac{2\sqrt{c_\varepsilon/6}}{\sqrt{k}}
+\frac{8\sqrt e\,c_\varepsilon+1}{k}.
\]
右侧不依赖 `n`，所以对任意满足 `k→∞` 的序列 `n=n(k)`，都有
\[
\frac{R_\varepsilon(\mathrm{Search}_n^k)}{k\,a_n}\longrightarrow1
\]
且误差为统一的 `O_ε(k^{-1/2})`。完整推导与数值核对见 `uniform-direct-sum.md`。

### 2.3 正面可证的两整类：固定块直积与承诺搜索 `S_{n,m}`

之前的结果把一般增长族化成剖面/半径判据，并给出反例。这里补上两片无需判据、直接对整类成立且带显式界的正面区域；完整证明见 `research/amortized-query/positive-classes.md`。

#### 2.3.1 固定有限库的直积类

**引理（有限任务局部线性化）。** 对任意有限任务 `g` 且 `a(g)>0`，存在 `t_g>0`、`C_g>0`，使
\[
K_g(t)\ge a(g)t-C_gt^2,\qquad 0<t\le t_g.
\]
证明只用有限决策树集合：将分布 `p` 分成零错误部分与坏树质量 `α`；若 `α` 大，则某个输入上的合法概率直接低于 `1-a(g)t`；若 `α` 小，则用零错误策略在某输入上的均值至少 `a(g)`，再对 `e^{-tq}` 用 `[0,B]` 上的凸函数弦上界。两种情形都给出 `V_g(t)≤1-a(g)t+C_1t²`，取负对数即得引理。

设固定有限任务库为 `g_1,...,g_s`，`a_i=a(g_i)>0`、`B_i=B(g_i)`；取引理中的 `t_i,C_i`，其中 B_i 取所用最优策略的深度上界。令
\[
t_*=\min_i t_i,\quad C_*=\max_i C_i,\quad
a_{\min}=\min_i a_i,\quad B_{\max}=\max_i B_i.
\]
对非零重数 `m=(m_1,...,m_s)`，`N=∑m_i`，记 `F_m=∏g_i^{m_i}`、`a(F_m)=∑m_i a_i`。

**定理.** 对任意 `k≥1`、`0<ε<1`，
\[
\boxed{
\left|\frac{R_\varepsilon(F_m^k)}{k\,a(F_m)}-1\right|
\le\frac{C_\varepsilon}{\sqrt{kN}},
}
\]
其中
\[
c_\varepsilon=-\ln(1-\varepsilon),\qquad
C_{\rm low}=\max\left\{2\sqrt{C_*c_\varepsilon},\frac{2c_\varepsilon}{t_*}\right\},
\]
\[
C_\varepsilon=\max\left\{
\frac{C_{\rm low}}{a_{\min}},\
\frac{B_{\max}}{2a_{\min}\sqrt{\varepsilon}}+\frac1{a_{\min}}
\right\}.
\]

**证明要点.** 上界：独立运行每块的最优零错误随机策略，总查询数均值至多 `A=ka(F_m)`、方差不超过 `kN B_max²/4`，Chebyshev 截断给出 `A+(B_max/2)√(kN/ε)+1`。下界：混合直积的剖面可加性 `K_{g×h}=K_g+K_h` 与幂乘法给出 `K_{F_m^k}(t)=∑k m_iK_{g_i}(t)≥At-C_*kNt²`（`0<t≤t_*`）；再用通用剖面下界，对 `t≤t_*` 最大化 `(At-C_*kNt²-c_ε)/t`，最优损失在 `M=kN` 大时为 `2√(C_*c_εM)`、在 `M` 小时由 `2c_ε/t_*` 控制，统一得 `R≥A-C_low√M`。合并两侧并除以 `A≥a_min kN` 即得结论。

三个直接推论：

- 取单一积木 `g` 和 `k=1`，得到 `R_ε(g^N)=N a(g)±O_{\varepsilon,g}(√N)`；规模增长本身并不导致摊销比值下降。
- 任意有限混合、任意重数增长都有一致 `O(1/√(kN))` 误差，常数只依赖任务库与 `ε`。
- 积木可以是多输出关系、promise 任务或 total Boolean 函数。反例 `Exclude_n` 不在该库中：它的答案标签数和零查询成功率 `1-1/n` 都随 `n` 变化，不能由固定有限库生成。

#### 2.3.2 承诺搜索全参数族 `S_{n,m}`

对 `1≤m<n`，输入满足 `S⊆[n]`、`|S|≥m`，查询成员关系并输出任一 `i∈S`。`m=1` 是 `Search_n`，`m=n-1` 退化为 `Exclude_n` 型任务。随机排列直到命中（或在 `n-m` 次未命中后直接输出剩余元素）给出精确零错误期望
\[
a_{n,m}=\frac{n+1}{m+1}-\frac{1}{\binom{n}{m}}.
\]
对均匀 `m` 元子集分布，设 `Q=min(T,n-m)`，则 `ET=(n+1)/(m+1)`、`Var(T)≤(ET)²`，故 `EQ²≤8a_{n,m}²`。独立运行 `k` 份并由 Chebyshev 得无条件上界
\[
R_\varepsilon(S_{n,m}^k)\le k a_{n,m}+a_{n,m}\sqrt{\frac{8k}{\varepsilon}}+1.
\]
下界侧，记 `T_m=ln(1+1/m)`、`C_0=7e/2`。在均匀 `m` 元子集分布上，所有 `t≤T_m` 时“继续查询到命中”的树最优（对剩余 `N,M` 的递推归纳），其矩生成函数满足
\[
-\ln\mathbb E e^{-tQ}\ge a_{n,m}t-C_0a_{n,m}^2t^2,
\qquad t\le T_m,\quad a_{n,m}t\le1.
\]
把该分布代入任务剖面，再与通用剖面下界合并，可得：只要
\[
k\ge\frac{c_\varepsilon}{C_0}
\max\left\{1,\frac{(m+1)^4}{n^2}\right\},
\]
就有
\[
\boxed{
\left|\frac{R_\varepsilon(S_{n,m}^k)}{k\,a_{n,m}}-1\right|
\le\frac{C_\varepsilon}{\sqrt k},\qquad
C_\varepsilon=\max\left\{\sqrt{14e\,c_\varepsilon},\ \sqrt{\frac8\varepsilon}+1\right\}.
}
\]
这里用到 `a_{n,m}≥n/(m+1)`、`a_{n,m}≥1`、`T_m≥1/(m+1)` 与 `R≤ka+a√(8k/ε)+1`；常数完全不依赖 `n,m`。

覆盖区域：固定 `m` 或 `m=O(√n)` 时门槛只需 `k≥O_ε(1)`；`m=Θ(n)` 时充分条件是 `k≳_ε n²`。在 `m=n-1` 边界，任务等价于 `Exclude_n`，精确值为
\[
R_\varepsilon(S_{n,n-1}^k)=\max\left\{0,\ k-\left\lfloor\frac{c_\varepsilon}{-\ln(1-1/n)}\right\rfloor\right\}.
\]
固定误差下，全 m 一致相对误差为 Oε(1/√k+n/k)。沿 n→∞，一致收敛当且仅当 k/n→∞。中间区 n≪k≪n² 的极限为 1，但端点 m=n−1 排除了统一平方根速率。 证明见 positive-classes.md 第 3 节。
### 2.4 规模增长时统一强直和的反例

#### 2.4.1 多输出关系 `Exclude_n`

取 `X_n={e_1,...,e_n}`，`f_n(e_i)=[n]\setminus{i}`，即输出任意一个不等于隐藏编号的编号。一次查询即可零错误完成，故
\[
a(f_n)=D(f_n)=1.
\]
令
\[
t_n=-\ln\!\left(1-\frac1n\right),\qquad
m_{n,\varepsilon}=\left\lfloor\frac{c_\varepsilon}{t_n}\right\rfloor.
\]
零查询猜输出对每块成功率为 `1-1/n`，而任何批量协议至少必须查询 `k-m` 块。因此对任意 `k,ε` 有精确值
\[
\boxed{R_\varepsilon(f_n^k)=\max\{0,k-m_{n,\varepsilon}\}.}
\]
取 `k=n`，有 `m_{n,ε}~c_ε n`，故
\[
\frac{R_\varepsilon(f_n^n)}n\longrightarrow
\max\{0,1-c_\varepsilon\}
=\max\{0,1+\ln(1-\varepsilon)\}<1=a(f_n).
\]
其通用剖面恰为 `K_{f_n}(t)=min{t,t_n}`；`t≈1/n` 处的平台正是反例原因。

#### 2.4.2 单值 promise 函数 `Gap_n`

取偶数 `n≥4`、`r=n/2`，输入域为
\[
\mathcal X_n=\{S\subseteq[n]:|S|=0\text{ 或 }|S|\ge r\},
\qquad
g_n(S)=\mathbf 1\{S\ne\varnothing\}.
\]
这是输入集上的单值布尔函数，但仍有 promise。空输入上每条零错误路径至少查询 `r+1` 位：否则未查位置可取 `r` 个构成非空合法集合，与空输入记录一致。固定查询 `r+1` 位即可判定，因此
\[
a(g_n)=D(g_n)=\frac n2+1.
\]
批量中对每块均匀采样 `q` 位，采样到 `1` 就接受；正块漏检率至多 `2^{-q}`。取 `q=⌈log₂(k/ε)⌉` 并对 `k` 块取并集界，
\[
R_\varepsilon(g_n^k)\le
k\min\left\{\frac n2+1,\left\lceil\log_2\frac{k}{\varepsilon}\right\rceil\right\}.
\]
固定 `k=n` 时
\[
\frac{R_\varepsilon(g_n^n)}{n\,a(g_n)}
\le
\frac{\lceil\log_2(n/\varepsilon)\rceil}{n/2+1}\longrightarrow0.
\]
该例已满足单值布尔，但仍依赖 promise；下一例去掉 promise。

#### 2.4.3 无承诺 total Boolean 函数 `G_{n,n}`

取偶数 `n≥8` 和一棵有 `n` 个带标号叶子的平衡有向二叉树 `T`，树高 `O(log n)`。在 `[n]×[n]` 每个格子放四元组
\[
(v,L,R,\pi)\in\{0,1\}\times(M\cup\{\bot\})^3,\qquad M=[n]^2.
\]
定义 `g_{n,n}` 输出 `1` 当且仅当：

1. 恰有一列 `b` 的所有格子值为 `1`；
2. 列 `b` 中恰有一个格子 `a` 的四元组不同于 `(1,⊥,⊥,⊥)`；
3. 对每个 `j≠b`，从 `a` 按路径 `T(j)` 沿左右指针无中断到达第 `j` 列某个值为 `0` 的格子 `z_j`；
4. `G={j≠b:\pi(z_j)=a}` 的大小恰好为 `n/2`。

每个输入上都有确定输出，因此它是定义在整个立方体上的 total Boolean 函数，无 promise。

**零错误下界。** 对每个偶数 `n≥8`，完整势函数证明给出
\[
R_0^{\mathrm{cell}}(g_{n,n})\ge\frac{n^2}{64}.
\]
证明使用难分布：每列独立均匀放一个零、所有指针为 `⊥`。若一段记录只发现 `<n/2` 个零且查询不超过 `n(n-1)-2n`，可删掉未发现零列中的目标叶，把剩余满二叉树嵌入未查询格，补成一个与全部回答一致的正输入。定义失守列数 `A_t`、未失守列查询数 `B_t` 及势函数
\[
I_t=A_t+\frac2n B_t.
\]
按“已失守列”“刚好越过 `n/2` 次查询阈值”“仍不超过阈值”三种情况逐项计算，得到
\[
\mathbb E[I_{t+1}-I_t]\le\frac4n.
\]
取 `t_0=⌊n²/16⌋`，则 `E[I_{t_0}]≤n/4`，Markov 不等式使至少一半难输入满足 `I_{t_0}<n/2`；在这些输入上若提前停机就会由补全引理产生矛盾。因此
\[
\mathbb E_{\mathsf{hard}}[Q]\ge\frac12\left\lfloor\frac{n^2}{16}\right\rfloor\ge\frac{n^2}{64},
\]
再由 Yao 原理得到随机零错误下界。完整推导逐步展开在 `total-boolean-counterexample.md` 第 2.2 节。

**单边错误上界。** 对给定列 `j`，扫描第 `j` 列得到候选特殊格集合 `C`，记候选列集合 `B={col(a):a∈C}`。当 `|B|≥2` 时，取候选 `a` 与另一候选列 `k`，按 `T(k)` 走指针：若到达第 `k` 列零格，则该列不可能全 `1`，删去该列全部候选；否则 `a` 不可能是特殊格，删去 `a`。每轮删去至少一个候选或一整列候选，至多 `n` 轮、每轮 `O(log n)` 次查询。最后扫描剩余列验证唯一特殊格，再从该格核验所有 `n-1` 条路径并统计 `|G|`。该确定性判定器 `Good(j)` 精确判定“输入为正且 `j∈G`”，用 `O(n log n)` 次格子查询。均匀随机取 `j` 得到单边错误 `1/2` 算法；重复两次得单边错误 `1/4`，故位查询上界为
\[
R_{1/4}(G_{n,n})=\widetilde O(n).
\]
每个格子编码为 `1+3⌈log₂(n²+1)⌉=O(log n)` 位，输入长度为 `N_n=O(n² log n)`，且函数定义在完整布尔立方体上。

**批量反例。** 对 `k` 块独立重复上述单边错误 `1/4` 算法
\[
t=\left\lceil\log_4\frac{4k}{\varepsilon}\right\rceil=O\!\left(\log\frac{k}{\varepsilon}\right)
\]
次并取 OR。负块永不误收，正块错误率至多 `(1/4)^t≤ε/(4k)`，对 `k` 块用并集界即得
\[
R_\varepsilon(G_{n,n}^k)
\le
O_\varepsilon\!\left(kn\log^2 n\log\frac{k}{\varepsilon}\right)
=\widetilde O_\varepsilon\!\left(kn\log\frac{k}{\varepsilon}\right).
\]
取 `k=n`：
\[
R_\varepsilon(G_{n,n}^n)=\widetilde O_\varepsilon(n^2),
\qquad
n\,a(G_{n,n})=\Omega(n^3),
\]
从而
\[
\frac{R_\varepsilon(G_{n,n}^n)}{n\,a(G_{n,n})}
\le
O_\varepsilon\!\left(\frac{\log^2 n\log(n/\varepsilon)}n\right)\longrightarrow0.
\]
又因 `D(G_{n,n})≤N_n=O(n² log n)`，有
\[
D(G_{n,n})\sqrt n=O(n^{2.5}\log n)=o(n^3),
\]
所以 `R_ε(f^k)≥ka(f)-C D(f)√k` 型加性直和界对任意常数 `C` 也在该 total Boolean 函数族上失败。完整证明与 `Good(j)` 消去证明见 `total-boolean-counterexample.md`。

### 2.5 查询模型状态表

| 模型/限制 | 固定有限任务 | 规模同时增长 |
|---|---|---|
| 确定性 | 精确可加 | 可由总深度/查询数界定 |
| 零错误随机 | 精确可加 | 统一强极限不自动成立 |
| 常数误差随机，一般关系 | `R/k→a` | `Exclude_n` 使强形式失败 |
| 常数误差随机，单值布尔 | 同上 | `Gap_n`（promise）失败 |
| 常数误差随机，total Boolean | 同上 | `G_{n,n}` 无 promise 失败 |
| `Search_n` 全族 | 精确单块 `a_n` | 已证统一 `1±O_ε(k^{-1/2})` |
| 固定有限库直积 `∏g_i^{m_i}` | 精确单块 `Σm_i a_i` | 已证统一 `1±C_ε/√(kN)`，含 `k=1` 的整批增长 |
| 承诺搜索 `S_{n,m}` | 精确单块 `a_{n,m}` | 条件 `k≥(c_ε/C_0)max{1,(m+1)^4/n²}` 下已证统一 `1±C_ε/√k`，常数不依赖 `n,m` |

## 3. 通信复杂度：截至当日的文献状态

以下不是本轮查询证明的推论；通信模型允许跨块发送任意消息，量词和结论必须分别处理。

### 3.1 确定性通信

- **强形式已被反例反驳。** Simon Mackenzie、Abdallah Saffidine，[Refuting the Direct Sum Conjecture for Total Functions in Deterministic Communication Complexity](https://arxiv.org/pdf/2411.19003) 给出复杂度无界的全布尔函数族，在修订预印本第 5 节取 `k=178` 已可节省固定正比例。因此精确直和及 `D(f^k)≥k(D(f)-C)` 均不成立。
- 对固定 `f`，令 `a_k=D(f^k)`。分批得次可加性 `a_{qm+r}≤q a_m+a_r`，故 `lim_k a_k/k=inf_m a_m/m`；一次严格节省即可否定该函数的精确极限。
- **仍未解决：** 对所有全函数统一的线性下界。已知
  \[
  \max\{D(f),k(\sqrt{D(f)/2}-\log_2 n-O(1))\}
  \le D(f^k)\le kD(f),
  \]
  以及 `D(f^k)≥k log₂ rank_{\mathbb R}M_f`。根号项远弱于线性，且 `D=O(log rank)` 的族才有常数因子下界。

### 3.2 随机化通信

- **有限批量部分进展。** Minbo Gao、Penghui Yao、Yifan Zhou，[An Almost Tight Compression for Interactive Communication](https://arxiv.org/html/2612.20520v1)（2026 预印本）在固定 `0<ε<ρ<1/2`、单份复杂度足够大时给出逐坐标误差的 `Ω_{ε,ρ}(k D_ρ^μ(f)/log(2+k))` 压缩下界。固定常数误差下，已知
  \[
  R_\varepsilon^{\mathrm{per}}(f^k)\le R_\varepsilon(f^k)
  \le\min\{kD(f),O_\varepsilon(k\log(2k)R_\varepsilon(f))\}.
  \]
- **整组误差双侧线性已被反驳。** Blais、Brody，[Optimal Separation and Strong Direct Sum for Randomized Query Complexity](https://arxiv.org/abs/1908.01020) 通过查询到通信提升给出全函数达到 `Θ(k log k R_{1/3}(f))` 的族。
- **指定分布版已被反驳。** Gao–Yao–Zhou 基于 Rao–Sinha 构造，存在随 `k` 变化的布尔函数与分布，使 `D_ρ^μ=Ω(log k)` 而 `D_ε^{μ,k}=O(k log log k)`；这是分布下界，不是全函数最坏输入下界。
- **固定任务、整组误差：预印本与条件性结果。** Daiki Suruga，[Zero-error information equals amortized communication complexity](https://arxiv.org/html/2608.04141v1) 用零错误内部信息复杂度 `I_0` 给出
  \[
  \lim_k\bar R_\varepsilon(f^k)/k=(1-\varepsilon)I_0(f),\qquad
  (1-\varepsilon)I_0(f)\le\liminf_k R_\varepsilon(f^k)/k\le\limsup_k R_\varepsilon(f^k)/k\le I_0(f).
  \]
  一般搜索关系已有 `I_0=O(s)`、`R_ε=2^{Ω(s)}` 的分离；但关系可用多答案，不能据此裁定 total 单值函数。最坏输入全函数随机通信的统一线性下界仍未解决。
- 指定分布的零错误平均通信也有反例：Kol–Moran–Shpilka–Yehudayoff，Direct Sum Fails for Zero Error Average Communication（ITCS 2014）。

## 4. 张量秩

取复数域有限维三阶张量，`R` 为普通秩，`\underline R` 为边界秩。

- **反例。** Yaroslav Shitov，[A counterexample to Strassen's direct sum conjecture](https://arxiv.org/abs/1712.08660)，Acta Mathematica 222（2019），给出普通秩严格次可加；Arnold Schönhage（1981）给出边界秩严格次可加。
- **两分量常数因子已解决。** 投影与拼接给出
  \[
  \frac{R(A)+R(B)}2\le\max\{R(A),R(B)\}\le R(A\oplus B)\le R(A)+R(B),
  \]
  边界秩同理。多分量最大值法只给平均值。
- **同一张量重复直和仍有缺口。** 展平秩给出
  \[
  \max\{R(T),k\,d(T)\}\le R(T^{\oplus k})\le kR(T).
  \]
  一般相同张量 `T` 是否对所有 `k` 精确可加尚未统一判定；`2×2` 矩阵乘法张量两副本为 `14=2×7`（Rupniewski，2022）。
- Kronecker 幂的渐近秩由 Strassen 渐近谱定理满足 `\widetilde R(T^{\oplus k})=k\widetilde R(T)`；这里依赖文献定理，不把渐近秩加性误当成普通秩直和。

## 5. 仍开放的问题与可验收目标

| 问题 | 当前障碍 | 最小可验收目标 |
|---|---|---|
| 一般增长任务族的线性化半径 | `K_{f_n}(t)` 与 `τ_{f_n}(η)` 在自然全布尔函数族上缺少复杂度不变量刻画 | 用证书复杂度/块敏感度/多项式次数等给出 `τ_f(η)` 上下界，或给出新的显式半径族 |
| 承诺搜索 | 已确定全 m 一致收敛门槛 | 求各参数的有限批量精确值 |
| 确定性通信统一线性界 | 矩形覆盖转协议损失平方，跨块消息混合输入 | 对 `D/log rank` 无界的显式族证明每份下界超过 `√D` 的无界因子 |
| 最坏输入随机通信 | 逐坐标误差与整组误差的聚合不同，分布版反例不能直接使用 | 在全函数族上同时给出低成本协议与单份随机下界；或证明统一线性下界 |
| 通信固定任务整组误差 | Suruga 夹逼未证明硬上限极限存在，且 `I_0` 与单份 `R_ε` 关系未定 | 对全函数给出 `I_0=o(R_ε)` 的族，判定 `R_ε(f^k)/k` 极限 |
| 同一张量重复普通秩 | 简单项可跨块混合与抵消 | 找 `d(T)<R(T)` 的张量并证明双副本秩至多 `2R-1` |

边界：`k=1` 退化为原任务；常值函数和零张量不取成本比；没有把通信模型中的跨块消息结论推到逐块查询模型，也没有把关系反例推到 total 单值函数。

## 6. 复算与文件索引

一键运行全部确定性核对：

```powershell
node research\amortized-query\verify-all.mjs
```

最近一次运行结果写入 `research/amortized-query/verification-summary.json`，状态为 `ok`，包括：

- 固定有限任务的 24 行代表性数值界、5 组精确小状态核对；
- `Search_n` 均匀界的 180 组检查，零失败；
- `Exclude_n` 592 项、`Gap_n` 18,097 项断言；
- 平衡指针函数 8 个基础正负例；
- `Good(j)` 判定 1,020 项对照、192 个随机扰动输入、8 轮带垃圾候选的消去测试，最大查询数 21；
- 零错误势函数常数检查 4,270 项、批量并集界检查 32 项；
- 一般剖面 537 项检查：`Exclude_n` 121 组精确夹逼、18 组 `tau(eta)` 边界、`Search_n` 40 组相容性、28 组固定 `k` 放大参数；
- 一般增长族相图 295 项检查：75 组 `Exclude_n` 相图、20 组 `k=m+1` 阈值跳跃、80 组误差分配上界紧性；
- 正面类 3,936 项检查：`S_{n,m}` 55 组精确均值与二阶矩/全查询最优区、880 组局部线性化抽样、42 组满足门槛的显式双边界、24 组 `m=n-1` 零查询边界，以及固定库 `{Majority_3,Search_3,Exclude_3}` 的 252 组直积剖面核对。

单独运行：

```powershell
node research\amortized-query\amortized_query.mjs
node research\amortized-query\amortized_query.mjs --check-small
node research\amortized-query\uniform_scaling.mjs
node research\amortized-query\exclude_counterexample.mjs
node research\amortized-query\single_valued_counterexample.mjs
node research\amortized-query\total_boolean_counterexample.mjs
node research\amortized-query\general_profile_checks.mjs
node research\amortized-query\general_family_checks.mjs
node research\amortized-query\positive_class_checks.mjs
```

- 新增增长批量检查，含 40 输入深度反例、505 组随机停止路径和 225 组夹逼参数。

核心文件：

- `research/amortized-query/growing-batches.md` 与 `growing_batch_checks.mjs` 给出增长批量充要定理、可验证任务类及数值核对。

- `research/amortized-query/report.md`：固定有限任务的极限定理与 `Search_n`、`Majority_3` 数值界；
- `research/amortized-query/uniform-direct-sum.md`：`Search_n` 全族均匀界；
- `research/amortized-query/general-profile.md`：通用剖面 `K_f(t)`、`Exclude_n`、`Gap_n` 与总状态表；
- `research/amortized-query/general-case.md`：剖面乘法、反演上界、线性化半径 `tau_f(eta)` 与一般阈值判据；
- `research/amortized-query/total-boolean-counterexample.md`：total Boolean 平衡指针函数的完整定义、零错误势函数证明、`Good(j)` 单边错误算法与批量直和反例；
- `research/amortized-query/total_boolean_counterexample.mjs`：正例、硬负例、`Good(j)`、候选消去、随机扰动、解析常数与批量并集界复算；
- `research/amortized-query/general_profile_checks.mjs`：一般剖面反演上界与线性化半径的数值核对；
- `research/amortized-query/general-family.md`：硬预算 worst-case 间隙的闭合、增长族精确相图、误差分配上界与 `k R_{δ_k}` 强直和失败；
- `research/amortized-query/general_family_checks.mjs` / `general_family_results.json`：上述三项新结论的复算；
- `research/amortized-query/positive-classes.md`：固定有限库直积类与承诺搜索 `S_{n,m}` 的完整证明、显式常数和边界；
- `research/amortized-query/positive_class_checks.mjs` / `positive_class_results.json`：正面类 3,936 项数值与结构核对；
- `research/amortized-query/verify-all.mjs`：统一复算入口；
- `research/amortized-query/verification-summary.json`：统一复算的机器可读摘要。
