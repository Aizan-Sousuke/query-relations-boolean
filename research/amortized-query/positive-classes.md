# 增长任务族的正面可证类：固定块直积与承诺搜索 `S_{n,m}`

日期：2026-12-23。承接 `general-case.md`、`general-family.md` 与 `uniform-direct-sum.md`。前文已经给出固定有限任务的精确摊销极限、一般增长族的剖面判据和三类反例；本文补上“除了判据和反例，哪些增长族可以正面证明强直和”的整类结果。

本文所有证明都针对硬预算随机查询复杂度 `R_ε`，不需要调用 Blais–Brody 或 Suruga 的期望成本定理，也不把通信复杂度结论搬进查询模型。

## 0. 两类正面结果

记 `f_m = ∏_{i=1}^s g_i^{m_i}` 为固定有限查询任务 `g_1,...,g_s` 的直积，`N=∑m_i`，批量大小为 `k`。

1. **固定块直积类（定理 1）。** 对任意固定有限任务库 `{g_1,...,g_s}`（允许关系、promise、多输出），只要 `a(g_i)>0`，就有只依赖任务库与 `ε` 的常数 `C_ε`，使任意非零重数 `(m_1,...,m_s)`、任意 `k≥1` 都满足
   \[
   \left|\frac{R_\varepsilon(f_m^k)}{k\,a(f_m)}-1\right|
   \le \frac{C_\varepsilon}{\sqrt{kN}}.
   \tag{0.1}
   \]
   特别地，`k=1` 时也有
   \[
   R_\varepsilon(g^N)=N\,a(g)\pm O_{\varepsilon,g}(\sqrt N).
   \tag{0.2}
   \]
   因此“规模增长”本身并不破坏硬预算强直和；只要增长来自固定有限积木的重复，误差就是总块数的 `-1/2` 次方，而不是判据。

2. **承诺搜索族 `S_{n,m}`（定理 2）。** 输入满足 `S⊆[n]`、`|S|≥m`（`1≤m<n`），成员查询后输出任一 `i∈S`。其单块零错误最坏期望复杂度精确为
   \[
   a_{n,m}=\frac{n+1}{m+1}-\frac{1}{\binom{n}{m}}.
   \tag{0.3}
   \]
   对所有 `n,m,k,ε`，只要
   \[
   k\ge \frac{c_\varepsilon}{C_0}
   \max\left\{1,\frac{(m+1)^4}{n^2}\right\},
   \qquad
   c_\varepsilon=-\ln(1-\varepsilon),\quad
   C_0=\frac{7e}{2},
   \tag{0.4}
   \]
   就有
   \[
   \left|\frac{R_\varepsilon(S_{n,m}^k)}{k\,a_{n,m}}-1\right|
   \le \frac{C_\varepsilon}{\sqrt k},
   \qquad
   C_\varepsilon=\max\left\{\sqrt{14e\,c_\varepsilon},\ \sqrt{\frac8\varepsilon}+1\right\}.
   \tag{0.5}
   \]
   右侧不依赖 `n` 或 `m`。固定 `m`、`m≤c√n` 等情形中 (0.4) 自动满足或只需常数级 `k`；即使 `m=Θ(n)`，条件也仅要求 `k≳_ε n²`，仍是一整片可无限增长的正面区域。

两类结果覆盖不同方向：定理 1 允许任意有限任务（多输出、promise 均可）作积木，限制是积木本身不随 `n` 变化；定理 2 允许积木规模 `n` 和阈值 `m` 一起增长，限制是任务属于承诺搜索族并满足显式批量门槛。

## 1. 固定块直积类

### 1.1 有限任务的局部二次线性化

对任意有限查询任务 `g`，定义

\[
V_g(t)=\max_{p\in\Delta(\mathcal T)}\min_x
\mathbb E_{T\sim p}\!\left[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ 合法}\}\right],
\qquad K_g(t)=-\ln V_g(t).
\tag{1.1}
\]

**引理 1.** 若 `a(g)>0`，则存在 `t_g>0`、`C_g>0`，使
\[
K_g(t)\ge a(g)\,t-C_g t^2,
\qquad 0<t\le t_g.
\tag{1.2}
\]

**证明.** 删去重复查询后，总可以把确定性树限制在一个有限集合 `\mathcal T` 中，且存在统一深度上界 `B<∞`。记 `\mathcal T_{\rm bad}=\mathcal T\setminus\mathcal T_0`，其中 `\mathcal T_0` 是全局零错误树；令 `M_{\rm bad}=|\mathcal T_{\rm bad}|`（空集时取 `1`）。

对一个分布 `p`，记它在坏树上的总质量为 `α`，记
\[
v(p,t)=\min_x\mathbb E_{T\sim p}[e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ 合法}\}].
\]
若 `α>0`，取一棵 `p`-质量至少为 `α/M_{\rm bad}` 的坏树；它在某个输入 `x_0` 上给出非法输出，故
\[
v(p,t)\le 1-\frac{\alpha}{M_{\rm bad}}.
\tag{1.3}
\]
若 `α=0`，即 `p` 支撑在零错误树上，取使 `\mathbb E_pQ(x_0)\ge a(g)` 的输入（由 `a(g)` 的定义）。由于 `0≤Q≤B`，`e^{-tq}` 的凸性给出弦上界
\[
\mathbb E_{p}e^{-tQ(x_0)}
\le 1-\frac{\mathbb E_pQ(x_0)}B(1-e^{-tB})
\le 1-a(g)t+\frac{a(g)B}{2}t^2,
\tag{1.4}
\]
其中用了 `1-e^{-u}≥u-u^2/2`。

对一般的 `α`，分两种情况：

- 若 `α≥M_{\rm bad}a(g)t`，由 (1.3) 直接有 `v(p,t)≤1-a(g)t`；
- 若 `0<α<M_{\rm bad}a(g)t`，写 `p=(1-α)p_0+α p_1`，其中 `p_0` 零错误。先取 (1.4) 中对应的 `x_0`，则
  \[
  v(p,t)\le (1-\alpha)\mathbb E_{p_0}e^{-tQ(x_0)}+\alpha
  \le 1-a(g)t+M_{\rm bad}a(g)^2t^2+\frac{a(g)B}{2}t^2.
  \]

所以对所有 `p` 有
\[
V_g(t)\le 1-a(g)t+C_1t^2,
\qquad
C_1=M_{\rm bad}a(g)^2+\frac{a(g)B}{2}.
\tag{1.5}
\]
取足够小的 `t_g>0`，使 `a(g)t_g+C_1t_g^2≤1/2` 且 `a(g)t-C_1t²≥0`。由 `-\ln(1-u)≥u` 得
\[
K_g(t)=-\ln V_g(t)\ge a(g)t-C_1t^2.
\]
取 `C_g=C_1` 即得 (1.2)。证毕。

**引理 1′（混合直积的剖面可加性）.** 对任意两个有限任务 `h_1,h_2` 和任意 `t>0`，若乘积任务每次只查询其中一个分量的变量，则
\[
V_{h_1\times h_2}(t)=V_{h_1}(t)V_{h_2}(t),
\qquad
K_{h_1\times h_2}(t)=K_{h_1}(t)+K_{h_2}(t).
\]

**证明.** 下界方向：分别取达到 `V_{h_1}(t)`、`V_{h_2}(t)` 的单块随机策略分布，并在两个分量上独立运行。权重与查询数都按分量相乘、相加，故对每个乘积输入，期望加权成功率分解为两个单块因子之积，至少为 `V_{h_1}(t)V_{h_2}(t)`。

上界方向：对任意单块输入分布 `\mu_1,\mu_2` 和任意允许跨分量交错查询的确定性乘积树 `T`，按 `T` 的高度归纳应用权重乘积引理，有
\[
\mathbb E_{\mu_1\times\mu_2}\!\left[
e^{-tQ_T}\mathbf 1\{T\text{ 在两个分量上都合法}\}
\right]\le W_{\mu_1}(t)W_{\mu_2}(t).
\]
对 `\mu_1,\mu_2` 取下确界，再用有限极小极大得到
\[
V_{h_1\times h_2}(t)
\le \min_{\mu_1,\mu_2}W_{\mu_1}(t)W_{\mu_2}(t)
=V_{h_1}(t)V_{h_2}(t).
\]
结合下界即得 `V` 的乘积公式，取负对数得 `K` 的可加性。证毕。

反复应用引理 1′，并结合同一任务幂的精确乘法性质 `K_{f^k}(t)=kK_f(t)`（见 `general-case.md`），得到
\[
K_{F_m^k}(t)
=\sum_{i=1}^s k\,m_i K_{g_i}(t).
\]

### 1.2 定理 1

设 `g_1,...,g_s` 是有限个固定有限查询任务，令 B(g_i) 为所用最优策略的路径深度上界，可取输入位置数。
\[
a_i=a(g_i)>0,\qquad B_i=B(g_i).
\]
由引理 1 取出 `t_i,C_i`，令
\[
t_*=\min_i t_i,\quad
C_*=\max_i C_i,\quad
a_{\min}=\min_i a_i,\quad
B_{\max}=\max_i B_i.
\]
对非负整数向量 `m=(m_1,...,m_s)`，`N=∑_i m_i≥1`，记
\[
F_m=\prod_{i=1}^s g_i^{m_i},\qquad
a(F_m)=\sum_i m_i a_i.
\]

**定理 1.** 对任意 `0<ε<1`、任意 `m` 和 `k≥1`，令
\[
c_\varepsilon=-\ln(1-\varepsilon),\qquad
C_{\rm low}=\max\left\{2\sqrt{C_*c_\varepsilon},\ \frac{2c_\varepsilon}{t_*}\right\},
\]
\[
C_\varepsilon=\max\left\{
\frac{C_{\rm low}}{a_{\min}},\
\frac{B_{\max}}{2a_{\min}\sqrt{\varepsilon}}+\frac1{a_{\min}}
\right\}.
\tag{1.6}
\]
则
\[
\boxed{
\left|\frac{R_\varepsilon(F_m^k)}{k\,a(F_m)}-1\right|
\le \frac{C_\varepsilon}{\sqrt{kN}}.
}
\tag{1.7}
\]

**证明.**

**上界。** 对 `F_m` 的每个 `g_i` 副本独立运行达到 `a_i` 的零错误最优随机策略。总查询数 `Q` 的均值至多为 `k a(F_m)`；每个 `g_i` 副本的查询数位于 `[0,B_i]`，故方差至多 `B_i²/4`。独立性给出
\[
\operatorname{Var}(Q)\le \frac{k}{4}\sum_i m_iB_i^2\le \frac{kN}{4}B_{\max}^2.
\]
Chebyshev 不等式给出
\[
R_\varepsilon(F_m^k)
\le k a(F_m)+\frac{B_{\max}}2\sqrt{\frac{kN}{\varepsilon}}+1.
\tag{1.8}
\]
除以 `A=k a(F_m)≥a_{\min}kN`，并用 `kN≥√(kN)`，得
\[
\frac{R_\varepsilon(F_m^k)}{A}
\le 1+
\frac1{\sqrt{kN}}\left(\frac{B_{\max}}{2a_{\min}\sqrt\varepsilon}+\frac1{a_{\min}}\right).
\tag{1.9}
\]

**下界。** 令 `M=kN` 为总块数。对 `0<t≤t_*`，乘法性与引理 1 给出
\[
K_{F_m^k}(t)
=\sum_i k m_i K_{g_i}(t)
\ge \sum_i k m_i(a_i t-C_it^2)
\ge A t-C_*Mt^2.
\tag{1.10}
\]
由通用剖面下界，
\[
R_\varepsilon(F_m^k)
\ge \max_{0<t\le t_*}\frac{K_{F_m^k}(t)-c_\varepsilon}{t}
\ge A-\min_{0<t\le t_*}\left(C_*Mt+\frac{c_\varepsilon}{t}\right).
\tag{1.11}
\]
若 `M≥c_\varepsilon/(C_*t_*²)`，二次函数在 `t=\sqrt{c_\varepsilon/(C_*M)}` 处取最小值 `2\sqrt{C_*c_\varepsilon M}`；否则最小值在 `t=t_*` 处，且不超过 `2c_\varepsilon/t_*`。而 `M≥1`，所以两种情况统一给出
\[
R_\varepsilon(F_m^k)\ge A-C_{\rm low}\sqrt M.
\tag{1.12}
\]
结合 `A≥a_{\min}M`，得到
\[
\frac{R_\varepsilon(F_m^k)}{A}\ge 1-\frac{C_{\rm low}}{a_{\min}\sqrt M}.
\tag{1.13}
\]
与 (1.9) 合并即得 (1.7)。证毕。

### 1.3 直接推论

1. **固定任务的整批增长。** 取单一积木 `g`，`F_m=g^N`。则 `k=1` 也有 `R_ε(g^N)=Na(g)+O(√N)`；`k` 和 `N` 同时增长时误差为 `O(1/√(kN))`。这比只对固定 `g` 令 `k→∞` 更强，因为它显式允许“一次要输出的总副本数”随规模增长。
2. **任意混合积木。** 只要任务库有限且每个积木 `a_i>0`，就可以按任意比例混合、任意顺序增长；常数不依赖各重数，只依赖有限库与 `ε`。
3. **多输出、promise 与 total Boolean 均可作积木。** 引理 1 对总关系成立，所以 `Majority_3`（total Boolean）、`Search_3`（promise 关系）、`Exclude_3`（多输出）可放进同一个任务库。反例 `Exclude_n` 之所以失败，不是“块数增长”，而是它的单个块本身随 `n` 改变、零查询猜测成功 `1-1/n→1`，无法由固定有限库生成。
4. 示例统一二次常数取 1/8。Majority_3 随机排列查到多数确定，Search_3 随机排列查到命中或可推断，每个输入的查询数范围长度至多 1。由 Hoeffding 引理得 K≥at−t²/8。Exclude_3 直接一问，K≥t 在 t≤0.08 成立。脚本只做抽样核对。

## 2. 承诺搜索族 `S_{n,m}`

### 2.1 定义、精确单块复杂度与上界

设 `1≤m<n`。任务 `S_{n,m}` 的输入是满足 `|S|≥m` 的集合 `S⊆[n]`，查询“`i∈S` 吗”，输出任一 `i∈S`。`m=1` 就是原有 `Search_n`；`m=n-1` 则退化为“排除一个编号后输出任意另一个编号”的 `Exclude_n` 型任务。

**命题 2.** `S_{n,m}` 的零错误最坏期望查询数为
\[
a_{n,m}=\frac{n+1}{m+1}-\frac{1}{\binom{n}{m}}.
\tag{2.1}
\]

**证明.** 上界：均匀随机排列 `[n]`，按该顺序查询直到首次命中；若已出现 `n-m` 个零，则剩余必全为 1，直接输出，不再查询。最坏输入为 `|S|=m`。记 `T` 为随机排列中首个 `S` 元素的位置，则查询数 `Q=\min(T,n-m)`。由尾概率
\[
\Pr[T>q]=\frac{\binom{n-q}{m}}{\binom{n}{m}},
\]
得到
\[
\mathbb E Q
=\sum_{q=0}^{n-m-1}\Pr[T>q]
=\frac{\binom{n+1}{m+1}-1}{\binom{n}{m}}
=\frac{n+1}{m+1}-\frac{1}{\binom{n}{m}}.
\]
下界：取均匀随机 `m` 元子集作为输入分布。任一确定性零错误树在未见 1 之前，下一个查询命中的条件概率只由剩余数量和剩余 1 的个数决定，与选择哪个元素无关；在剩余恰为 `m` 个全为 1 时可免费输出。因此每棵确定性零错误树在该分布下的期望查询数至少为上式，及时停止的树取等号。由 Yao 原理，零错误随机最坏期望至少为该值。证毕。

再记 `τ=(n+1)/(m+1)`。随机排列的首个命中位置 `T` 满足
\[
\mathbb E T=\tau,\qquad
\operatorname{Var}(T)=\frac{m(n+1)(n-m)}{(m+1)^2(m+2)}\le\tau^2,
\tag{2.2}
\]
故 `\mathbb E Q^2≤\mathbb E T^2≤2τ²`。又因 `τ≥1`、`\binom{n}{m}≥n`，有 `a_{n,m}≥τ-1/2≥τ/2`，即 `τ≤2a_{n,m}`。于是对每个输入（`|S|≥m` 时更强地随机占优），都有
\[
\mathbb E Q\le a_{n,m},\qquad
\mathbb E Q^2\le 8a_{n,m}^2,\qquad
\operatorname{Var}(Q)\le 8a_{n,m}^2.
\tag{2.3}
\]
对 `k` 个独立副本使用独立随机排列，总查询数的均值至多 `ka`、方差至多 `8ka²`。Chebyshev 不等式给出
\[
\boxed{
R_\varepsilon(S_{n,m}^k)
\le k a_{n,m}+a_{n,m}\sqrt{\frac{8k}{\varepsilon}}+1.
}
\tag{2.4}
\]

### 2.2 困难分布与剖面下界

取输入分布为“均匀随机 `m` 元子集”，记 `W_{N,M}(t)` 为还剩 `N` 个候选、其中 `M` 个为 1 时的最优加权成功率（省去 `n,m` 参数）。有递推
\[
W_{M,M}(t)=1,\qquad
W_{N,M}(t)=\max\left\{
\frac MN,\
e^{-t}\left[\frac MN+\frac{N-M}{N}W_{N-1,M}(t)\right]
\right\},\quad N>M.
\tag{2.5}
\]
第一项是立即猜一个剩余元素，第二项是查询一个元素。

**引理 2.** 对任意 `1≤M≤N` 和
\[
0\le t\le T_M:=\ln\left(1+\frac1M\right),
\tag{2.6}
\]
有
\[
W_{N,M}(t)
=\mathbb E e^{-tQ_{N,M}},
\tag{2.7}
\]
其中 `Q_{N,M}` 是“一直查询直到命中或剩余全为 1”的查询数。因此全查询树在此区间最优。

**证明.** 令 `x_N=W_{N,M}(t)/(M/N)`。递推化为
\[
x_M=1,\qquad
x_N=\max\left\{1,\ e^{-t}\left[1+\frac{N-M}{N-1}x_{N-1}\right]\right\}.
\]
对 `N` 归纳证明 `x_N≥1` 且第二项不小于 `1`。当 `N=M+1` 时，第二项为 `e^{-t}(1+1/M)≥1`，正是条件 `t≤\ln(1+1/M)`。当 `N>M+1` 且 `x_{N-1}≥1` 时，有 `(N-M)/(N-1)≥1/M`，于是
\[
e^{-t}\left[1+\frac{N-M}{N-1}x_{N-1}\right]
\ge e^{-t}\left(1+\frac1M\right)\ge1.
\]
归纳完成。证毕。

于是对 `t≤T_m`，均匀 `m` 元子集分布下的最优加权值就是全查询树的矩生成函数。记 `Y=Q/a_{n,m}`，则 `\mathbb E Y=1`、`0≤Y≤m+1`，并且
\[
\mathbb E(Y-1)^2=\frac{\mathbb E Q^2}{a_{n,m}^2}-1\le7.
\tag{2.8}
\]
令 `s=a_{n,m}t≤1`、`Z=Y-1`。对 `Z≥0` 用 `e^{-sZ}≤1-sZ+s²Z²/2`；对 `Z<0`，因 `-Z≤1`，用 `e^{s(-Z)}≤1-sZ+e^s s²Z²/2`。合并后对一切 `Z` 有
\[
e^{-sZ}\le1-sZ+\frac{e^s}{2}s^2Z^2.
\]
取期望并用 `\mathbb E Z=0`、`s≤1`，得到
\[
\mathbb E e^{-tQ}
=e^{-s}\mathbb E e^{-sZ}
\le e^{-s}\left(1+\frac{7e}{2}s^2\right).
\tag{2.9}
\]
取负对数：
\[
-\ln\mathbb E e^{-tQ}
\ge s-\ln\left(1+C_0s^2\right)
\ge s-C_0s^2,
\qquad C_0=\frac{7e}{2},
\tag{2.10}
\]
只要 `t≤T_m` 且 `s=a_{n,m}t≤1`。

由于任务剖面 `V_{S_{n,m}}(t)` 是对所有输入分布取下确界，而这里选择了一个具体分布，故
\[
K_{S_{n,m}}(t)\ge a_{n,m}t-C_0a_{n,m}^2t^2,
\qquad
t\le T_m,\quad a_{n,m}t\le1.
\tag{2.11}
\]

### 2.3 定理 2

**定理 2.** 对 `1≤m<n`、`k≥1`、`0<ε<1`，若 (0.4) 成立，则 (0.5) 成立，即
\[
\left|\frac{R_\varepsilon(S_{n,m}^k)}{k\,a_{n,m}}-1\right|
\le \frac{C_\varepsilon}{\sqrt k},
\qquad
C_\varepsilon=\max\left\{\sqrt{14e\,c_\varepsilon},\ \sqrt{\frac8\varepsilon}+1\right\}.
\tag{2.12}
\]

**证明.** 记 `a=a_{n,m}`、`T_m=\ln(1+1/m)`，并令
\[
S_{n,m}:=\min\{1,aT_m\}.
\]
由 (0.4) 可推出
\[
k\ge\frac{c_\varepsilon}{C_0S_{n,m}^2}.
\tag{2.13}
\]
事实上，`a≥n/(m+1)` 且 `T_m≥1/(m+1)`，故 `aT_m≥n/(m+1)^2`，从而
\[
\frac1{S_{n,m}^2}
=\max\left\{1,\frac1{a^2T_m^2}\right\}
\le\max\left\{1,\frac{(m+1)^4}{n^2}\right\}.
\]

现在的 `s_*=\sqrt{c_\varepsilon/(kC_0)}` 满足 `s_*≤S_{n,m}≤1`，取 `t_*=s_*/a`，则 `t_*≤T_m`。由 (2.11)、剖面乘法 `K_{S_{n,m}^k}=kK_{S_{n,m}}` 和通用下界，
\[
\begin{aligned}
R_\varepsilon(S_{n,m}^k)
&\ge \frac{kK_{S_{n,m}}(t_*)-c_\varepsilon}{t_*}\\
&\ge \frac{k(a t_*-C_0a^2t_*^2)-c_\varepsilon}{t_*}\\
&=ka-2a\sqrt{kC_0c_\varepsilon}.
\end{aligned}
\tag{2.14}
\]
除以 `ka`：
\[
\frac{R_\varepsilon(S_{n,m}^k)}{ka}
\ge1-2\sqrt{\frac{C_0c_\varepsilon}{k}}
=1-\sqrt{\frac{14e\,c_\varepsilon}{k}}.
\tag{2.15}
\]
另一方面，由 (2.4) 及 `a_{n,m}≥1`，
\[
\frac{R_\varepsilon(S_{n,m}^k)}{ka}
\le1+\sqrt{\frac8{\varepsilon k}}+\frac1{ka}
\le1+\frac{\sqrt{8/\varepsilon}+1}{\sqrt k}.
\tag{2.16}
\]
合并 (2.15)、(2.16) 即得 (2.12)。证毕。

### 2.4 定理 2 覆盖的区域

- **固定 `m`。** `(m+1)^4/n²→0`，门槛 (0.4) 趋于常数 `c_ε/C_0`。因此每个固定 `m`（不只 `m=1`）在 `n` 足够大后，对任意固定常数以上大小的 `k` 都有与 `n,m` 无关的 `1±O_ε(k^{-1/2})`；有限个小 `k` 也可吸收进绝对误差的上界常数。
- **`m=O(√n)`。** `(m+1)^4/n²=O(1)`，只需 `k≥O_ε(1)`。这是真正随 `n` 增长的二维子族，包含 `m=2,3,...` 乃至 `m=⌊c√n⌋`。
- m=Θ(n) 时平方级门槛保证平方根速率，线性尺度决定一致收敛。
- **与原 `Search_n` 比较。** `m=1` 时 (0.4) 对所有 `n≥4` 及 `k≥c_ε/C_0` 成立，得到常数不依赖 `n` 的两边界；`uniform-direct-sum.md` 的 `O(1/√k)` 常数更紧，定理 2 的价值在于覆盖整个 `m` 参数族。

## 3. 边界：为什么不是“所有增长族”

1. **固定块假设不能仅换成 `a,D` 有界。** `Exclude_n` 满足 `a=D=1`，但零查询猜测成功 `1-1/n→1`，且 `k_n=⌊λn⌋` 时精确相图为 `max{0,1-c_ε/λ}`。它不是固定有限库的直积：每个 `n` 的答案标签数与单块近似结构都在变化。这说明定理 1 中“固定库”不是形式条件。
2. **定理 2 的批量门槛不能对整个 `m` 族取消。** 取 `m=n-1`，则 `S_{n,n-1}` 与 `Exclude_n` 等价，精确值
   \[
   R_\varepsilon(S_{n,n-1}^k)
   =\max\left\{0,\ k-\left\lfloor\frac{c_\varepsilon}{-\ln(1-1/n)}\right\rfloor\right\}.
   \tag{3.1}
   \]
   精确零问条件是 k≤⌊cε/t_n⌋。
3. 固定误差下，全 m 一致相对误差为 Oε(1/√k+n/k)。沿 n→∞，一致收敛当且仅当 k/n→∞。中间区 n≪k≪n² 的极限为 1，但端点 m=n−1 排除了统一平方根速率。 证明如下。记 C=7e/2，c=−ln(1−ε)，h=min{1,a ln(1+1/m)}≥1/n。取 s=min{h,√(c/(Ck))}、t=s/a。由第 2 节的二次界，1−R/(ka)≤Cs+c/(ks)≤2√(Cc/k)+cn/k。上侧用式 (2.4)。必要性由式 (3.1) 得出，若 k/n 有有界子列则端点相对损失不趋零。
4. **期望成本文献不覆盖这里的硬预算结论。** Blais–Brody 2019 的强直和定理针对总单值布尔函数的期望查询 `\bar R_ε`，Suruga 的精确极限也针对期望成本；本文定理 1、2 直接处理逐路径硬预算 `R_ε`，且允许关系与 promise。

## 4. 仍未解决

1. **一般变块族的统一剖面下界。** 如何用证书复杂度、灵敏度、多项式次数等结构量，给出自然全布尔函数族上不经过判据的 `K_f(t)≥a t-γ t²` 统一常数，仍开放。
2. 对不同 m 的有限批量精确值仍可研究。
3. **更多固定形状之外的积木族。** 例如块大小有界但每块类型随 `n` 变化，或按树/图结构而非直积组合的任务族，是否能从“局部剖面一致线性化”获得整类定理，仍待研究。

## 5. 复算

新增 `research/amortized-query/positive_class_checks.mjs`，最近一次运行结果为 `status: "ok"`，共 `3936` 项断言，覆盖：

- `S_{n,m}` 的均值公式、尾部二阶矩、`8a²` 上界和全查询树最优区间；
- `K_{S_{n,m}}(t)≥a t-C_0a²t²` 的 880 组抽样，以及满足门槛 (0.4) 后的 42 组显式双边界；
- `m=n-1` 且零查询已满足误差要求的 24 组反例边界，核对 `R_ε=0<ka` 及门槛确实未满足；
- 固定库 `{Majority_3, Search_3, Exclude_3}` 的 252 组直积剖面检查，以及多种重数与批量下的定理 1 显式误差带。

运行：

```powershell
node research\amortized-query\positive_class_checks.mjs
node research\amortized-query\verify-all.mjs
```

机器可读结果写入 `research/amortized-query/positive_class_results.json`。
