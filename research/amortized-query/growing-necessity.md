# 增长批量下的必要性审校与原稿归档

**审校结论。下方原稿的定理 2、推论 3 和零点曲率推论撤回。** 一般必要性已有另一条证明，见 [增长批量定理](growing-batches.md)。原稿保留用于追溯，以下审校意见优先。

## 反例与错误位置

定理 2 在式 (2.3) 后把一个零错误策略在某输入的指数矩当作 V 的上界。实际只能直接得到
\[
V_f(t)\ge\min_x E_{p_0}e^{-tQ(x)},\qquad
K_f(t)\le\max_x[-\ln E_{p_0}e^{-tQ(x)}].
\]
最坏均值输入也不必是最坏指数矩输入。

取 Exclude_n、k=n、n≥4。一问必解且零错误不能零问，故 a=1、v=0。令 d=−ln(1−1/n)。零问均匀猜与一问策略给出 V≥max{1−1/n,exp(−t)}；对均匀隐藏编号，任何确定树要么零问，要么至少一问，故反向亦成立。于是 K=min{t,d}。取 t=1/2 即推翻 (2.3)。每个固定 n 的零点曲率均为零，但
\[
ka\tau_f(\eta)=nd/(1-\eta)\to1/(1-\eta).
\]
故即使 k→∞，零错误方差或逐任务的零点曲率也均不能单独推出半径发散。这不反驳以真实相对直和收敛为前提的必要性，因为本例真实比值趋于 max{0,1−cε}<1。

## 仍成立的区间版本

设 k→∞，a>0，按原稿推论 4 **取整个区间** 0<t≤1/(2a) 上的上确界 ρ_f(1/(2a))。若它为 o(k)，任取固定 M>0，最终 t=M/(ka) 落入该区间，且 1−K(t)/(at)≤Mρ_f(1/(2a))/k→0。因此每个固定 0<η<1 最终都有 kaτ_f(η)≥M，结论成立。不能用零点极限或方差替代此假设。原稿第 3 节的障碍仅涉及特定截断估计，随机停止后重做可绕过它。

---

## 以下为未修订原稿，不作为有效证明引用

日期：2026-12-24。承接 `general-case.md` 与 `reports/direct-sum-review.md`。本文只讨论：当 `k_n\to\infty` 时，
\[
\frac{R_\varepsilon(f_n^{k_n})}{k_n a(f_n)}\longrightarrow 1
\tag{0.1}
\]
是否必然推出
\[
\forall\eta\in(0,1),\qquad k_n a(f_n)\tau_{f_n}(\eta)\longrightarrow\infty.
\tag{0.2}
\]

## 0. 结论

1. **无条件必要性在本轮没有得到证明，也没有构造出反例。** 纯剖面下界仍只能推出很弱的式子；把 (0.1) 代入它不会产生矛盾，见第 4 节。
2. **给出一个严格的正向定理：** 若零错误最优策略存在一致二阶集中，精确地说
   \[
   \frac{v(f_n)}{a(f_n)^2k_n}\longrightarrow0,
   \tag{0.3}
   \]
   则不仅 (0.1)⇒(0.2)，而且无需假设 (0.1)，直接有 (0.2)。证明只用一个二阶矩指数不等式，见第 2 节。
3. **更弱且更接近本质的充分条件是剖面在零点的局部线性化速度：** 令
   \[
   \rho_f:=\limsup_{t\downarrow0}\frac{a(f)-K_f(t)/t}{a(f)^2t}.
   \tag{0.4}
   \]
   若 `\rho_{f_n}/k_n\to0`，则自动有 (0.2)。二阶集中只用来保证 `\rho_f\le 2v(f)/a(f)^2`。这是目前能严格证明的最弱统一版本。
4. **低折扣策略的独立重复、截断与零错误策略混合，正是缺失的集中条件所在。** 截断到接近 `ka` 的硬预算时，指数权重界只能给出概率下界 `e^{-kK(t)}-e^{-tB}`；要让它在误差 `ε` 下有用，要求 `kK(t)\le O(\varepsilon)`，而让截断损失相对 `ka` 可忽略又要求 `tka\to\infty`。两者与 `t>\tau` 不能同时由纯剖面条目自动满足。与零错误策略混合时，把期望节省变成硬预算集中又回到 Chebyshev 项 `\sqrt{kv}`，恰好给出 (0.3)。

所以，现有证据把无条件问题准确地卡在“剖面能否控制零点以外的硬预算尾概率”上；在拿到新的下界机制或反例前，不应把 (0.1)⇒(0.2) 写成无条件定理。

## 1. 记号与基本事实

固定有限任务 `f`。令 `a=a(f)>0`，`\mathcal A_0` 为零错误随机策略集合。零错误最优策略可以取有限支撑，故存在 `A_0` 使
\[
\max_x\mathbb E Q_{A_0}(x)\le a,
\qquad
\max_x\mathbb E Q_{A_0}(x)=a.
\tag{1.1}
\]
最后一个等号由极小极大在线性规划紧多面体上可达；若最大值严格小于 `a`，就与 `a` 的最优性矛盾。记
\[
v(f):=\inf_{\substack{A\in\mathcal A_0\\ \max_x\mathbb E Q_A(x)\le a}}
\max_x\operatorname{Var}(Q_A(x)).
\tag{1.2}
\]
同样可取 `A_0` 使 `\max_x\operatorname{Var}` 任意接近 `v`；以下证明对 `v+o(1)` 成立，不依赖下确界是否真正达到。

回忆
\[
K_f(t)=-\ln V_f(t),\qquad
V_f(t)=\max_p\min_x\mathbb E_{T\sim p}\!\left[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ 合法}\}\right].
\]
由零错误策略和 Jensen，`K_f(t)\le a t`；又 `V_f(t)` 关于 `t` 单调不增，故 `K_f(t)` 单调不减且有界。因而对 `0<η<1`，
\[
\tau_f(\eta)=\sup\{t>0:K_f(t)/t\ge(1-\eta)a\}
\tag{1.3}
\]
是有限正数，并且
\[
t>\tau_f(\eta)\quad\Longrightarrow\quad \frac{K_f(t)}t<(1-\eta)a.
\tag{1.4}
\]

## 2. 集中条件下的严格证明

### 引理 1（中心化指数矩界）

设 `X\ge0`，`\mathbb E X=\mu=a`，`\operatorname{Var}(X)=v`。若 `0<ta\le1/2`，则
\[
\mathbb E e^{-tX}
\le e^{-ta}\bigl(1+2t^2v\bigr).
\tag{2.1}
\]

**证明。** 令 `Y=a-X`，则 `Y\le a`、`\mathbb E Y=0`、`\mathbb E Y^2=v`。对 `u\le1/2` 有逐点不等式
\[
e^u\le1+u+2u^2.
\tag{2.2}
\]
函数 `g(u)=1+u+2u^2-e^u` 在 `(-\infty,1/2]` 上满足 `g\ge0`：`g''(u)=4-e^u>0`，故 `g` 严格凸；又 `g'(0)=0`，所以 `u=0` 是全局最小点，且 `g(0)=0`。取 `u=tY`（因 `Y\le a` 且 `ta\le1/2`，有 `u\le1/2`），得
\[
\mathbb E e^{tY}\le1+t\mathbb E Y+2t^2\mathbb E Y^2=1+2t^2v.
\]
乘以 `e^{-ta}` 即得 (2.1)。证毕。

### 定理 2

对任意有限任务 `f`，令 `p_0` 是达到或任意接近 (1.1)–(1.2) 的零错误策略，并取 `x_0` 使 `\mu_0:=\mathbb E_{p_0}Q(x_0)=\max_x\mathbb E_{p_0}Q(x)`。若 `0<t\mu_0\le1/2`，则
\[
\frac{K_f(t)}t\ge \mu_0-2t\max_x\operatorname{Var}_{p_0}(Q(x)).
\tag{2.3}
\]

**证明。** 由 `K_f` 的定义以及 `p_0` 是一个合法分布，
\[
K_f(t)\ge-\ln\mathbb E_{p_0}\!\left[e^{-tQ(x_0)}\right].
\]
在 `x_0` 处 `\mathbb E Q=\mu_0`。若 `\mu_0` 不等于 `a`，把引理 1 中的 `a` 换成 `\mu_0` 即可；其方差不超过 `v_0:=\max_x\operatorname{Var}_{p_0}(Q(x))`。于是
\[
-\ln\mathbb E e^{-tQ(x_0)}
\ge t\mu_0-\ln(1+2t^2v_0)
\ge t\mu_0-2t^2v_0,
\]
除以 `t` 即得 (2.3)。证毕。

### 推论 3（二阶集中推出必要条件）

对允许 `a_n\to0` 的非恒常任务序列 `f_n`，恒有 `a_n>0`。若 (0.3) 成立且 `k_n\to\infty`，则 (0.2) 成立。

**证明。** 取零错误策略 `p_{0,n}` 使
\[
v_{0,n}:=\max_x\operatorname{Var}_{p_{0,n}}(Q(x))
\le v(f_n)+a_n^2/k_n.
\]
由于 `a_n` 是最小零错误最坏期望，必有 `\max_x\mathbb E_{p_{0,n}}Q(x)=a_n`。记达到这个最大值的输入为 `x_{0,n}`。

反设存在 `η>0`、常数 `M<\infty` 和子列使 `k_n a_n\tau_{f_n}(\eta)\le M`。沿此子列取
\[
t_n:=\frac{M+1}{k_n a_n}>\tau_{f_n}(\eta),\qquad
k_n a_n t_n=M+1.
\]
因 `k_n\to\infty`，当 `n` 充分大时 `0<t_na_n=(M+1)/k_n\le1/2`。由 (1.4)，
\[
\frac{K_{f_n}(t_n)}{t_n}<(1-\eta)a_n.
\tag{2.4}
\]
另一方面，由 (2.3)，
\[
\frac{K_{f_n}(t_n)}{t_n}
\ge a_n-2t_nv_{0,n}
\ge a_n\left(1-o(1)-2(M+1)\frac{v(f_n)+a_n^2/k_n}{k_na_n^2}\right)
=a_n(1-o(1)),
\]
这里用了 (0.3) 与 `1/k_n\to0`。这与 (2.4) 在固定 `η>0` 时矛盾。故对每个固定 `η>0` 不可能有有界子列，即 `k_n a_n\tau_{f_n}(\eta)\to\infty`。证毕。

注意：推论 3 的证明完全没用 (0.1)。它说明在二阶集中下，剖面阈值是自动成立的上界条件；因此 (0.1)⇒(0.2) 当然成立。

### 推论 4（零点局部曲率形式）

令
\[
\rho_f(\delta):=\sup_{0<t\le\delta}\frac{a(f)-K_f(t)/t}{a(f)^2t}.
\tag{2.5}
\]
若 `k_n a_n\to\infty` 且 `\rho_{f_n}(1/(2a_n))/k_n\to0`，则 (0.2) 成立。

**证明。** 同上反设并取 `t_n=(M+1)/(k_na_n)`。对充分大的 `n` 有 `t_n\le1/(2a_n)`，故
\[
\frac{a_n-K_{f_n}(t_n)/t_n}{a_n}
\le a_n t_n\,\rho_{f_n}(1/(2a_n))
=\frac{M+1}{k_n}\,\rho_{f_n}(1/(2a_n))\longrightarrow0.
\]
这与 `K_{f_n}(t_n)/t_n<(1-\eta)a_n` 矛盾。证毕。

由引理 1 和定理 2，`\rho_f(1/(2a))\le2v(f)/a^2`，所以推论 4 严格弱于推论 3 的 `v/(a^2k)` 条件。它的优点是只看剖面零点曲率，不再经过零错误策略的方差。

## 3. 为什么“独立重复、截断、再混合”不足以自动去掉集中条件

### 3.1 纯截断的精确两个要求

设 `t>0`，取达到 `V_f(t)=e^{-K_f(t)}` 的单块分布 `p_t`。在 `k` 块上独立运行，记
\[
W=e^{-tQ}\mathbf 1\{\text{全对}\}.
\]
则对每个 `x^k` 有 `\mathbb E W\ge e^{-kK_f(t)}`。令
\[
E=\{\text{全对且 }Q\le B\}.
\]
在 `E` 上有 `W\le1`；在 `Q>B` 上有 `W\le e^{-tB}`；出错时 `W=0`。因此
\[
e^{-kK_f(t)}
\le\mathbb E W
\le\Pr(E)+e^{-tB},
\]
即
\[
\Pr(E)\ge e^{-kK_f(t)}-e^{-tB}.
\tag{3.1}
\]
要使截断算法误差不超过 `ε`，例如取 `0<\alpha<1`，须同时满足
\[
kK_f(t)\le c_{\alpha,\varepsilon}:=-\ln\bigl(1-(1-\alpha)\varepsilon\bigr),
\qquad
tB\ge\ln\frac1{\alpha\varepsilon}.
\tag{3.2}
\]
从而 `B\ge kK_f(t)/t+\ln(1/(\alpha\varepsilon))/t`。这就是 `general-case.md` 中的剖面反演界。

现在设 `t>\tau_f(\eta)`，故 `K_f(t)/t<(1-\eta)a`。要让 `B` 比 `ka` 少固定比例，需要
\[
\frac{kK_f(t)+\ln(1/(\alpha\varepsilon))}{t\,ka}\le1-\eta+o(1).
\tag{3.3}
\]
这自动要求
\[
\frac{\ln(1/(\alpha\varepsilon))}{tka}\longrightarrow0,
\qquad\text{即}\qquad tka\longrightarrow\infty,
\tag{3.4}
\]
否则截断项本身就在每副本摊销中留下固定比例。而由 (3.2)，要使批量成功概率达到 `1-O(ε)`，又要求 `kK_f(t)=O_\varepsilon(1)`。

若 `ka\tau_f(\eta)` 沿子列有正常数下界 `m_0>0`，则由 `K_f` 单调不减，
\[
K_f(t)\ge K_f(\tau_f(\eta))\ge(1-\eta)a\,\tau_f(\eta)
\quad\Longrightarrow\quad
kK_f(t)\ge(1-\eta)m_0,
\tag{3.5}
\]
所以 `kK_f(t)` 不能趋于零。若强行把 `t` 取到远离 `\tau`，使 `kt` 大，则 (3.5) 仍在，而 `kK_f(t)` 只会更大；若 `K_f` 饱和到很小的常数，则直接反演又会给出远小于 `ka` 的预算，反而直接否定 (0.1)。因此，**仅靠 (3.1) 的尾部估计，无法在 `ka\tau` 有界时同时得到“高成功概率”和“接近 `ka` 的硬预算”**。缺少的正是 `p_t^k` 在总查询数截断点附近的真实尾概率，而 `K_f(t)` 只控制指数权重。

若 `kK_f(t)` 很大但 `p_t^k` 实际高度集中，则 (3.1) 会严重低估成功概率。例如零错误策略在每块上以期望 `a`、方差 `O(a^2)` 波动时，批量在 `ka+O(a\sqrt{k})` 处已经有高成功概率，而对应的 Laplace 权重下界是 `e^{-\Theta(\sqrt{k})}`。因此把 (3.1) 当作“最紧的批量硬预算反演”会丢失 Chebyshev 集中效应；反过来，要把它补回，就自然出现下面的 `\sqrt{kv}` 项。

### 3.2 混合零错误策略后回到同一集中条件

在 `t>\tau_f(\eta)` 处，若有一个单块算法以概率至少 `q` 使用低于 `a` 的代价、以误差 `δ` 补齐，那么把它放到 `k` 块中的约 `m≈\varepsilon/\delta` 块上，其余块运行零错误策略，期望节省约为 `\eta a\,m`。但要把“期望节省”变成“极大概率下不超过总预算”，对剩余零错误部分只能用
\[
\Pr\!\left(\sum_{i=1}^{k-m}Q_i>\mathbb E\sum Q_i+s\right)\le\frac{(k-m)v}{s^2}.
\tag{3.6}
\]
取 `s=\gamma ka`，得到集中误差 `O(\sqrt{kv}/(\gamma ka))`。要把它压到固定 `\varepsilon`，仍需
\[
\frac{\sqrt{kv}}{a k}=O_\varepsilon(\gamma).
\tag{3.7}
\]
可让 `\gamma` 随 `n` 变小，但第 3.1 节的截断项和误差预算会同时变坏；纯剖面不能给出一个独立于 `\gamma` 的硬预算节省。若要求统一的固定节省比例，就回到 (0.3)。

因此，“独立重复低折扣策略 + 截断 + 与零错误混合”目前能严格闭合的，仍是集中条件版本；它不能凭恒等变形消掉尾概率。

## 4. 为什么把 (0.1) 代入剖面下界推不出矛盾

设 `B=R_\varepsilon(f^k)`。把硬预算算法代入剖面定义，对任意 `t>0` 有
\[
kK_f(t)=K_{f^k}(t)\le tB+c_\varepsilon,
\qquad c_\varepsilon:=-\ln(1-\varepsilon).
\tag{4.1}
\]
在 `t=\tau_f(\eta)` 处，`K_f(\tau)\ge(1-\eta)a\tau`，所以
\[
k(1-\eta)a\tau\le \tau R_\varepsilon(f^k)+c_\varepsilon.
\tag{4.2}
\]
若 `R_\varepsilon(f^k)=(1-\theta_n)ka`，则 (4.2) 给出
\[
(\theta_n-\eta)\,ka\tau\le c_\varepsilon
\quad\text{（当 }\theta_n>\eta\text{）}.
\tag{4.3}
\]
关键点是：`(0.1)` 只保证对**每个固定** `\theta>0`，最终有 `\theta_n<\theta`，但不允许取 `\theta_n\to0` 后与 `n` 一同通过极限。固定 `\eta`、令 `\theta_n=2\eta`，只能得到 `ka\tau\le c_\varepsilon/\eta` 这一类的常数界，而不能排除 `ka\tau` 停在更大的常数上。也就是说，(4.2) 对任意固定节省比例 `\theta>\eta` 都有约束，但所有约束在 `\theta\downarrow\eta` 时右端 `c_\varepsilon/(\theta-\eta)` 发散；这正是前述 `reports/direct-sum-review.md` 指出的“必要条件不能从单向下界反推”的定量版本。

若不用 `\tau(\eta)` 的上确界而只固定一个 `t`，还会出现 `K_f(t)/t` 可能在 `\tau` 后继续下降的额外损失；但即使按 (1.4) 取严格不等式，(4.3) 也只能给常数界。要把它升级成 `\to\infty`，必须额外证明当 `ka\tau=O(1)` 时存在一个硬预算严小于 `ka` 的批量算法，或证明 (0.1) 不可能发生；前者正是缺少的尾概率输入，后者在一般查询任务中尚未见到不依赖集中条件的论证。

## 5. 反例尝试与一个尖锐的模型障碍

把零错误最优策略想成一个非负查询数随机变量 `Q`，只给 `\mathbb E Q=a` 与 `\operatorname{Var}Q=V`。由引理 1，
\[
\frac{K(t)}t\le a-2tV+o(tV).
\]
若取 `V\asymp ka^2`、`k` 为批量，则在 `t\asymp1/(ka)` 处剖面的相对亏损已经达到常数阶，即 `ka\tau(\eta)=O(1)` 可以发生；但此时 `\sqrt k` 个副本的查询和标准差仍为 `\Theta(ka)`，Chebyshev 硬预算只能给到 `ka+\Theta(ka)=O(ka)` 的常数倍，通常不能得到 `(1+o)ka`。这个现象本身**不是反例**：它只说明当集中失败时，(0.1) 很可能变成 `R/(ka)>1`，而不是仍然趋于 1。

要把它做成真正的反例，必须再设计一种“允许固定误差时把大方差尾部消掉、硬预算却只省 `o(ka)`”的任务，同时让 `K_f(t)/t` 在 `t\asymp1/(ka)` 处已经亏损固定比例。当前没有构造出满足查询语义、且能精确计算 `R_\varepsilon(f^k)` 的这类任务。可能出现反例的机制只剩：

- 批量算法利用跨块相关性压低尾部，但单块 `K_f` 看不到该相关性；
- 低误差策略只在每个输入上以极小概率便宜，Laplace 权重因指数小 `t` 而放大，却不对硬预算贡献常数比例。

第一条与一般查询直和的非乘积上界同属一个尚未解决的机制；第二条需要该策略在多个块上的误差至少按并集线性放大，能把固定误差压住的便宜概率又会回到第 3.1 节的 `kK(t)` 约束。因此在现有定义下没有得到反例，也没有得到无条件证明。

## 6. 可交付的最弱已证表述

在目前可核验的论证下，建议使用下面两句中的一个，而不要写无条件的 (0.1)⇒(0.2)：

**版本 A（二阶集中）.** 若 `k_n\to\infty`、`a(f_n)>0` 且
\[
\frac{v(f_n)}{a(f_n)^2k_n}\longrightarrow0,
\]
则 (0.2) 成立，并且结合 `general-case.md` 的剖面下界与 Chebyshev 上界得到 (0.1)。

**版本 B（最弱的纯剖面条件）.** 若 `k_n a(f_n)\to\infty` 且
\[
\frac{\rho_{f_n}(1/(2a_n))}{k_n}\longrightarrow0,
\qquad
\rho_f(\delta):=\sup_{0<t\le\delta}\frac{a(f)-K_f(t)/t}{a(f)^2t},
\]
则 (0.2) 成立；若再有零错误策略的硬分位集中，则可得到 (0.1)。

无条件命题 (0.1)⇒(0.2) 仍留作未决问题。特别地，不能由 `general-case.md` 的剖面下界或 (4.2) 单独推出它；若能证明“不存在集中条件时，(0.1) 仍迫使 `ka\tau\to\infty`”，那将需要一个超出当前 `K_f` 反演的新论证，或者一个明确利用跨块/极小概率便宜策略的反例。
