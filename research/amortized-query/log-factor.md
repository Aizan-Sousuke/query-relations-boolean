# 精确尺度的参数化混合界与原稿审校

**下方原稿仅存档。** 参数化上界已修复，见[主稿 §5.1](../../paper/manuscript.pdf)。一般关系上不能去掉对数，见主稿第 4 节。

原稿第 2 节对凹函数误用了弦不等式。对 0≤t≤1，实际有 1−(1−ε)^t≥tε。令 D=a−b(δ_k)，H=max{1,D√k/a}，η=ε/(2H)，d=1−(1−ε+η)^(1/k)。混合零错误策略与 δ_k 策略得到 k[b(d)−b(δ_k)]≤kD(1−d/δ_k)≤kDη/[ε(1−ε)]≤a√k/[2(1−ε)]。再用主稿引理 2 即可。

D=o(a) 未必改变量级，例如 D/a 为 1/ln k 时 ln H 仍与 ln k 同阶。原稿第 4 节的两点变量满足均值条件，不能据此认定满足相同的重启指数矩约束。论文未使用该论证。

## 以下为审校前草稿

# 精确 \(\delta_k\) 尺度：消除对数的充分区与参数化混合界

日期：2026-12-24。承接 `finite-batch-sharpness.md`。本文只讨论一般有限 total relation 的精确单块误差尺度
\[
\delta_k:=1-(1-\varepsilon)^{1/k},\qquad 0<\varepsilon<1,
\]
以及是否能将
\[
R_\varepsilon(f^k)\le k b_f(\delta_k)+O_\varepsilon\!\bigl(a(f)\sqrt{k\log k}\bigr)
\tag{1}
\]
改进为 \(O_\varepsilon(a(f)\sqrt{k})\)。结论分两部分：给出一个严格强于 (1) 的显式界，并精确指出对数因子消失的充分区；一般情形的无条件消去仍未解决，本文不把它写成定理。

## 0. 结论摘要

记
\[
a:=a(f),\qquad b:=b_f(\delta_k),\qquad
\Delta:=a-b\ge0,\qquad
X:=\frac{\Delta\sqrt{k}}a .
\tag{2}
\]
存在绝对常数 \(C_0>0\) 和仅依赖 \(\varepsilon\) 的 \(k_0(\varepsilon)\)，使所有有限 total relation \(f\)、所有 \(k\ge k_0(\varepsilon)\) 都满足
\[
\boxed{
R_\varepsilon(f^k)
\le
\left\lceil
k b+c_\varepsilon a\sqrt{k}
\Bigl(1+\sqrt{\,1+\log^+(X/\varepsilon)\,}\Bigr)
\right\rceil ,
}
\tag{3}
\]
其中 \(\log^+y:=\max\{0,\log y\}\)，\(c_\varepsilon\) 只依赖 \(\varepsilon\)。式 (3) 立即给出两个推论。

1. **无对数区。** 若
   \[
   a-b_f(\delta_k)\le \frac{a}{\sqrt{k}},
   \qquad\text{即 }X\le1,
   \tag{4}
   \]
   则
   \[
   \boxed{
   R_\varepsilon(f^k)\le k b_f(\delta_k)+C_\varepsilon a\sqrt{k}.
   }
   \tag{5}
   \]
   特别地，对每个固定有限任务 \(f\)，在充分大的 \(k\) 上式 (5) 成立；更一般地，只要单块误差在零点的相对斜率不随任务以超过 \(k^{1/2}\) 的速度发散，就成立。

2. **参数化改进。** 在一般情形因 \(\Delta\le a\) 而有 \(X\le\sqrt{k}\)，故 (3) 恢复
   \[
   R_\varepsilon(f^k)
   \le k b_f(\delta_k)+O_\varepsilon\!\bigl(a\sqrt{k\log k}\bigr),
   \tag{6}
   \]
   但把旧的固定系数宽度替换为
   \[
   \log\frac{\Delta\sqrt{k}}a\le\frac12\log k.
   \tag{7}
   \]
   因而 (3) 在 \(\Delta=o(a)\) 时严格更强，并在 \(\Delta\lesssim a/\sqrt{k}\) 时完全消去对数。

下面给出完整证明。最后说明为何现有“均值加几何重启”机制在 \(X\gg1\) 区域不能直接去对数，以及一个仅涉及抽象成本分布的严格障碍；本文没有声称该抽象障碍可由某个查询任务实现，因此不把一般消去问题判为否定。

---

## 1. 混合零错误块与误差块

固定 \(0\le\rho\le1\)。令 \(r\le(1-\rho)k\) 为误差块数，其余 \(n=k-r\ge\rho k\) 块使用零错误策略；取
\[
r:=\lfloor(1-\rho)k\rfloor,\qquad n:=k-r\ge\rho k .
\tag{8}
\]
在误差块上运行达到 \(b_f(\delta_k)\) 的策略，在零错误块上运行达到 \(a\) 的零错误策略。记两类策略的期望成本分别为 \(b\) 与 \(a\)，并用 \(b_i\le a\) 统一记第 \(i\) 块的期望成本。

采用 `finite-batch-sharpness.md` 第 3.1 节的几何截断加零错误更新：先运行一次目标策略，每次查询前以概率 \(1-e^{-s}\) 中止；若中止，则反复从零错误策略重新开始，直到一次零错误尝试完成。于是误差块最终错误率至多 \(\delta_k\)，零错误块不引入新错误。设第 \(i\) 块总成本为 \(Y_i\)。该文式 (3.4) 的望远镜计算逐项给出
\[
\mathbb E[e^{sY_i}\mid x_i]
\le \exp\!\left(\frac{s b_i}{1-sa}\right),
\qquad 0\le s<\frac1a .
\tag{9}
\]
各块随机币独立，因此对任意固定整组输入，
\[
\mathbb E e^{s\sum_iY_i}
\le \exp\!\left(\frac{s B_0}{1-sa}\right),
\qquad
B_0:=rb+na\le kb+k\rho\Delta+O(\Delta),
\tag{10}
\]
其中最后一项至多 \(a\)，在下面所有界中均可并入 \(O_\varepsilon(a\sqrt{k})\)。

## 2. 预算尾界

令
\[
\eta:=\varepsilon\rho
\tag{11}
\]
为留给预算截断的错误概率，记 \(L:=\log(1/\eta)\)，并假设 \(k\ge4L\)。取
\[
s:=\frac{\sqrt L}{a\sqrt{k}},
\tag{12}
\]
则 \(sa=\sqrt{L/k}\le1/2\)。取
\[
B:=B_0+3a\sqrt{kL}.
\tag{13}
\]
由 (10) 和 Chernoff 界，
\[
\begin{aligned}
\Pr\!\left(\sum_iY_i>B\right)
&\le
\exp\!\left(
\frac{sB_0}{1-sa}-sB_0-3L
\right)\\
&=
\exp\!\left(
\frac{s^2aB_0}{1-sa}-3L
\right)
\le e^{2s^2a B_0-3L}.
\end{aligned}
\tag{14}
\]
因 \(B_0\le ka\) 且 \(s^2a\cdot ka=k s^2a^2=L\)，上式至多
\[
e^{2L-3L}=e^{-L}=\eta.
\tag{15}
\]
故把总成本在 \(B\) 处截断后，截断失败概率至多 \(\eta=\varepsilon\rho\)。

未被截断时，错误事件只可能来自误差块中目标策略自行答错。各块独立给出
\[
\Pr(\text{至少一个误差块答错})
\le 1-(1-\delta_k)^r
\le 1-(1-\delta_k)^{(1-\rho)k}.
\tag{16}
\]
代入 \((1-\delta_k)^k=1-\varepsilon\)，并用 \(1-(1-\varepsilon)^t\le t\varepsilon\)（\(0\le t\le1\)，由凹性），得
\[
1-(1-\delta_k)^{(1-\rho)k}
=1-(1-\varepsilon)^{1-\rho}
\le(1-\rho)\varepsilon.
\tag{17}
\]
与截断概率相加，总错误率至多
\[
(1-\rho)\varepsilon+\rho\varepsilon=\varepsilon.
\tag{18}
\]
将 (13) 的预算取整，便得到：只要 \(k\ge4\log(1/(\varepsilon\rho))\)，
\[
\boxed{
R_\varepsilon(f^k)
\le
\left\lceil
kb+k\rho\Delta+O(a)+3a\sqrt{\,k\log\frac1{\varepsilon\rho}\,}
\right\rceil .
}
\tag{19}
\]
这里常数完全显式；\(O(a)\) 来自 (8) 中取整。

---

## 3. 对 \(\rho\) 的优化

令 \(X=\Delta\sqrt{k}/a\)。分三种情形。

### 3.1 \(X=0\)

此时直接取 \(\rho=1\)：所有块零错误运行，留全部 \(\varepsilon\) 支付截断，并由截断公式得
\[
R_\varepsilon(f^k)\le ka+3a\sqrt{k\log(1/\varepsilon)}+O(a)
=kb+O_\varepsilon(a\sqrt{k}).
\]

### 3.2 \(0<X\le1\)

仍取 \(\rho=1\)。由 (19) 与 \(k\Delta=k\cdot Xa/\sqrt{k}=Xa\sqrt{k}\)，
\[
R_\varepsilon(f^k)
\le kb+Xa\sqrt{k}+3a\sqrt{k\log(1/\varepsilon)}+O(a)
\le kb+O_\varepsilon(a\sqrt{k}).
\tag{20}
\]
这证明 (5)。注意条件 (4) 不是“\(f\) 固定”的必要形式；固定 \(f\) 时 \(b_f(\delta)\) 在零点只有有限单侧斜率，故
\[
a-b_f(\delta_k)=O_f(\delta_k)=O_f(1/k),
\tag{21}
\]
于是充分大 \(k\) 自动满足 (4)。对固定任务，这给出独立于任何树深度或方差估计的直接 \(\sqrt{k}\) 界。

### 3.3 \(X>1\)

取
\[
\rho:=\frac1X=\frac{a}{\Delta\sqrt{k}}\in(0,1).
\tag{22}
\]
则
\[
k\rho\Delta=a\sqrt{k},
\qquad
\frac1{\varepsilon\rho}=\frac{X}{\varepsilon}\le\frac{\sqrt{k}}{\varepsilon},
\tag{23}
\]
后一不等式用了 \(\Delta\le a\)，即 \(X\le\sqrt{k}\)。因此
\[
\log\frac1{\varepsilon\rho}
\le \frac12\log k+\log\frac1\varepsilon .
\tag{24}
\]
代入 (19) 得
\[
R_\varepsilon(f^k)
\le
kb+a\sqrt{k}
+3a\sqrt{k\left(\frac12\log k+\log\frac1\varepsilon\right)}
+O(a),
\tag{25}
\]
这正是 (3) 的一个更弱但更透明的形式。用 \(X\) 写即 (3)。它还说明：最坏时的 \(\sqrt{\log k}\) 只由“\(\Delta\) 与 \(a\) 同阶”这一极端区产生；当误差换来的成本下降是 \(o(a)\) 时，对数项按 \(\sqrt{\log(a/\Delta)}\) 缩短。

以上没有使用零错误树深度上界，也没有把某条零错误路径的方差当作统一控制量。

---

## 4. 为什么现有证明不能把一般情形继续降到 \(\sqrt{k}\)

对数因子的来源可以精确表述如下。为了在目标总错误率 \(\varepsilon\) 上留出预算截断失败概率 \(\eta\)，必须把基础错误率从 \(\varepsilon\) 收紧到约 \(\varepsilon(1-\rho)\)，并支付期望成本
\[
k\rho\Delta
\tag{26}
\]
（或在无混合块解释时，支付等价的凸性误差余量）。另一方面，几何重启只给出指数矩界 (9)，其小 \(s\) 展开对应方差代理 \(O(a b_i)\)。对总和使用 Chernoff，在超出均值 \(3a\sqrt{kL}\) 处只能得到失败概率 \(e^{-L}\)。令 \(L=\log(1/\eta)\)，故在 \(\eta=o(1)\) 时必然出现 \(\sqrt{k\log(1/\eta)}\)。要在最坏情形 \(\Delta\asymp a\) 中仅花 \(O(a\sqrt{k})\) 的预算，就必须令 \(\eta\gtrsim1/\sqrt{k}\) 才能让误差余量代价 \(k\rho\Delta\) 保持 \(O(a\sqrt{k})\)；代入即重新得到 \(\sqrt{k\log k}\)。

这不是对 \(\rho\) 选择不优的伪影。下面给出一个仅由非负独立成本和一阶矩驱动的严格障碍，说明任何只用“均值 \(a\)”与上述尺度化指数矩的截断论证都不可能保证 \(\sqrt{k}\)。

**抽象成本障碍。** 固定 \(a>0\)，令
\[
p:=k^{-1/2},\qquad D:=a\sqrt{k},
\]
并取独立同分布变量 \(X_1,\dots,X_k\)：
\[
\Pr(X_i=D)=p,\qquad \Pr(X_i=0)=1-p.
\tag{27}
\]
则 \(\mathbb E X_i=a\)，但 \(N:=\sum_iX_i/D\sim\operatorname{Bin}(k,1/\sqrt{k})\)。其均值为 \(\sqrt{k}\)，标准差为 \(\Theta(k^{1/4})\)，且
\[
\Pr\!\left(\sum_iX_i>ka+C a\sqrt{k}\right)
=\Pr\!\left(N>\sqrt{k}+C\right)
\longrightarrow \Pr\!\left(Z_C\ge0\right)>0,
\tag{28}
\]
其中
\[
Z_C\sim\mathcal N\!\left(0,1\right)+C
\]
的尾部在固定 \(C\) 下不趋于零。若还要求这个溢出概率至多 \(1/\sqrt{k}\)，二项尾界给出所需超均值至少为
\[
a\sqrt{k}\cdot k^{1/4}\sqrt{\log k}
=a\,k^{3/4}\sqrt{\log k},
\tag{29}
\]
远大于 \(a\sqrt{k}\)。特别是，仅凭 \(\mathbb E X_i\le a\)，不可能在预算 \(ka+O(a\sqrt{k})\) 上把溢出概率压到 \(O(1/\sqrt{k})\)。

这个障碍只否定了“只使用一阶均值加通用指数矩”的去对数路径，不是有限查询任务的下界反例。要把它升级为对 (5) 的反例，还必须证明某个有限 total relation 的 \(\delta_k\)-错误策略在必要的意义下被迫实现类似 (27) 的两点成本分布。现有仓库给出的 `Search_N` 族没有这种分布：其均匀排列成本方差只有 \(O(a^2)\)，且固定 \(N\) 时误差换来的节省是 \(O(N\delta^2)=o(N/k)\)，恰落入本文的无对数区 (4)。指针函数族则只证明了常数错误与零错误之间的超线性分离，尚未控制精确 \(\delta_k\) 处的最优成本分布。

因此当前严格状态是：

- 若 \(a-b_f(\delta_k)\le a/\sqrt{k}\)，\(\sqrt{\log k}\) 已完全消去，且界为 \(O_\varepsilon(a\sqrt{k})\)；
- 过渡区得到 \(\sqrt{k\log(\Delta\sqrt{k}/a)}\)；
- 只有 \(\Delta\sqrt{k}/a\to\infty\) 的极端区保留原 \(\sqrt{k\log k}\) 级界。彻底消去它需要利用查询任务结构排除抽象两点障碍，或者把预算超支与块自身的错误事件耦合，从而不再要求全局超支概率趋于零。

在得到上述任一新机制或一个可核验的查询反例前，不应宣称一般有限 total relation 上已经得到无对数的 \(\sqrt{k}\) 上界。

---

## 5. 逐项自检

1. \(\Delta=a-b\ge0\)：由零错误策略也是 \(\delta_k\)-错误策略，且允许误差变大时最优期望成本不增。
2. 混合块总错误：式 (17) 使用 \((1-\varepsilon)^{1-\rho}\ge1-(1-\rho)\varepsilon\)，方向正确；预算截断另计 \(\rho\varepsilon\)，合计至多 \(\varepsilon\)。
3. 截断参数合法：需要 \(sa\le1/2\)，即 \(k\ge4L\)。在 \(\rho\ge1/\sqrt{k}\) 时 \(L\le\tfrac12\log k+\log(1/\varepsilon)\)，故充分大 \(k\) 自动成立；小 \(k\) 取入 \(k_0(\varepsilon)\)。
4. 零错误回退的指数矩：逐块使用该文 (3.4)，没有把零错误方差或最大树深当作假设。
5. 取整：\(r=\lfloor(1-\rho)k\rfloor\) 至多多出一个零错误块，成本多付至多 \(\Delta\le a\)，不改变任何主阶。
6. 条件正确性：\(X\le1\) 时 \(k\Delta\le a\sqrt{k}\)；固定 \(f\) 时由 \(b_f(\delta)=a-O_f(\delta)\) 直接得到。
7. 一般恢复：\(X\le\sqrt{k}\)，故 (25) 的对数不劣于 \(\tfrac12\log k+\log(1/\varepsilon)\)，与已有 \(\sqrt{k\log k}\) 界一致。
8. 不越界声明：抽象障碍 (27) 未被声称为查询任务反例，因此没有把“一般情形未解”写成“已否定”。