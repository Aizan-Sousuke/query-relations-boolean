# 从固定有限任务到规模增长：一般直和还缺什么，以及 `Search_n` 的均匀解

日期：2026-12-23。承接 `report.md` 的固定有限任务极限定理，本文处理下一层问题：输入规模 `n` 与批量 `k` 同时增长时，证明不能只依赖“固定 n，再让 k 趋于无穷”。

## 0. 一句话回答：差在哪一步

固定有限任务的证明用了满支撑扰动 `mu_delta = (1-delta)mu* + delta U`。若输入域大小为 `M=|X|`，一个非零错误树至少在一个输入上出错，因此它在 `mu_delta` 下的正确率至多 `1-delta/M`。要让最小成本零错误树的加权值压过它，只能取

\[
t\lesssim \frac{\delta}{M\,a(f)}.
\tag{1}
\]

把二次余项 `gamma≈D(f)^2` 代入下界模板，需要

\[
k\gtrsim \frac{c_\epsilon M^2 a(f)^2}{D(f)^2\delta^2},
\qquad c_\epsilon=-\ln(1-\epsilon).
\tag{2}
\]

对布尔立方体 `M=2^n`、`a` 与 `D` 同阶时，这要求 `k ≳ 4^n`。因此旧证明无法给出 `n` 与 `k` 同时增长时的一致结论。

**真正缺的是一致加权证书**：对规模增长的困难分布 `mu_n`，找到正的 `t_0` 和可控的 `gamma_n`，使

\[
-\ln W_{\mu_n}(t)\ \ge\ a(f_n)\,t-\gamma_n t^2,
\qquad 0<t\le t_0,
\tag{3}
\]

且所需门槛 `c_\epsilon/(gamma_n t_0^2)` 不随 `n` 发散；或者用别的论证绕过这个证书。上界部分（构造性集中界）和乘积权重引理本身都已经对 `n` 一致，唯一卡住的是 (3) 中的一致控制。

本文的推进是：对整族 `Search_n` 证明该证书存在且门槛只依赖 `epsilon`，从而得到对所有 `n≥2` 同时成立、相对误差 `O_\epsilon(k^{-1/2})` 的均匀摊销直和定理。

## 1. 对规模增长任务仍然有效的通用模板

对任意有限查询任务 `f`，记 `a=a(f)`，单次运行的确定性查询数上界为 `D`。

### 1.1 上界：无尺寸障碍

取达到 `a` 的零错误随机策略，独立运行 `k` 份。总查询数 `Q` 满足

\[
\mathbb E Q\le ka,\qquad \operatorname{Var}(Q)\le \frac{kD^2}{4}.
\tag{4}
\]

Chebyshev 不等式直接给出

\[
R_\epsilon(f^k)\le
\left\lceil ka+\frac D2\sqrt{\frac{k}{\epsilon}}\right\rceil.
\tag{5}
\]

式 (5) 对任何规模的任务都成立，不需要满支撑分布。

### 1.2 下界模板

对任意输入分布 `mu`，令

\[
K_\mu(t)=-\ln W_\mu(t),\qquad
W_\mu(t)=\max_T\mathbb E_\mu[e^{-tQ_T}\mathbf 1\{T\text{ 合法}\}].
\]

权重乘积界给出：若批量算法预算为 `B`、误差为 `epsilon`，则对任意 `t>0`，

\[
\frac{B}{k}\ \ge\
\frac{K_\mu(t)}{t}-\frac{c_\epsilon}{kt}.
\tag{6}
\]

假设存在 `t_0>0`、`gamma>0` 使

\[
K_\mu(t)\ge a_\mu t-\gamma t^2,\qquad 0<t\le t_0.
\tag{7}
\]

令 `t_k = min(t_0, sqrt(c_epsilon/(k gamma)))`。直接代入 (6)：

- 若 `k ≥ c_epsilon/(gamma t_0^2)`，则
  \[
  \frac{R_\epsilon(f^k)}k\ \ge\
  a_\mu-2\sqrt{\frac{c_\epsilon\gamma}{k}}.
  \tag{8}
  \]
- 若 `k < c_epsilon/(gamma t_0^2)`，则
  \[
  \frac{R_\epsilon(f^k)}k\ \ge\
  a_\mu-\gamma t_0^2-\frac{c_\epsilon}{k t_0}.
  \tag{9}
  \]

这就是从“加权证书 (7)”到批量阈值的完整定量桥梁。`Search_n` 之所以能做均匀，是因为用精确 `W_n(t)` 代替满支撑扰动后，有 `t_0=Theta(1/n)`、`gamma=Theta(n^2)`，于是 `t_0^2 gamma` 与 `n` 无关。

## 2. 为什么满支撑证明在增长规模上会失效

设 `mu*` 是固定任务的零错误极小极大困难分布，`U` 是 `X` 上均匀分布，`mu_delta=(1-delta)mu*+delta U`。

- 任何非全局零错误确定性树在至少一个输入上失败，故其 `mu_delta` 正确率至多 `1-delta/M`。
- 全局零错误树的加权值按 Taylor 展开约为 `1-a t+O(D^2t^2)`。
- 要让零错误树在 `W` 的极大值中胜出，必须有 `a t ≲ delta/M`，即式 (1)。

因此要求 `t ≲ delta/(Ma)`。另一方面，若 `K_mu(t)≥a t−D^2t^2`，要让优化点 `sqrt(c_epsilon/(k D^2))` 落入这个区间，就有

\[
\sqrt{\frac{c_\epsilon}{kD^2}}\lesssim\frac{\delta}{Ma}
\quad\Longrightarrow\quad
k\gtrsim\frac{c_\epsilon M^2a^2}{D^2\delta^2}.
\tag{10}
\]

这就是式 (2)。即使把 `delta` 固定在 `1/2`，对 `M=2^n` 仍有指数门槛 `k≳4^n`。它不是说所有任务的摊销极限在多项式 `k` 下都失效；它只说明**“先把分布做成满支撑再取 t→0”这一条固定任务证明路线不能直接均匀化**。

## 3. `Search_n`：对全部 `n` 同时成立的均匀定理

### 3.1 权重函数与矩

回忆 `Search_n`：输入非空 `S⊆[n]`，成员查询，输出一个元素。最坏零错误期望为

\[
a_n=\frac{(n-1)(n+2)}{2n},
\qquad
\sigma_n^2=\frac{(n-1)(n-2)(n^2+3n-6)}{12n^2}.
\tag{11}
\]

对均匀单元素输入，精确权重函数为

\[
W_n(t)=
\begin{cases}
\frac1n\left(\sum_{r=1}^{n-2}e^{-tr}+2e^{-(n-1)t}\right),&0<t\le\ln 2,\\[1mm]
\frac1n,&t\ge\ln 2.
\end{cases}
\tag{12}
\]

令 `Y=X/n`，其中 `X` 是最坏单元素输入下的查询次数。则 `0≤Y≤1`，

\[
\mu_n=\mathbb E Y=\frac{a_n}{n},\qquad
v_n=\operatorname{Var}(Y)=\frac{\sigma_n^2}{n^2}.
\tag{13}
\]

直接展开可得

\[
v_n\le \frac1{12}.
\tag{14}
\]

验证：`(n-1)(n-2)(n^2+3n-6)=n^4-13n^2+24n-12≤n^4`，因为 `13n^2-24n+12>0` 对所有实数 `n` 成立。

### 3.2 一致的指数矩下界

令 `s>0`、`t=s/n`。当 `s≤1/2` 时，`t≤1/4<ln 2`，故

\[
W_n(t)=\mathbb E[e^{-sY}]=:M_n(s).
\tag{15}
\]

写 `Z=Y-mu_n`，则 `|Z|≤1`。对 `z=-sZ` 用带余项 Taylor 展开

\[
e^z=1+z+\frac{z^2}{2}+R(z),\qquad |R(z)|\le \frac{e^s|z|^3}{6}.
\]

于是

\[
M_n(s)=e^{-s\mu_n}\left(1+\frac{s^2v_n}{2}+R_2\right),
\qquad |R_2|\le \frac{e^s s^3}{6}.
\]

利用 `ln(1+u)≤u`，得到

\[
-\ln M_n(s)\ \ge\
s\mu_n-\frac{s^2v_n}{2}-\frac{e^s s^3}{6}.
\tag{16}
\]

取 `s=sqrt(24 c_epsilon/k)`，并要求

\[
k\ge 96c_\epsilon,
\tag{17}
\]

则 `s≤1/2`，且 `v_n≤1/12`、`e^s≤sqrt(e)`。把 (16) 代入 (6)，逐项整理：

- `n s v_n/2 ≤ n s/24 = n sqrt(c_epsilon/6)/sqrt(k)`；
- `n e^s s^2/6 ≤ 4 sqrt(e) c_epsilon n/k`；
- `c_epsilon/(k t)=c_epsilon n/(k s)=n sqrt(c_epsilon/6)/sqrt(k)`。

两项 `sqrt(c_epsilon/6)` 合并为 `2` 倍，得到：

\[
\boxed{
\frac{R_\epsilon(\mathrm{Search}_n^k)}k\ \ge\
a_n-\sqrt{\frac{c_\epsilon}{6}}\frac{n}{\sqrt{k}}
-\frac{4\sqrt e\,c_\epsilon\,n}{k},
\qquad n\ge2,\ k\ge96c_\epsilon.
}
\tag{18}
\]

注意 `n` 只以整体因子出现，相对损失与 `n` 无关。

### 3.3 与上界合并

对 `Search_n`，随机排列直到命中（最后一位可用反证推出）在每个输入上的期望查询数至多 `a_n`，每次运行至多 `n-1` 次。式 (5) 给出

\[
\frac{R_\epsilon(\mathrm{Search}_n^k)}k\ \le\
a_n+\frac{n-1}{2\sqrt{\epsilon k}}+\frac1k.
\tag{19}
\]

式 (18) 与 (19) 合并即得**对全部 `n≥2` 同时成立的非渐近均匀界**：

\[
\boxed{
\begin{aligned}
a_n-\sqrt{\frac{c_\epsilon}{6}}\frac{n}{\sqrt{k}}-\frac{4\sqrt e\,c_\epsilon\,n}{k}
\ \le\ \frac{R_\epsilon(\mathrm{Search}_n^k)}k
\ \le\ a_n+\frac{n-1}{2\sqrt{\epsilon k}}+\frac1k,\\
n\ge2,\qquad k\ge96c_\epsilon.
\end{aligned}
}
\tag{20}
\]

### 3.4 一致相对误差

由 `a_n≥1`、`n/a_n≤2`、`(n-1)/(2a_n)≤1`，把 (20) 除以 `a_n`：

\[
\left|\frac{R_\epsilon(\mathrm{Search}_n^k)}{k\,a_n}-1\right|
\ \le\
\frac{1}{\sqrt{\epsilon k}}
+\frac{2\sqrt{c_\epsilon/6}}{\sqrt{k}}
+\frac{8\sqrt e\,c_\epsilon+1}{k}.
\tag{21}
\]

右侧完全不依赖 `n`。因此对任意序列 `n=n(k)→infinity`，只要 `k→∞`，

\[
\frac{R_\epsilon(\mathrm{Search}_n^k)}{k\,a_n}\longrightarrow 1
\tag{22}
\]

以显式 `O_\epsilon(k^{-1/2})` 速率成立。这把固定 `n` 的极限推进成了整族 `Search_n` 的均匀摊销直和定理，且不需要 `k` 与 `n` 之间任何多项式耦合门槛。

## 4. 数值核对

脚本 `uniform_scaling.mjs` 同时计算：

- 精确下界 `max_{0<t≤ln2}(k K_n(t)-c_epsilon)/t`；
- 解析下界 (18)；
- Chebyshev 上界 (5)。

在 `n∈{2,3,4,8,16,64,256,1024,10000,10^6}`、`k∈{1,2,5,10,100,1000,10000,10^6}`、`epsilon∈{0.1,0.05,0.01}` 上，对满足 (17) 的 180 组组合核对，解析下界从未超过精确下界，精确下界从未超过上界，零违例。

代表性数值（`epsilon=0.1`）：

| `n` | `k` | `a_n` | 精确下界 `/k` | 解析下界 `/k` | 上界 `/k` |
|---:|---:|---:|---:|---:|---:|
| 100 | 1,000 | 50.490 | 50.0712 | 50.0015 | 55.4400 |
| 100 | 100,000 | 50.490 | 50.4481 | 50.4474 | 50.9850 |
| 1,000 | 1,000 | 500.499 | 496.3086 | 495.6137 | 550.4490 |
| 1,000 | 1,000,000 | 500.499 | 500.3665 | 500.3658 | 502.0786 |
| 1,000,000 | 1,000,000 | 500,000.500 | 499,867.986 | 499,867.291 | 501,581.637 |
| 1,000,000 | 100,000,000 | 500,000.500 | 499,987.249 | 499,987.242 | 500,158.614 |

`epsilon=0.01` 时：

| `n` | `k` | `a_n` | 精确下界 `/k` | 解析下界 `/k` | 上界 `/k` |
|---:|---:|---:|---:|---:|---:|
| 1,000 | 10,000 | 500.499 | 500.0897 | 500.0831 | 550.4490 |
| 1,000,000 | 100,000,000 | 500,000.500 | 499,996.407 | 499,996.407 | 500,500.499 |

可以看到当 `k` 增大时相对误差按 `1/sqrt(k)` 缩小，而 `n` 增长到 `10^6` 不改变这一速率。上界因使用最粗的 Popoviciu 方差界 `(n-1)^2/4` 而偏松；它的作用是给出统一证明，不是最优数值。

## 5. 一般直和命题现在具体剩下什么

在本文语境下，要把 `Search_n` 的结论推到任意规模增长任务，需要证明或反驳下面这个定量命题：

> 是否存在只依赖 `epsilon` 的常数 `C_epsilon,t_epsilon>0`，使得对任意有限任务 `f_n`（或某显式任务族），存在输入分布 `mu_n` 满足
> \[
> -\ln W_{\mu_n}(t)\ge a(f_n)t-C_\epsilon D(f_n)^2t^2,
> \qquad 0<t\le \frac{t_\epsilon}{D(f_n)},
> \tag{23}
> \]
> 从而在 `k ≥ C_epsilon` 时得到 `R_epsilon(f_n^k)/k ≥ a(f_n)-O_epsilon(D(f_n)/sqrt(k))`？

等价地，也可以绕过 (23)，直接证明

\[
R_\epsilon(f_n^k)\ \ge\ k\,a(f_n)-O_\epsilon\!\bigl(D(f_n)\sqrt{k}\bigr)
\tag{24}
\]

对全部规模同时成立，或给出反例。

三点边界：

1. **不是上界部分的问题。** 集中上界 (5) 已对尺寸一致；乘积权重引理也无尺寸损失。
2. **不是固定任务的问题。** 固定 `n` 的极限已由前文定理 1 完全解决。
3. **真正的障碍是困难分布的一致加权行为。** 对某些任务（如 `Search_n`）可由特殊结构证明；对一般 `f_n`，满支撑平滑给出 `k≳4^n` 的证明门槛，尚缺不依赖输入域大小的论证或反例。

## 6. 复现

```powershell
node research\amortized-query\uniform_scaling.mjs
```

输出：

- `research/amortized-query/uniform_scaling.mjs`；
- `research/amortized-query/uniform_results.json`。
