# 直和猜想与随机查询复杂度研究

本仓库仅收录与**直和猜想**（Direct Sum Conjecture）相关的论文、完整证明、反例、文献审校和可复算脚本。研究范围包括随机查询复杂度、硬预算模型、零错误/允许误差模型，以及有限批量误差尺度的精确渐近。

## 核心结论

- 固定有限查询任务满足确定性 `D(f^k)=kD(f)`、零错误 `a(f^k)=ka(f)`，且固定误差下 `R_ε(f^k)/k→a(f)=\bar R_0(f)`；这同时闭合 arXiv:2608.04152v1 在硬预算查询模型留下的 worst-case 间隙，通用精确下界由剖面 `K_f(t)` 给出。
- `Search_n` 全族满足一致的 `R_ε(Search_n^k)/(k a_n)=1±O_ε(k^{-1/2})`。
- 正面类一：任意固定有限任务库 `{g_i}` 的直积 `F_m=∏g_i^{m_i}`（`N=∑m_i`）满足 `R_ε(F_m^k)/(k a(F_m))=1±C_ε/√(kN)`，对任意 `k≥1` 成立；特别地 `k=1` 给出 `R_ε(g^N)=N a(g)±O_ε(√N)`。
- 正面类二：承诺搜索族 `S_{n,m}`（`|S|≥m`，输出任一 `i∈S`）有精确 `a_{n,m}=(n+1)/(m+1)-1/C(n,m)`；当 `k≥(c_ε/C_0)max{1,(m+1)^4/n²}` 时满足 `R_ε(S_{n,m}^k)/(k a_{n,m})=1±C_ε/√k`，常数不依赖 `n,m`；固定 `m` 或 `m=O(√n)` 只需常数级门槛。固定误差下，全 `m` 一致相对误差为 `O_ε(1/√k+n/k)`。沿 `n→∞`，一致收敛当且仅当 `k/n→∞`；中间区 `n≪k≪n²` 的极限为 `1`，但端点 `m=n−1` 排除了统一平方根速率。
- 若任务规模与批量一起增长，统一强直和失败：多输出 `Exclude_n`、单值 promise 函数 `Gap_n`、以及无承诺 total Boolean 平衡指针函数 `G_{n,n}` 分别给出反例；`G_{n,n}` 同时否定 `R_ε(f^k)≥ka(f)-C D(f)√k` 型加性界。
- 一般增长任务族的剖面满足混合直积可加 `K_{g×h}=K_g+K_h` 与精确幂乘法 `K_{f^k}=kK_f`；引入线性化半径 `tau_f(eta)=sup{t:K_f(t)>=(1-eta)a(f)t}` 后，通用剖面下界的相对收敛当且仅当 `k a(f)tau_f(eta)→∞`。
- 当 `k→∞` 且 `a>0` 时，真实相对直和、单份最坏期望成本 `b(1/k)/a→1`、剖面下界相对收敛和所有 `0<η<1` 的 `kaτ(η)→∞` 四者等价。固定 `k` 的逆向推论不成立，见 [增长批量定理](research/amortized-query/growing-batches.md)。
- 增长任务族存在精确相图：`Exclude_n` 沿 `k_n=⌊λn⌋` 的摊销比趋于 `max{0,1-c_ε/λ}`，可取遍 `[0,1]`；硬预算 `R_ε(f^k)` 与 `k R_{δ_k}(f)` 可相差无界因子，且对所有任务有误差预算分配上界 `R_ε(f^k) <= min_{∏(1-δ_i)≥1-ε} Σ R_{δ_i}(f)`。
- 精确误差尺度的有限批量论文证明：在固定联合误差下，所有有限关系上的最大归一化正向超额为 `Θ(√(k ln k))`。构造为完整布尔立方体上的多答案关系，不能外推到单值布尔函数。

## 论文

- [英文主论文](paper/manuscript.pdf)
- [单值布尔函数补充稿](paper/boolean.pdf)
- [主论文源文件](paper/manuscript.typ)
- [补充稿源文件](paper/boolean.typ)
- [复算说明](paper/README.md)
- [完整论文压缩包](query-relations-boolean.zip)
- [主稿压缩包](query-relations-preprint.zip)

## 研究报告

- [直和猜想最终汇总报告](reports/direct-sum-conjecture.md)
- [独立审校报告](reports/direct-sum-review.md)
- [有限批量对数因子审校](reports/log-penalty-audit.md)
- [公开问题与投稿前审校](reports/query-publication-review.md)

## 复算

一键运行全部查询复杂度复算并检查数值与结构断言：

```powershell
node .\research\amortized-query\verify-all.mjs
```

复算覆盖固定有限任务的上下界、`Search_n` 均匀界、`Exclude_n`、`Gap_n`、平衡指针函数、一般剖面反演与线性化半径、增长族精确相图与误差分配、正面定理的显式常数和边界，以及有限批量精确公式。汇总写入 [verification-summary.json](research/amortized-query/verification-summary.json)。

## 仓库结构

- `paper/`：英文论文、Typst 源文件及独立整数复算脚本。
- `reports/`：直和猜想汇总报告与审校记录。
- `research/amortized-query/`：摊销查询的完整证明、反例、正面类和复算脚本。
- `query-relations-boolean.zip`、`query-relations-preprint.zip`：论文与复现材料的便捷压缩包。

## 联系

对论文、证明或复算脚本有任何问题、建议或合作意向，欢迎联系：[bhhh08576@gmail.com](mailto:bhhh08576@gmail.com)。
