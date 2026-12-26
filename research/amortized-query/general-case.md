# 任意查询任务的一般直和：剖面乘法、线性化半径与阈值判据

日期：2026-12-23。承接 `general-profile.md`、`uniform-direct-sum.md` 与 `total-boolean-counterexample.md`。本文把“任意任务族到底什么时候满足强直和”继续压缩成通用剖面的一个几何量，并补上上界侧此前缺失的剖面反演界。

## 0. 本轮结论

设 `f` 为任意有限查询任务，`a(f)` 为零错误最坏期望查询数，`D(f)` 为确定性最坏查询数，`R_epsilon(f^k)` 为 `k` 份独立实例的误差 `epsilon` 硬预算复杂度。这里 B(f) 为去重后可用的统一深度上界，可取输入位置数，区别于最小确定性最坏深度 D(f)。

\[
V_f(t)=\max_{p\in\Delta(\mathcal T)}\min_x
\mathbb E_{T\sim p}\!\left[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ 合法}\}\right],
\qquad K_f(t)=-\ln V_f(t).
\tag{0.1}
\]

则有以下五条。

1. **剖面精确乘法。** 对任意 `f`、`k≥1`、`t>0`，
   \[
   V_{f^k}(t)=V_f(t)^k,\qquad K_{f^k}(t)=kK_f(t).
   \tag{0.2}
   \]
2. **剖面反演上界。** 令
   \[
   t_{\varepsilon,k}:=\sup\{t>0:\ kK_f(t)\le -\ln(1-\varepsilon/2)\},
   \tag{0.3}
   \]
   则
   \[
   R_\varepsilon(f^k)\le
   \left\lceil\frac{\ln(2/\varepsilon)}{t_{\varepsilon,k}}\right\rceil.
   \tag{0.4}
   \]
   这给出只依赖 `K_f` 的上界；结合旧下界可得到纯剖面夹逼。它通常比 Markov 界 `ka/epsilon` 和 Chebyshev 界 `ka+B sqrt(k/epsilon)/2` 更懂“有错误但更便宜”的单块策略。
3. **线性化半径。** 对 `0<eta<1` 定义
   \[
   \tau_f(\eta):=\sup\{t>0:\ K_f(t)\ge (1-\eta)a(f)t\}.
   \tag{0.5}
   \]
   它度量剖面在多大 `t` 范围内仍保持零错误斜率 `a(f)`。令 `L_epsilon(f,k):=max_{t>0}[K_f(t)/t-c_epsilon/(k t)]` 为通用剖面下界除以 `k`，则沿任意 `(f_n,k_n)`：
   \[
   \frac{L_\epsilon(f_n,k_n)}{a(f_n)}\to1
   \iff
   \forall\eta>0,\quad
   k_n\,a(f_n)\,\tau_{f_n}(\eta)\to\infty.
   \tag{0.6}
   \]
4. 当 k→∞ 且 a>0 时，真实相对直和、单份最坏期望成本 b(1/k)/a→1、剖面下界相对收敛和所有 0<η<1 的 kaτ(η)→∞ 四者等价。固定 k 的逆向推论不成立。见 [增长批量定理](growing-batches.md)。
5. **失败甚至在固定 `k=2` 发生。** 对任意任务与 `k≥2`，
   \[
   R_\varepsilon(f^k)\le k\,R_{\delta_k}(f),
   \qquad
   \delta_k=1-(1-\varepsilon)^{1/k}.
   \tag{0.7}
   \]
   对无承诺 total Boolean 函数 `G_{n,n}` 取 `k=2`、任意固定 `varepsilon<1/2`，有 `R_epsilon(G_{n,n}^2)=O(polylog n)R_epsilon(G_{n,n})` 而 `2a(G_{n,n})=Ω(n^2)`，比值仍趋于 0。因此失败不是 `k` 随 `n` 增长造成的，而是 `a` 与有错误单块算法分离造成的。

## 1. 为什么 `K` 对直和乘法

**命题 1（剖面乘法）.** 对任意有限任务 `f` 和任意 `k≥1`、`t>0`，有
\[
V_{f^k}(t)=V_f(t)^k,\qquad K_{f^k}(t)=kK_f(t).
\tag{1.1}
\]

**证明.** 先看下界方向。取达到 `V_f(t)` 的单块分布 `p`（有限决策树博弈，最大值可达）。在 `k` 块上独立使用 `k` 份 `p`。对任意 `(x_1,...,x_k)`，各块权重都是非负随机变量，且块间查询数相加，因此
\[
\mathbb E\!\left[e^{-t\sum_i Q_i}\prod_i \mathbf 1\{T_i(x_i)\text{ 合法}\}\right]
=\prod_{i=1}^k\mathbb E\!\left[e^{-tQ_{T_i}(x_i)}\mathbf 1\{T_i(x_i)\text{ 合法}\}\right]
\ge V_f(t)^k.
\]
取 `max_p min_x` 得 `V_{f^k}(t)≥V_f(t)^k`。

反方向用乘积权重引理。对任意单块分布 `mu`，以及任意允许跨块交错查询的批量确定性树 `T`，`general-profile.md` 中的权重乘积界给出
\[
\mathbb E_{\mu^k}\!\left[e^{-tQ_T(x^k)}\mathbf 1\{T(x^k)\text{ 全对}\}\right]\le W_\mu(t)^k,
\qquad
W_\mu(t)=\max_{T_0}\mathbb E_{x\sim\mu}[e^{-tQ_{T_0}(x)}\mathbf 1\{T_0(x)\text{ 合法}\}].
\]
对 `mu` 取下确界并用有限极小极大，得
\[
V_{f^k}(t)\le \min_\mu W_\mu(t)^k=V_f(t)^k.
\]
两边合并即得 (1.1)。取负对数即得 `K` 的乘法。证毕。

这说明：无论输入规模如何、允许怎样交错查询，乘积任务的加权极小极大剖面严格等于单块剖面的 `k` 次幂。一般直和的所有非平凡现象只能来自从 `K_f(t)` 反推“硬预算加允许误差”时的信息损失，而不是来自剖面本身不乘积。
## 2. 剖面反演上界

### 2.1 通用形式

取 `0<alpha<1`。记
\[
c_\alpha:=-\ln\bigl(1-(1-\alpha)\varepsilon\bigr),\qquad
\ell_\alpha:=\ln\frac1{\alpha\varepsilon},
\qquad
t_{\alpha,k}:=\sup\{t>0:\ kK_f(t)\le c_\alpha\}.
\tag{2.1}
\]

**定理 2.** 对任意有限任务 `f`、`k≥1`、`0<varepsilon<1` 和 `0<alpha<1`，
\[
R_\varepsilon(f^k)\le
\left\lceil\frac{\ell_\alpha}{t_{\alpha,k}}\right\rceil.
\tag{2.2}
\]

**证明.** 若 `t_{\alpha,k}=\infty`，则存在零查询混合猜测使每块合法概率至少 `e^{-c_\alpha/k}`，独立执行 `k` 块的成功率至少 `e^{-c_\alpha}=1-(1-\alpha)\varepsilon>1-\varepsilon`，故 `R_\varepsilon(f^k)=0`，结论成立。以下设 `t_{\alpha,k}<\infty`。由 `K_f` 的连续性和单调性，`K_f(t_{\alpha,k})=c_\alpha/k`，故 `V_f(t_{\alpha,k})=e^{-c_\alpha/k}`。取达到该值的单块随机分布 `p`，即对所有 `x`，
\[
\mathbb E_{T\sim p}\!\left[e^{-t_{\alpha,k}Q_T(x)}\mathbf 1\{T(x)\text{ 合法}\}\right]\ge e^{-c_\alpha/k}.
\]
在 `k` 块上独立执行 `p`。对任意 `x^k`，总权重 `W=e^{-t_{\alpha,k}Q}I{全对}` 的期望至少为
`(e^{-c_\alpha/k})^k=e^{-c_\alpha}=1-(1-\alpha)\varepsilon`。

令 `B=ell_alpha/t_{alpha,k}`。定义事件 `E={全对且总查询数 Q≤B}`。若 `E` 发生，则 `W≤1`；若 `E` 不发生，则要么有错（`W=0`），要么全对但 `Q>B`，于是 `W<e^{-t_{\alpha,k}B}=e^{-ell_alpha}=alpha epsilon`。因此逐点有
\[
W\le \mathbf 1_E+\alpha\varepsilon,
\]
取期望得
\[
1-(1-\alpha)\varepsilon\le \mathbb E W\le \Pr(E)+\alpha\varepsilon.
\]
故 `Pr(E)≥1-epsilon`。在总查询数超过 `B` 时中止并任意输出，即得到硬预算 `ceil(B)`、误差不超过 `epsilon` 的批量算法。证毕。

取 `alpha=1/2` 即得 (0.4)：
\[
\boxed{
R_\varepsilon(f^k)\le
\left\lceil\frac{\ln(2/\varepsilon)}{t_{\varepsilon,k}}\right\rceil,
\quad
t_{\varepsilon,k}=\sup\{t:\ kK_f(t)\le -\ln(1-\varepsilon/2)\}.
}
\tag{2.3}
\]

### 2.2 与已有上下界合并

把通用下界、剖面反演上界和另外两个构造性上界放在一起：
\[
\boxed{
\begin{aligned}
\max\left\{0,\max_{t>0}\frac{kK_f(t)-c_\varepsilon}{t}\right\}
\ \le\ R_\varepsilon(f^k)
\le\ \min\Bigg\{
&\left\lceil\frac{\ln(2/\varepsilon)}{t_{\varepsilon,k}}\right\rceil,\\
&\left\lceil\frac{k a(f)}{\varepsilon}\right\rceil,\\
&\left\lceil k a(f)+\frac{B(f)}2\sqrt{\frac{k}{\varepsilon}}\right\rceil
\Bigg\}.
\end{aligned}
}
\tag{2.4}
\]

三项上界来源不同：

- 第一项只看 `K_f`，会利用错误换查询的单块策略，适合像 `Gap_n`、`G_{n,n}` 这种有错误复杂度远低于零错误的族；
- 第二项是零错误最优策略加 Markov 的常数因子界，与 `D` 无关；
- 第三项是零错误策略 `k` 次独立重复加 Chebyshev，提供 `ka+O(B sqrt(k))` 的精确摊销尺度，是固定任务极限定理所用的上界。
## 3. 线性化半径与阈值定理

定义剖面亏损
\[
\Delta_f(t):=a(f)t-K_f(t)\ge0.
\tag{3.1}
\]
`Δ>=0` 来自零错误最优策略与 Jensen：`V_f(t)≥e^{-a(f)t}`。下界 (2.4) 除以 `k` 可改写为
\[
\ell_\varepsilon(f,k)
:=a(f)-\inf_{t>0}\left(\frac{\Delta_f(t)}t+\frac{c_\varepsilon}{kt}\right)
\le \frac{R_\varepsilon(f^k)}k.
\tag{3.2}
\]
也就是说，摊销损失由两项相加的最小值控制：剖面亏损率 `Δ/t`，以及为了压过误差而选择的尺度代价 `c/(kt)`。

定义线性化半径
\[
\tau_f(\eta):=\sup\{t>0:\ K_f(t)\ge(1-\eta)a(f)t\}
=\sup\left\{t>0:\frac{\Delta_f(t)}t\le\eta a(f)\right\}.
\tag{3.3}
\]
对非恒常任务，`a(f)>0` 且 `K_f(t)/t→a(f)`（`t→0`），由连续性 `tau_f(eta)>0`；又因 `K_f(t)` 有界而 `K_f(t)/t→0`（`t→∞`），`tau_f(eta)<∞`。

**定理 3（阈值判据）.** 对任意序列 `(f_n,k_n)`，固定 `0<varepsilon<1`，记 `ell_n=ell_epsilon(f_n,k_n)`。则
\[
\frac{\ell_n}{a(f_n)}\to1
\iff
\forall\eta>0,\quad k_n\,a(f_n)\,\tau_{f_n}(\eta)\to\infty.
\tag{3.4}
\]

**证明.**

（充分）固定 `eta>0`。由 `tau` 的定义与连续性，取 `t=tau_{f_n}(eta)` 有 `K/t≥(1-eta)a`。于是从 (3.2)
\[
\frac{\ell_n}{a}\ge 1-\eta-\frac{c_\varepsilon}{k_n a_n \tau_n(\eta)}\to1-\eta
\]
（最后一步用了 `k a tau→∞`）。令 `eta→0` 即得下极限为 1；另一方面 `ell_n≤a`，故极限为 1。

（必要）反设存在 `eta>0` 和子列及常数 `M<∞` 使 `k a tau(eta)≤M`。对任意 `t>0`：

- 若 `t≤tau`，则 `K/t≤a`，故
  \[
  \frac{K(t)}t-\frac{c_\varepsilon}{kt}
  \le a-\frac{c_\varepsilon}{k\tau}
  =a\left(1-\frac{c_\varepsilon}{k a\tau}\right)
  \le a\left(1-\frac{c_\varepsilon}{M}\right).
  \]
- 若 `t>tau`，由 `tau` 的 `sup` 定义 `K(t)/t<(1-eta)a`，减去正项后更小。

因此沿该子列
\[
\frac{\ell_n}{a}\le\max\left\{1-\frac{c_\varepsilon}{M},\ 1-\eta\right\}<1,
\]
与 `ell_n/a→1` 矛盾。证毕。

把 (3.4) 与 Chebyshev 上界合并，得到一般情形相对收敛的直接判据。

**推论 4.** 若对某个序列 `(f_n,k_n)`：

1. 对每个 `eta>0`，`k_n a(f_n) tau_{f_n}(eta)→∞`；
2. B(f_n)/(a(f_n)√k_n)→0。

则
\[
\frac{R_\varepsilon(f_n^{k_n})}{k_n a(f_n)}\longrightarrow1.
\tag{3.5}
\]

上述为充分条件。当 k→∞ 且 a>0 时，真实相对直和、单份最坏期望成本 b(1/k)/a→1、剖面下界相对收敛和所有 0<η<1 的 kaτ(η)→∞ 四者等价。固定 k 的逆向推论不成立。见 [增长批量定理](growing-batches.md)。 若另用最优策略方差，可令
\[
v(f):=\inf_{\substack{\mathcal A_0\text{ 零错误}\\ \max_x\mathbb E Q\le a(f)}}
\max_x\operatorname{Var}_{\mathcal A_0}(Q(x)),
\]
则 `R_epsilon(f^k)/k ≤ a(f)+sqrt(v(f)/(k epsilon))`，故条件 2 可弱化为 `v(f_n)/(a(f_n)^2 k_n)→0`。

直接把总查询数超过实数阈值的路径中止，向下取整即得硬预算。

## 4. 固定 `k=2` 也已经失败

先证一个对所有任务都有效的放大上界。

**命题 5.** 对任意有限任务 `f`、`k≥1` 和 `0<epsilon<1`，
\[
R_\varepsilon(f^k)\le k\,R_{\delta_k}(f),
\qquad
\delta_k:=1-(1-\varepsilon)^{1/k}.
\tag{4.1}
\]

**证明.** 取单块 `delta_k`-错误、硬预算 `R_{\delta_k}(f)` 的算法，在 `k` 块上独立运行。对每个 `x^k`，各块成功的概率至少 `1-delta_k`，块间随机性独立，故整组成功概率至少
`(1-delta_k)^k=1-epsilon`，总查询预算 `k R_{delta_k}(f)`。证毕。

对无承诺 total Boolean 平衡指针函数 `G_{n,n}`，取 `k=2`、任意固定 `0<varepsilon<1/2`。令 `r=max{1,ceil(log_4(1/delta_2))}`，它对固定 `varepsilon` 是常数（`delta_2≥1/4` 时取 `r=1`）。把 `G_{n,n}` 的单边错误 `1/4` 算法独立重复 `r` 次（取 OR）即可把错误压到 `4^{-r}≤delta_2`，所以
\[
R_{1/4}(G_{n,n}^2)
\le 2 R_{\delta_2}(G_{n,n})
\le 2r R_{1/4}(G_{n,n})
=\widetilde O(n),\qquad r=O_\varepsilon(1),
\]
而 `2a(G_{n,n})=Omega(n^2)`（见 `total-boolean-counterexample.md` 的零错误势函数下界）。因此
\[
\frac{R_{1/4}(G_{n,n}^2)}{2a(G_{n,n})}
\le O\!\left(\frac{\operatorname{polylog}n}{n}\right)\longrightarrow0.
\tag{4.2}
\]

例如在 `varepsilon=1/4` 时 `delta_2=1-sqrt(3/4)>1/16`，重复两次就足够。所以把批量 `k` 也取成增长参数并非失败的必要条件；对增长中的全布尔函数族，固定 `k=2` 的强摊销直和已经可以失败。`total-boolean-counterexample.md` 取 `k=n` 的目的，是同时让加性 `O(D sqrt(k))` 型界也失效，而不是为了制造摊销失败本身。
## 5. 已知任务族在线性化半径下的统一图像

把 `(3.4)` 用到已有例子，可以把全部结果写成同一个阈值表。这里按 `general-profile.md` 的格子模型；位模型只多出多项式对数因子，不改变指数尺度。

| 任务族 | `a(f_n)` | 线性化半径 `tau_{f_n}(eta)` | `k a tau` 条件 | 在 `k=n` 时 |
|---|---|---|---|---|
| `Search_n` | `~n/2` | 由一致矩证明可得 `tau(eta)≥c_eta/n` | `k_n→∞` 即可 | 相对误差 `O_epsilon(k^{-1/2})` |
| `Exclude_n` | `1` | 精确为 `tau(eta)=t_n/(1-eta)`，`t_n~1/n` | `k_n/n→∞` | 比值趋于 `max{0,1+ln(1-epsilon)}<1` |
| `Gap_n` | `~n/2` | 由 `q` 位采样界可得 `tau(eta)≤2^{-c_eta n}` | 需 `k_n≳2^{c_eta n}/n` | 比值 `O(log n/n)→0` |
| `G_{n,n}` | `Ω(n^2)` | 由单边错误界可得 `tau(eta)≤exp(-Theta(n/log n))` | 需 `k_n≳exp(Theta(n/log n))/n^2` | 比值 `O(polylog n/n)→0`；`k=2` 也失败 |

表中 `Exclude_n` 的半径直接计算如下。`K(t)=min(t,t_n)`，故 `K(t)/t=1`（`t≤t_n`），`=t_n/t`（`t>t_n`）。于是 `K(t)/t≥1-eta` 当且仅当 `t≤t_n/(1-eta)`，即 `tau=t_n/(1-eta)`。这解释了它的临界批量为什么恰好是 `k≍n`。

`Gap_n` 和 `G_{n,n}` 的半径上界来自同一个模板：若单块存在错误 `delta`、成本 `q(delta)` 的算法，则
\[
V_f(t)\ge (1-\delta)e^{-tq(\delta)}
\quad\Longrightarrow\quad
\frac{K_f(t)}t\le\frac{-\ln(1-\delta)}t+q(\delta).
\tag{5.1}
\]
取 `delta` 与 `t` 同阶或按重复次数选取，就能把 `K(t)/t` 压到 `(1-eta)a` 以下，从而给 `tau(eta)` 一个指数级上界。其含义是：有错误单块算法越便宜，剖面在越小的 `t` 处就“忘记”零错误斜率，需要越大的批量 `k` 才能重新看见 `a(f)`。

## 6. 仍未解决的部分

这轮推进没有把一般直和“证成真的”，而是把它化成更精确的未解问题：

1. **计算 `tau_f(eta)` 的复杂度不变量。** 对哪些自然全布尔函数族，`tau_f(eta)` 可以由证书复杂度、块敏感度、多项式次数、傅里叶谱或确定性复杂度给出上下界？现有 `G_{n,n}` 只给了一个尖锐例子。
2. 增长批量的相对收敛已无需额外集中条件，见 growing-batches.md。仍可改进有限批量上界的余项。
3. **固定 `k` 的额外放大损失。** (4.1) 用单块 `delta_k`-错误算法；是否存在对角化/自适应批量策略能显著优于这个“独立重复单块”上界，除 `Exclude_n` 型可预先混合的情形外尚未分类。
4. **通信复杂度与张量秩。** 那些模型的跨块消息和张量分解不在本查询证明覆盖范围内，仍保持 `reports/direct-sum-conjecture.md` 第 3、4 节的文献状态与开放问题。

## 7. 复算

新增 `research/amortized-query/general_profile_checks.mjs`，对以下内容做确定性数值核对：

- `Exclude_n` 的剖面下界、精确批量值、剖面反演上界与 `tau(eta)` 公式；
- `Search_n` 的精确 `K_n(t)`、剖面下界、剖面反演上界和 Chebyshev 上界的相容性；
- `(4.1)` 的误差放大参数在固定 `k` 上满足 `delta_k<epsilon`，并核对 `G_{n,n}` 在 `k=2` 时比值趋零所需的 `R_{delta_2}≤2R_{1/4}` 常数。

统一入口仍为：

```powershell
node research\amortized-query\verify-all.mjs
```