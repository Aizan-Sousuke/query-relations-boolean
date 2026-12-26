# 有限批量硬预算与 \(b(\delta)\) 的同尺度界：平方根速率及其紧性

审校版。全文 log 表示自然对数。第 5 节的 Search 先限制为单元素输入，再推广到非空集合。承接 `growing-batches.md` 与 `growing-necessity.md` 顶部审校。本文不恢复已经被否定的“单副本零错误方差推出必要性”路线；相反，它处理两个此前没有闭合的有限批量问题：

1. 在单副本误差参数 \(\delta\) 与批量总误差 \(\varepsilon\) 同一 \(1/k\) 尺度的附近，能否把硬预算写成 \(k b_f(\delta)\) 加统一的 \(O(\sqrt{k}a)\)；
2. 这个平方根加性项能否普遍改进为 \(o(\sqrt{k}a)\)，还是存在严格反例。

设 \(f\) 为任意有限 total relation，\(a=a(f)\)，\(b_f(\delta)\) 为逐输入错误率至多 \(\delta\) 的最坏期望查询成本，\(R_\varepsilon(f^k)\) 为 \(k\) 份独立实例的逐路径硬预算，要求整组输入组的逐组错误率至多 \(\varepsilon\)。始终假设 \(a>0\)。记
\[
c_\varepsilon:=-\ln(1-\varepsilon),\qquad
\delta_{\alpha,k}:=1-(1-\alpha\varepsilon)^{1/k}\quad(0<\alpha<1),
\]
并特别记 \(\delta_k:=\delta_{1,k}=1-(1-\varepsilon)^{1/k}\)。

## 0. 结论摘要

**定理 A（固定比例的同一误差尺度，平方根上界）.** 对任意有限 total relation \(f\)、\(k\ge1\)、\(0<\varepsilon<1\) 和 \(0<\alpha<1\)，令 \(\beta=(1-\alpha)\varepsilon\)。则
\[
\boxed{
R_\varepsilon(f^k)\le
\left\lceil
k b_f(\delta_{\alpha,k})
+2\sqrt{\frac{2}{\beta}\ln\frac{2}{\beta}}\;a(f)\sqrt{k}
\right\rceil .
}
\tag{0.1}
\]
常数只依赖 \(\varepsilon,\alpha\)，与 \(f,k\) 无关；若 \(b_f(\delta_{\alpha,k})=0\)，右端也可直接取 \(0\)。

**定理 B（精确的 \(\delta_k\) 尺度，带对数上界）.** 存在仅依赖 \(\varepsilon\) 的 \(k_0(\varepsilon)\)，使所有有限 \(f\) 和 \(k\ge k_0(\varepsilon)\) 满足
\[
\boxed{
R_\varepsilon(f^k)\le
\left\lceil
k b_f(\delta_k)
+\left(\frac{2}{\varepsilon(1-\varepsilon)}+\frac3{\sqrt2}\right)
a(f)\sqrt{k\log k}
\right\rceil .
}
\tag{0.2}
\]
因此，在精确的 \(\delta_k\) 尺度上，至少可用 \(O_\varepsilon(a\sqrt{k\log k})\) 的加性误差；后续[论文第 4 节](../../paper/manuscript.pdf)证明一般关系不能去掉该因子。

**定理 C（通用下界与双侧夹逼）.** 对每个 \(0<u<1\)，
\[
R_\varepsilon(f^k)\ge
\sup_{0<u<1}\left\{
\frac{ka}{u}K_f(u/a)-\frac{a c_\varepsilon}{u},
\;k b_f(u)-\frac{a c_\varepsilon}{u}
\right\}.
\tag{0.3}
\]
它与 (0.1)、(0.2) 构成对所有有限任务的显式双侧界。

**定理 D（平方根速率的严格紧性）.** 对固定 \(N\ge3\)，考虑隐藏元素搜索任务 \(Search_N\)。设其零错误最坏期望成本为 \(a_N\)。对任意固定 \(0<\varepsilon<1/2\)，存在仅依赖 \(\varepsilon\) 的常数 \(\gamma_\varepsilon>0\)，使充分大的 \(k\) 满足
\[
R_\varepsilon(Search_N^k)\ge k a_N+\gamma_\varepsilon N\sqrt{k}.
\tag{0.4}
\]
同时零错误随机置换给出
\[
R_\varepsilon(Search_N^k)\le k a_N+\frac{N}{\sqrt{\varepsilon}}\sqrt{k}+1.
\tag{0.5}
\]
故
\[
R_\varepsilon(Search_N^k)-k a_N=\Theta_\varepsilon(N\sqrt{k}).
\tag{0.6}
\]
又因为对任意 \(\delta\in[0,1]\) 都有 \(b_f(\delta)\le a(f)\)，所以
\[
\boxed{
R_\varepsilon(Search_N^k)-k b_{Search_N}(\delta)
\ge \gamma_\varepsilon N\sqrt{k}
\quad\text{对所有 }\delta\in[0,1].
}
\tag{0.7}
\]
特别地，即使误差尺度允许随任务自由选取，也不存在只依赖 \(\varepsilon\) 的普适上界
\[
R_\varepsilon(f^k)\le k b_f(\delta)+o\bigl(\sqrt{k}\,a(f)\bigr).
\]
平方根加性速率是紧的。若允许把 \(N\) 也取成 \(N_k\to\infty\)，则 (0.7) 还给出比 \(\sqrt{k}\) 快任意慢增长因子的严格反例。

---

## 1. 初等事实：\(b_f\) 的单调性、凸性与误差余量

对任意 \(0\le d\le\delta<1\)，有
\[
b_f(\delta)\le b_f(d)\le a.
\tag{1.1}
\]
第二个不等式是零错误策略也是 \(\delta\)-错误策略；第一个来自可行域随误差上界放松而扩大。

固定输入 \(x\) 的两个混合策略分别有逐输入错误 \(d,\delta\) 和期望成本 \(B_d,B_\delta\)。以任意概率混合仍以 \(x\) 逐点成立，故 \(b_f\) 在 \([0,1)\) 上是非增凸函数，且 \(b_f(0)=a\)。于是对 \(0<d<\delta<1\)，凸性给出
\[
\frac{b_f(\delta)-b_f(d)}{\delta-d}\ge
\lim_{t\downarrow0}\frac{b_f(d)-b_f(t)}{d-t}
\ge -\frac{a-b_f(d)}d\ge -\frac ad.
\]
整理即
\[
\boxed{
b_f(d)\le b_f(\delta)+\frac{a}{d}(\delta-d).
}
\tag{1.2}
\]
等价地，把误差从 \(\delta\) 收紧到 \(d\) 所增加的成本至多 \(a(\delta-d)/d\)。这正是定理 B 中控制误差余量代价的关键。

---

## 2. 同一误差尺度附近的平方根上界：定理 A

固定 \(0<\delta<1\)，记 \(b=b_f(\delta)\)。先设 \(b>0\)，并在需要时把 \(b\) 换成任意 \(b+o(1)\) 的近似策略，最后令余项趋零。取一个对每个输入错误不超过 \(\delta\)、期望查询数不超过 \(b\) 的策略 \(A\)。

在每一块上独立执行如下步骤。

1. 运行策略 \(A\)，并在每次查询之前以概率 \(1-e^{-t}\) 独立中止；参数 \(t>0\) 稍后选择。
2. 若 \(A\) 在被中止之前完成，就输出它的答案；若被中止，则用独立新币从头运行一个零错误策略并输出其结果。

记 \(Q\) 为 \(A\) 原本会使用的查询数，\(X\le Q\) 为第一阶段的查询数。给定 \(Q=q\)，有
\[
\Pr(X\ge j\mid Q=q)=e^{-tj},\qquad 1\le j\le q,
\]
故望远镜求和给出
\[
\mathbb E[e^{tX}\mid Q=q]
=1+\sum_{j=1}^q e^{t(j-1)}(e^t-1)e^{-tj}
=1+q(1-e^{-t}).
\tag{2.1}
\]
于是逐输入
\[
\mathbb E e^{tX}\le e^{tb}.
\tag{2.2}
\]
记 \(R\) 为是否触发重做的指示变量。当 \(Q=q\) 时，
\[
\Pr(R=1\mid Q=q)=1-e^{-tq}\le tq,
\]
所以
\[
\mathbb E R\le tb.
\tag{2.3}
\]
重做的零错误策略最坏期望成本至多 \(a\)。

现在对 \(k\) 块独立执行。第一轮总数之和为 \(S=\sum_iX_i\)，重做成本之和为 \(T=\sum_iR_iZ_i\)。由 (2.2) 和独立指数 Markov 界，对任意 \(s>0\)，
\[
\Pr(S>kb+s)\le e^{-ts}.
\tag{2.4}
\]
由 (2.3) 与 Markov 界，对任意 \(u>0\)，
\[
\Pr(T>u)\le \frac{k t b a}{u}.
\tag{2.5}
\]
令预算失败余量为 \(\beta\in(0,1)\)，在 (2.4)、(2.5) 中分别取
\[
s=\frac{\ln(2/\beta)}t,\qquad u=\frac{2k t b a}{\beta},
\]
即得总成本超过
\[
kb+\frac{\ln(2/\beta)}t+\frac{2k t b a}{\beta}
\tag{2.6}
\]
的概率至多 \(\beta\)。对 \(t>0\) 优化 (2.6) 中的后两项；这是 \(A_0/t+D_0t\) 的最小化，最小值为
\[
2\sqrt{\frac{2kba}{\beta}\ln\frac2\beta}
\le 2\sqrt{\frac{2}{\beta}\ln\frac2\beta}\;a\sqrt{k}.
\tag{2.7}
\]
若 \(b=0\)，则第一阶段没有查询，直接取零预算即可。

最后分配总错误预算。把 \(\delta\) 取成
\[
\delta_{\alpha,k}=1-(1-\alpha\varepsilon)^{1/k},
\]
则任一固定整组输入上，各块第一轮策略出错事件的概率至多 \(\alpha\varepsilon\)，而且这些事件由各块独立随机币驱动，故其并集概率至多
\[
1-(1-\delta_{\alpha,k})^k=\alpha\varepsilon.
\tag{2.8}
\]
重做路径输出零错误答案，因此最终错误仍包含在上述并集内。预算截断再增加至多 \(\beta=(1-\alpha)\varepsilon\) 的错误概率。两者合计至多
\[
\alpha\varepsilon+\beta=\varepsilon.
\]
在 (2.6) 的预算上取整，就得到定理 A 的 (0.1)。

注意证明中没有使用单块零错误策略的方差，也没有假设最优树深度受任务规模之外的参数控制；所有常数只依赖误差参数。

---

## 3. 精确 \(\delta_k\) 尺度：定理 B

定理 A 用掉了总误差预算的一部分来支付预算超支。若坚持在准确的
\[
\delta_k=1-(1-\varepsilon)^{1/k}
\]
上比较，就必须让预算超支概率 \(\eta\downarrow0\)，同时把单块误差从 \(\delta_k\) 收紧到 \(\delta_{1-\eta/\varepsilon,k}\)。下面把这两项代价分别压到 \(O(a\sqrt{k\log k})\)。

### 3.1 几何截断与零错误更新复原

固定 \(0<\eta<\varepsilon/2\)，令
\[
d:=\delta_{1-\eta/\varepsilon,k}=1-(1-\varepsilon+\eta)^{1/k},
\qquad b:=b_f(d).
\tag{3.1}
\]
取参数 \(s>0\)，随后令截断参数也等于 \(s\)。在每块上执行：

1. 运行 \(d\)-错误策略 \(A\) 的一次尝试；每次查询前以概率 \(1-e^{-s}\) 中止。
2. 若该尝试完成，就输出它的答案。若中止，则进入“零错误更新”循环：用独立新币运行一次零错误策略，每次查询前同样以概率 \(1-e^{-s}\) 中止；若中止就从零错误策略重新开始，直到某次零错误尝试完成，再输出其结果。

只要 \(sa<1\)，每次零错误尝试至少以概率 \(1-s\mathbb E Q\ge1-sa\) 完成，故循环几乎必然终止。

考察任意一次尝试的查询数 \(X\)。给定原路径长度 \(Q=q\)，在参数为 \(s\) 的时钟下：

- 若尝试完整执行，则其概率为 \(e^{-sq}\)，而指数权重为 \(e^{sq}\)，两者乘积恰为 \(1\)；
- 若中止，则对每个 \(0\le j\le q-1\)，恰在完成 \(j\) 问后中止的概率为 \(e^{-sj}(1-e^{-s})\)，加权因子 \(e^{sj}\) 抵消，故中止部分的加权总和为
  \[
  (1-e^{-s})q\le sq.
  \tag{3.2}
  \]

设 \(V_Z\) 为一次零错误更新循环的总成本，并逐输入记
\[
M_Z(s):=\mathbb E[e^{sV_Z}\mid x].
\]
令 h 为一次零错误尝试中止部分的指数加权总质量，按 (3.2) 有 h≤sa<1。完成部分的加权质量恰为 1。依照完成前中止的次数分组，独立新币给出
\[
M_Z(s)=\sum_{j=0}^\infty h^j=1/(1-h)<\infty.
\]
这也避免了对可能无穷的矩直接移项。为保证截断算法逐路径终止，可把零问即中止的重试合并掉，直接抽取条件于未在第一问前中止的一次零错误尝试。因 a>0，零错误树不能零问给出答案，此条件不依赖输入。于是重试每次至少消耗一问，预算耗尽且仍需查询时直接给出任意答案，分布与忽略空重试相同。

由 (3.2) 和零错误策略的期望成本不超过 \(a\)，有
\[
M_Z(s)\le 1+sa\,M_Z(s),
\qquad\text{从而}\qquad
M_Z(s)\le \frac1{1-sa}.
\tag{3.3}
\]
设一块从策略 \(A\) 的一次尝试开始、必要时接零错误更新循环得到的总成本为 \(Y\)。再次用 (3.2)，但改用 \(A\) 的期望成本 \(b\le a\)，得到
\[
\mathbb E[e^{sY}\mid x]
\le 1+\frac{s b}{1-sa}
\le \exp\!\left(\frac{s b}{1-sa}\right),
\qquad 0\le s<\frac1a .
\tag{3.4}
\]
各块独立，因此
\[
\mathbb E e^{s\sum_{i=1}^kY_i}
\le \exp\!\left(\frac{k s b}{1-sa}\right).
\tag{3.5}
\]

### 3.2 预算尾概率

记 \(L:=\ln(1/\eta)\)，并假设 \(k\ge4L\)。令
\[
s=\frac{\sqrt L}{a\sqrt k},
\qquad
B_0:=kb+3a\sqrt{kL}.
\tag{3.6}
\]
此时 \(sa=\sqrt{L/k}\le1/2\)。由 Chernoff 界和 (3.5)，
\[
\begin{aligned}
\Pr\!\left(\sum_iY_i>B_0\right)
&\le
\exp\!\left(
\frac{k s b}{1-sa}-s(kb+3a\sqrt{kL})
\right)\\
&=
\exp\!\left(
\frac{k s b\cdot sa}{1-sa}-3L
\right).
\end{aligned}
\tag{3.7}
\]
由 \(s=\sqrt L/(a\sqrt k)\) 得
\[
k s^2 a b=\frac{Lb}{a}.
\]
又 \(1-sa\ge1/2\)，故 (3.7) 的指数至多
\[
\frac{2Lb}{a}-3L\le -L,
\]
即
\[
\Pr\!\left(\sum_iY_i>kb+3a\sqrt{k\log(1/\eta)}\right)\le\eta.
\tag{3.8}
\]
把所有路径在 \(kb+3a\sqrt{k\log(1/\eta)}\) 处截断；截断本身计入上式的预算失败概率。

现在计算错误概率。若没有触发预算截断，最终答案错误只可能发生在第一轮 \(d\)-错误策略自行完成且答错时；各块并集概率至多
\[
1-(1-d)^k=\varepsilon-\eta.
\tag{3.9}
\]
加上预算截断概率 \(\eta\)，总错误至多 \(\varepsilon\)。故只要 \(k\ge4\log(1/\eta)\)，就有
\[
R_\varepsilon(f^k)
\le
\left\lceil
k b_f(\delta_{1-\eta/\varepsilon,k})
+3a\sqrt{k\log(1/\eta)}
\right\rceil.
\tag{3.10}
\]

### 3.3 用凸性换回精确的 \(\delta_k\)

取
\[
\eta=\sqrt{\frac{\log k}{k}} .
\tag{3.11}
\]
对充分大的 \(k\)，有 \(\eta\le\varepsilon/2\) 且 \(k\ge4\log(1/\eta)\)。令 \(d=\delta_{1-\eta/\varepsilon,k}\)。首先，
\[
1-y^{1/k}\ge\frac{1-y}{k}\qquad(0<y<1),
\]
故由 \(1-\varepsilon+\eta\le1-\varepsilon/2\) 得
\[
d\ge\frac{\varepsilon-\eta}{k}\ge\frac{\varepsilon}{2k}.
\tag{3.12}
\]
另一方面，
\[
\delta_k-d
=(1-\varepsilon+\eta)^{1/k}-(1-\varepsilon)^{1/k}.
\]
函数 \(y\mapsto y^{1/k}\) 在区间 \(y\in[1-\varepsilon,1-\varepsilon+\eta]\) 上的导数至多 \(1/[k(1-\varepsilon)]\)，所以
\[
\delta_k-d\le\frac{\eta}{k(1-\varepsilon)}.
\tag{3.13}
\]
把 (3.12)、(3.13) 代入凸性估计 (1.2)，得到
\[
k\bigl[b_f(d)-b_f(\delta_k)\bigr]
\le
\frac{2k\eta}{\varepsilon(1-\varepsilon)}a
=
\frac{2}{\varepsilon(1-\varepsilon)}a\sqrt{k\log k}.
\tag{3.14}
\]
另一方面，由 \(\eta=\sqrt{(\log k)/k}\) 得
\[
\log(1/\eta)=\frac12(\log k-\log\log k)\le\frac12\log k,
\]
所以 (3.10) 中的预算加性项至多
\[
\frac3{\sqrt2}a\sqrt{k\log k}.
\tag{3.15}
\]
合并 (3.10)、(3.14)、(3.15) 即得定理 B 的 (0.2)。

定理 B 的对数因子来自“保留乘积极小误差”与“把预算超支概率压到趋零”之间的交换；它并不声称该因子最优。

---

## 4. 通用剖面下界与双侧表述

记
\[
V_f(t):=\max_{p\in\Delta(\mathcal T)}
\min_x\mathbb E_{T\sim p}\!\left[
e^{-tQ_T(x)}\mathbf 1\{T(x)\text{ 合法}\}
\right],\qquad
K_f(t):=-\ln V_f(t).
\tag{4.1}
\]
乘积权重引理给出剖面乘法
\[
V_{f^k}(t)=V_f(t)^k,\qquad K_{f^k}(t)=kK_f(t).
\tag{4.2}
\]
若 \(B=R_\varepsilon(f^k)\)，取一个达到预算 \(B\)、错误率至多 \(\varepsilon\) 的批量策略。对每个输入组 \(x^k\)，其成功概率至少 \(1-\varepsilon\)，且每条成功路径的指数权重至少 \(e^{-tB}\)，故
\[
V_{f^k}(t)\ge(1-\varepsilon)e^{-tB}.
\]
取负对数得到
\[
K_{f^k}(t)=kK_f(t)\le tB+c_\varepsilon,
\tag{4.3}
\]
即对任意 \(t>0\)，
\[
R_\varepsilon(f^k)\ge\frac{kK_f(t)-c_\varepsilon}{t}.
\tag{4.4}
\]
取 \(t=u/a\) 即得 (0.3) 的第一个下界。

再看第二个下界。取达到 \(V_f(t)=e^{-K_f(t)}\) 的单块分布 \(p\)。以 \(T\sim p\) 运行一次，并在每次查询前以概率 \(1-e^{-t}\) 独立放弃、放弃时输出任意答案。与第 2 节相同的望远镜计算给出，对每个 \(x\) 错误概率至多 \(1-V_f(t)\)，期望查询数至多
\[
\frac{1-V_f(t)}{e^t-1}\le\frac{K_f(t)}t.
\]
又由零错误策略和 Jensen 不等式，\(K_f(t)\le at\)。取 \(t=u/a\)，则错误至多 \(1-e^{-u}<u\)，于是
\[
b_f(u)\le\frac{K_f(u/a)}{u/a}=\frac{a}{u}K_f(u/a).
\tag{4.5}
\]
代入 (4.4) 得 (0.3) 的第二个下界。把 (0.3) 与定理 A、B 合并，就是对一般有限关系的显式双侧界。

需要强调：当 \(u=\Theta(1/k)\) 时，(0.3) 中的 \(ac_\varepsilon/u=\Theta(ka)\)，因此单靠这个通用下界不能推出 \(\delta_k\) 尺度上的 \(\sqrt{k}\) 间隙；它也不提供比 \(b(1/k)\) 更细的信息。第 5 节说明这不是记号问题：必须使用额外的任务结构或新的直接和下界。

---

## 5. Search 任务给出平方根速率的严格紧性

### 5.1 单副本参数

固定 \(N\ge3\)。定义 \(Search_N\)：

- 输入是隐藏元素 \(x\in[N]\)；
- 一次查询一个位置 \(i\in[N]\)，回答是否为 \(x=i\)；
- 输出必须等于 \(x\)。

先求零错误最优期望成本。设 \(q_T(x)\) 是确定性零错误树在输入 \(x\) 上的查询数。若根先查询某个候选，则“是”分支有 1 问；“否”分支余下 \(N-1\) 个候选且每个都多付 1 问。故最小总和 \(Q_N:=\min_T\sum_xq_T(x)\) 满足
\[
Q_1=0,\qquad Q_N=N+Q_{N-1},
\]
从而
\[
Q_N=\frac{N(N+1)}2-1,
\qquad
a_N:=\frac{Q_N}{N}=\frac{N+1}{2}-\frac1N.
\tag{5.1}
\]
任意随机策略至少有一个输入达到上述平均值，所以 \(a(Search_N)\ge a_N\)。均匀随机置换位置并依次查询，若前 \(N-1\) 个位置均未命中就推断最后一个是答案，则对每个输入都达到 \(a_N\)。故
\[
a(Search_N)=a_N.
\tag{5.2}
\]

记该均匀置换策略的单块查询数为 \(C_N\)。其分布为
\[
\Pr(C_N=t)=\frac1N\quad(1\le t\le N-2),
\qquad
\Pr(C_N=N-1)=\frac2N.
\tag{5.3}
\]
直接求和得到
\[
\mathbb E C_N=a_N,
\qquad
\operatorname{Var}(C_N)
=\frac{N^2}{12}-\frac{13}{12}+\frac2N-\frac1{N^2}
=\Theta(N^2).
\tag{5.4}
\]
最后这个方差只用于给出 Search 的匹配上界；它不承担任何一般任务必要性推导。

### 5.2 硬预算树的最大正确输入数

设一个确定性的 \(Search_N^k\) 查询树最多使用 \(b\) 次查询。对状态 \((r_1,\ldots,r_m;b)\)，其中第 \(i\) 个坐标尚有 \(r_i\) 个候选，记 \(F(r_1,\ldots,r_m;b)\) 为该状态下树最多能答对的输入组数。边界为
\[
F(\varnothing;b)=1,\qquad F(r_1,\ldots,r_m;0)=1,\qquad F(\ldots,1,\ldots;b)=F(\text{删去 }1;b).
\tag{5.5}
\]
当 \(b\ge1\)、\(r_i\ge2\) 时，若根查询第 \(i\) 个坐标的一个候选，则“是”分支删去该坐标，“否”分支把 \(r_i\) 减一，故
\[
F(r_1,\ldots,r_m;b)
=\max_{i:r_i\ge2}
\left[
F(r_{-i};b-1)+F(r_i-1,r_{-i};b-1)
\right].
\tag{5.6}
\]

现在定义 \(q_r(t)\) 为
\[
q_r(t)=
\begin{cases}
1,&1\le t\le r-2,\\
2,&t=r-1,
\end{cases}
\tag{5.7}
\]
并递归定义
\[
\mathcal S(r_1,\ldots,r_m;b)
=\mathbf 1_{\{b<r_1-1\}}
+\sum_{t=1}^{\min(r_1-1,b)}
q_{r_1}(t)\,\mathcal S(r_2,\ldots,r_m;b-t),
\tag{5.8}
\]
其中 \(\mathcal S(\varnothing;b)=1\)，\(\mathcal S(\ldots;0)=1\)，并且在任一坐标的候选数降为 1 时删去该坐标，即 \(\mathcal S(1,r_2,\ldots;b)=\mathcal S(r_2,\ldots;b)\)。这个公式对应“先彻底处理第一个坐标”：查询到命中需要 \(t\) 问时有一个答案；查询完前 \(r_1-1\) 个仍全否时可以推断最后一个，所以 \(t=r_1-1\) 有两个答案来源；若预算不足 \(r_1-1\)，则猜一个答案并在其余坐标上再猜一个，故贡献 1。

直接比较系数可验证：对所有 \(b\ge1,r_1\ge2\)，恒有
\[
\begin{aligned}
\mathcal S(r_1,r_2,\ldots;b)
={}&\mathcal S(r_2,\ldots;b-1)\\
&+\mathcal S(r_1-1,r_2,\ldots;b-1).
\end{aligned}
\tag{5.9}
\]
的确，右端第一项给出预算 \(b-1\)，第二项展开后把 \(u=t-1\) 平移；系数分别变为 \(q_{r_1-1}(t-1)\)，而 \(q_{r_1}(t)=q_{r_1-1}(t-1)\)（端点处两者同为 2），边界项 \(\mathbf 1_{\{b-1<r_1-2\}}\) 也与左端一致。要将 (5.9) 用到任意坐标，还须证明顺序不变性。对预算 b≥0 作普通生成函数。令
\[
H_r=1+z+\cdots+z^{r-2},\quad P_r=\sum_{t=1}^{r-1}q_r(t)z^t,
\quad 1-P_r=(1-2z)H_r.
\]
式 (5.8) 给出的添加一块操作为 G↦H_r+P_r G。减去共同不动点 1/(1−2z) 后即为乘以 P_r。因此各操作交换，空状态的生成函数是 1/(1−z)。这证明了 (5.9) 对任意首坐标都成立，结合 (5.6) 和边界条件按预算归纳可得 F=𝒮。特别地
\[
\sum_{b\ge0}F(N,\ldots,N;b)z^b=
\frac{P_N^k}{1-z}+\frac{1-P_N^k}{1-2z}.
\]

### 5.3 任意预算的精确成功率

设 S 为 k 个独立 C_N 之和，则 P_N^k 的第 j 项系数是 N^k Pr(S=j)。又 P_N(1/2)=1，故第二项的第 b 项系数为
\[
2^b-\sum_{j\le b}2^{b-j}N^k\Pr(S=j)
=N^k\sum_{j>b}2^{b-j}\Pr(S=j).
\]
任意随机树的最坏成功率至多是最大均匀平均成功率 F/N^k。逐块独立随机重标号，运行达到 F 的顺序树并逆置换输出，即可在每组输入上达到它。因此最优最坏成功率为
\[
\boxed{p^*_{N,k}(b)=\mathbb E\,2^{-(S-b)_+}.}
\]
对仓库中允许任意非空集合的版本，单元素限制给出上界。为得下界，使用随机排列的顺序树，遇到首个 1 即完成该块，前 N−1 问均否时推断最后一个。预算耗尽时在当前块未查位置均匀猜，未开始的块各自均匀猜。该树在单元素情形达到 F，因为每个非空叶恰好答对一个输入组。每块指定一个真实元素并与只保留该元素的版本使用同一排列。加入更多真实元素只会提前完成各块。在同一块查询更多位置而仍未命中时，剩余候选中真实元素比例只会增加；若已完成该块则成功率为 1。因此条件于排列，整组猜中概率不会降低，精确公式也适用于非空集合版本。

### 5.4 一致的二阶展开

令 σ_N 为式 (5.4) 给出的标准差。N≥3 时 σ_N/N 有正常数下界，因为每项为正且极限为 1/√12。标准化三阶绝对矩因 |C_N−a_N|≤N 而一致有界。由 Berry–Esseen 定理，对任意实数 y，
\[
\Pr(S\le y)=\Phi((y-ka_N)/(\sigma_N\sqrt k))+O(k^{-1/2})
\]
且常数与 N 无关。将相邻两个整数的分布函数相减，由正态密度有界得最大点概率为 O(1/√k)。所以精确公式中超过 b 的加权尾部至多为该最大点概率乘以 ∑_{j≥1}2^{-j}=1。于是 p* 与上述正态近似之差仍为 O(1/√k)。

取达到成功率 1−ε 的最小整数预算，比较该预算及其前一整数，利用标准正态密度在固定分位数附近有正下界，得对固定 0<ε<1、所有 N≥3 一致成立
\[
\boxed{R_\varepsilon(Search_N^k)=ka_N+\sigma_N\Phi^{-1}(1-\varepsilon)\sqrt k+O_\varepsilon(N).}
\]
原稿直接用 N/√12 替代固定 N 的 σ_N 不成立。特别地，ε<1/2 时二阶项为正，且 σ_N/N 一致有正下界，从而得到 (0.4)，其中正常数另记为 γ_ε，区别于 −ln(1−ε)。ε=1/2 时二阶项消失，ε>1/2 时为负。N=2 时方差为零，仅使用上一节精确式。

### 5.5 对单块误差的推论

单元素版本的独立置换总成本均值为 ka_N，方差至多 kN²，非空集合版本成本由它随机占优。Chebyshev 截断给出 (0.5)。

最后，对任意 \(\delta\in[0,1]\)，当然有 \(b_{Search_N}(\delta)\le a_N\)。所以
\[
R_\varepsilon(Search_N^k)-k b_{Search_N}(\delta)
\ge R_\varepsilon(Search_N^k)-k a_N
\ge \gamma_\varepsilon N\sqrt{k}.
\tag{5.19}
\]
这直接排除了任何形如
\[
R_\varepsilon(f^k)\le k b_f(\delta)+o(\sqrt{k}\,a(f))
\tag{5.20}
\]
的普适改进，且该反例不依赖 \(\delta\) 的选择。换言之，定理 A 中平方根量级不是证明技术造成的松弛，而是真实且不可改进的速率。

---

## 6. 适用范围与未决点

### 6.1 适用范围

- 适用于任意有限输入集上的 total relation，允许承诺、允许多答案；误差是逐输入（逐整组输入组）的最坏概率，成本是逐路径硬预算。
- 查询模型沿用仓库定义：每问只读取一个分量中的一个位置；块间可自适应交错。定理 A、B 的证明只用各块独立随机币和零错误回退，不排斥交错算法。
- 全部加性常数对大 O 记号中的任务 \(f\) 一致，只依赖 \(\varepsilon\)、\(\alpha\) 或固定 \(N\)。它们可能随误差参数变坏，这是不可避免的尺度依赖。
- 定理 D 是零错误单副本的 Yao/树计数下界，不使用已否定的单副本方差必要性，也不把有效策略的方差当成 \(V_f(t)\) 上界。
- 不覆盖通信复杂度、量子查询、分布最坏成本分支；这些模型中的直和量词和误差定义不同。

### 6.2 未决点

1. **已解决的正向量级。** 一般关系上对数损失不可消除，见[审校记录](../../reports/log-penalty-audit.md)。
2. **单值布尔函数。** 多答案构造未决定单值情形。
3. **一般任务上以 \(b_f(\delta_k)\) 为基准的下界。** 当前通用下界 (0.3) 在 \(u=\Theta(1/k)\) 时有 \(O(ka)\) 的扣除项。对 \(Search_N\) 可以由树计数恢复 \(\Omega(\sqrt{k}a)\) 间隙，但是否对每个有限 total relation 都有
   \[
   R_\varepsilon(f^k)\ge k b_f(\delta_k)-C_\varepsilon a\sqrt{k}
   \]
   仍未知。若能证明，便可与定理 B 合成精确误差尺度上的对数因子夹逼；若不能，则需要一个利用跨块误差相关性、且不归因于单副本方差的机制。
4. **常数最优性。** \(a,b\) 只控制一阶成本；平方根项的系数由二阶量、尾部形状以及跨块调度共同决定。第 5 节刻画了搜索族的二阶系数，仍未刻画一般 \(f\) 的最优系数。
