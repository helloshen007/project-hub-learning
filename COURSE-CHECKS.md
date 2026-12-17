# Project Hub 教学逐课核验 · 2026-12-17

本表记录课程交付和练习核对情况。三条正式路线的 32 个单元均已编写并在浏览器检查，包含 40 课、32 道数值题、40 道应用题和 10 道变式。研究课沿用原阶段和先修要求。课程交付不代表学生已经掌握。

## 核验口径

- 按前置知识、原理、实例、易错点及项目应用审读。下表列出各课重点，包含手工推演。自动复算范围见[案例测试](./lessons.test.mjs)。未进行独立教师评审或学生学习成效实验。
- 站内正文可直接学习。优先选择中文图解与本地原文，技术细节定位到手册页、源码行或论文小节。35 处公开选读核对了网页或原始文件及对应位置，另有 5 处本地选读需要启用既有资料。分钟数为估计。校园网访问、网站后续变化和阅读器自动定位未保证，可按列出的具体小节查阅。
- [浏览器检查](./live.mjs) 覆盖 390 像素宽度下的学习顺序、逐题展开、研究课自查和单框实践。另已查看卷积、框重叠、消抖、滑动平均四图。外部链接与离线页面分开核查。


## 自学 AI · V3.2

| 单元 | 课次 | 核验重点 | 选读定位与目的 |
|---|---|---|---|
| L01 | 把一句委托改成一次可检验的实验 | 根据收发日志检查哪些结论超出了证据 | [OpenAI Academy · Prompting](https://academy.openai.com/public/clubs/work-users-ynjqu/resources/prompting#:~:text=Simple%20steps%20for%20writing%20a%20good%20prompt) · Simple steps for writing a good prompt · 只看任务、背景和格式三项，检查实验通知哪里缺少可核验条件。 约 5 分钟。 |
| L02 | 从 C 循环过渡到 Python 函数 | 追踪提前返回和空列表分支 | [Python 中文教程 · 控制流](https://docs.python.org/zh-cn/3.13/tutorial/controlflow.html#the-range-function) · §4.3 range() 函数 · 用前几个输出核对为何终点不参与循环。 约 4 分钟。 |
| L03 | 把数据来源与许可范围分别核对 | 分开核对程序和图片的授权 | [Creative Commons · 署名 2.0 中文摘要](https://creativecommons.org/licenses/by/2.0/deed.zh-hans#terms) · “惟须遵守下列条件”中的署名段 · 核实标记为该许可的材料需要保留什么信息。 约 5 分钟。 |
| L04 | 让文件中的每一行都有去向 | 区分空行、零值、非法数字与非有限数 | [Python 中文教程 · 虚拟环境](https://docs.python.org/zh-cn/3.13/tutorial/venv.html#creating-virtual-environments) · §12.2 创建虚拟环境 · 比较创建与启用两件事，先只读 Windows 部分。 约 5 分钟。 |
| L05 | 把改动压缩成可以验证的一条路径 | 运行两组命令行参数，排查入口版本差异 | [Python argparse 中文参考](https://docs.python.org/zh-cn/3.13/library/argparse.html#action) · action 小节 · 对照 store_true 与提前退出型动作，解释选项为何可以不读正文。 约 6 分钟。 |
| L06 | 从一张图推到一个数据集 | 用非正方形图核对坐标与颜色通道 | [NumPy · 数组索引与切片](https://numpy.org/doc/stable/user/quickstart.html#indexing-slicing-and-iterating) · Indexing, slicing and iterating · 只对照二维数组 b 的两轴切片，验证裁剪边界。 约 5 分钟。 |
| L07 | 先算出一个神经元的输出，再看梯度 | 手算参数量，用有限差分核对梯度 | [动手学深度学习 · 自动微分](https://zh.d2l.ai/chapter_preliminaries/autograd.html#计算梯度) · 计算梯度 · 选 PyTorch 示例，依次找出 requires_grad、backward 和 grad 的作用。 约 8 分钟。 |
| L08 | 真正算一次卷积，再理解输出尺寸 | 复算卷积、池化尺寸与偏置，画出步幅 | [动手学深度学习 · 填充与步幅](https://zh.d2l.ai/chapter_convolutional-neural-networks/padding-and-strides.html#步幅) · 步幅 → 步幅卷积 · 看窗口落点图，再核对本课的取整公式。 约 7 分钟。 |
| L09 | 为什么能给输入“加上一点修正” | 验证广播反例与梯度抵消条件 | [Deep Residual Learning for Image Recognition](https://arxiv.org/html/1512.03385v1#S3.SS2) · §3.2 与图 2 · 只对照捷径和相加位置，纸上标出两条分支，保留核心实现给自己。 约 6 分钟。 |
| L10 | 从一次分错，看懂损失到底在量什么 | 比较按样本和按批次平均的差异 | [PyTorch · 优化循环](https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html#optimization-loop) · Optimization Loop · 只读训练和验证的分工，再到 Optimizer 对照三个更新动作。 约 7 分钟。 |
| L11 | 为什么更换分类头能保留已学特征 | 按混淆矩阵复核精确率与召回率 | [动手学深度学习 · 微调](https://zh.d2l.ai/chapter_computer-vision/fine-tuning.html#fig-finetune) · 微调示意图 · 看源模型如何保留特征、替换输出层。只读图和说明，不下载示例权重。 约 5 分钟。 |
| L12 | 沿同一张图做分段对账 | 构造容差通过而首选类别变化的反例 | [PyTorch · 保存和加载模型](https://docs.pytorch.org/tutorials/beginner/basics/saveloadrun_tutorial.html#saving-and-loading-model-weights) · Saving and Loading Model Weights · 只看参数字典加载与 eval，核对推理入口。 约 6 分钟。 |
| L13 | 顺着一次失败的工具调用读源码 | 区分工具退出状态和零用例报告 | [DeepSeek Harness · 中文架构说明](https://github.com/deepseek-ai/deepseek-harness/blob/fcc0ad462172522aaf5c93a7b2e01f6b9f0b0159/docs/architecture.zh.md?plain=1#L85-L139) · 固定提交第 85–139 行 · 对照“轮次流程”和“会话日志”，追一次工具结果如何进入下一轮。 约 9 分钟。 |
| L14 | 先找重复框，再分辨漏检 | 图示交并区域，改变门槛与类别重新判断 | [Ultralytics · 中文检测结果说明](https://docs.ultralytics.com/zh/modes/predict#boxes) · Boxes · 只读框坐标、置信度和类别编号表，对照同一目标的两次输出。 约 5 分钟。 |
| L15 | 手算一次从匹配分到信息汇聚 | 复算归一化权重与掩码影响 | [动手学深度学习 · 注意力评分](https://zh.d2l.ai/chapter_attention/attention-scoring.html#点积注意力) · 点积注意力 · 对照查询与键如何生成分数，先忽略批量和掩码的实现。 约 8 分钟。 |
| L16 | 先搞清楚框在哪个坐标系 | 按留白和缩放反算原图坐标 | [SAM 2 · 图像预测示例](https://github.com/facebookresearch/sam2#image-prediction) · Image prediction · 仓库 README 第 77–98 行，仅读 set_image 到 predict，弄清图像与提示如何分开输入。无需安装。 约 5 分钟。 |
| L17 | 把一段自由回答变成能复查的记录 | 逐项核对数量、温度与重量的可见证据 | [OpenAI · 图像理解的限制](https://developers.openai.com/api/docs/guides/images-vision#limitations) · Limitations · 找到小字与计数的限制，回看哪条断言必须人工核查。 约 4 分钟。 |
| L18 | 先做一张能被反驳的比较表 | 一对一统计重复框、背景框与漏检 | 本地《Flower AI 与视觉模型实验准备报告 V3.2》 · L18 共用图与三路线比较 · 只读三路记录字段，核对图号、任务和失误归因。 约 5 分钟。 |

## 嵌入式 · CT107D

| 单元 | 课次 | 核验重点 | 选读定位与目的 |
|---|---|---|---|
| U0 | 把开发板拆成三个能单独检查的系统 | 按时间顺序检查旧镜像风险 | [STC15F2K60S2 手册](https://stcmicro.com/datasheet/STC15F2K60S2-en.pdf#page=23) · §1.1.4 第 23 页 · 读选型表中的型号列，核对实物完整丝印。 约 4 分钟。 |
| U1 | 理解端口模式，再看为什么读写可能不同 | 主机验证位操作，用异或检查其他位 | [STC15F2K60S2 手册](https://stcmicro.com/datasheet/STC15F2K60S2-en.pdf#page=312) · §4.9 第 312 页 · 看端口驱动模式，疑问时回查第 303 页的寄存器。 约 6 分钟。 |
| U2 | 从按键时序追到段码 | 比较按键确认时刻和段码极性 | [Arduino · Debounce 源码](https://github.com/arduino/arduino-examples/blob/main/examples/02.Digital/Debounce/Debounce.ino#L61-L79) · 第 61–79 行 · 看读数改变如何重置计时，注意示例按高有效判断。不要照抄板级 API。 约 5 分钟。 |
| U3 | 从真实时钟反算寄存器值 | 反算重装值，区分翻转间隔与整周期 | [STC15F2K60S2 手册](https://stcmicro.com/datasheet/STC15F2K60S2-en.pdf#page=442) · §7.2 第 442 页 · 看 T0 模式 0 的重装方式，分频另查第 525 页。 约 7 分钟。 |
| U4 | 把计数窗口和边沿定义放在同一条时间轴上 | 核对计数回绕时的多解和上界 | [STC15F2K60S2 手册](https://stcmicro.com/datasheet/STC15F2K60S2-en.pdf#page=406) · §6.9 第 406 页 · 只查所选外部中断的触发条件，型号支持情况见第 386 页。 约 6 分钟。 |
| U5 | 先用一组突变数据决定滤波窗口 | 比较两种平均窗口的首次达标时刻 | [Arduino · Smoothing 源码](https://github.com/arduino/arduino-examples/blob/main/examples/03.Analog/Smoothing/Smoothing.ino#L43-L60) · 第 43–60 行 · 只看窗口更新、索引回绕与整数除法，比较零初始化的影响。 约 5 分钟。 |
| U6 | 建立一次可以反算的测量 | 核算频率与串口吞吐量 | [STC15F2K60S2 手册](https://stcmicro.com/datasheet/STC15F2K60S2-en.pdf#page=572) · §8.3 第 572 页 · 以 UART1 核对波特率时钟来源，寄存器见第 557 页。 约 7 分钟。 |
| U7 | 让一次测试经得起复测 | 分开核查均值、极差和逐点误差 | [Pro Git 中文版 · 记录每次更新到仓库](https://git-scm.com/book/zh/v2/Git-基础-记录每次更新到仓库#_checking_status) · §2.2 检查当前文件状态 · 看已暂存与工作区的区别，判断交付版本是否对应。 约 5 分钟。 |

## EdgeGuard · 方案 V2.0

| 单元 | 课次 | 核验重点 | 选读定位与目的 |
|---|---|---|---|
| 阶段 0 · 1 | 区分观测、标签和作答条件 | 区分隐藏真值、可答性和碰巧猜对 | 本地方案 §2.1 · 找出证据不足时的研究问题，约 3 分钟。 |
| 阶段 0 · 2 | 检查数据在程序里的真实表示 | 手排通道顺序，对照直接改变形状 | [动手学深度学习 · 数据操作](https://zh.d2l.ai/chapter_preliminaries/ndarray.html#创建张量) · 创建张量 · 找出元素数和形状，先手算再考虑设备。 约 6 分钟。 |
| 阶段 1 · 1 | 用一张相容表理解拒答 | 用三灯编码核对唯一、歧义和冲突 | 本地方案第 5 章 P1-01 · 核对三态定义和输入边界，约 4 分钟。 |
| 阶段 1 · 2 | 为独立程序设计不会同错的测试 | 用漏项和重复同时出现的反例检验覆盖 | [Python 中文文档 · 有限组合](https://docs.python.org/zh-cn/3.13/library/itertools.html#itertools.product) · product 的第一段及示例 · 用两盏灯理解笛卡尔积，即逐位组合。七段实现独立完成。 约 4 分钟。 |
| 阶段 2 · 1 | 把感知错误和判定错误拆开 | 复算逐类指标和宏平均 | [scikit-learn · F1 定义开头的公式和 macro 参数，核对平均方式，约 5 分钟。](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html#sklearn.metrics.f1_score) |
| 阶段 2 · 2 | 用风险与覆盖率选拒答阈值 | 对照两档阈值复核风险和覆盖率 | [Geifman 与 El-Yaniv · 选择性分类](https://arxiv.org/abs/1705.08500) · 摘要 · 找出覆盖率和风险为何要一起看，将实验问题写成自己的话。 约 6 分钟。 |
| 阶段 2 · 3 | 用同输入检验量化与概率校准 | 比较单箱校准误差与 Brier 分数 | [ONNX Runtime · Static quantization，识别校准样本的作用，约 5 分钟。](https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html#static-quantization) |
| 阶段 3 · 1 | 从对象存在性过渡到电子场景问题 | 按裁剪范围核对 USB 接口问题的标签 | [POPE · 视觉语言模型的物体幻觉评测](https://arxiv.org/abs/2305.10355) · 摘要 · 只看如何把物体幻觉转成判断问题，思考哪类丝印错误不能照此评测。 约 6 分钟。 |
| 阶段 3 · 2 | 让错误分类与统计分母一致 | 区分强答、过度拒答与选择风险的分母 | [Google 机器学习速成课 · 召回率与精确率，先弄清哪个集合是分母，约 5 分钟。](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=zh-cn#recall_or_true_positive_rate) |
| 阶段 3 · 3 | 怎样判断两个模型的差异是否稳定 | 计算配对差值，检查能否推广到各类场景 | 本地方案第 5 章阶段 3 实验设计 · 核对固定条件和对照组，约 5 分钟。 |
| 阶段 4 · 1 | 给手册中的每个数补齐上下文 | 对照温度与典型值，核对单位换算 | 本地方案第 5 章阶段 4 开发任务 · 核对证据字段，约 5 分钟。 |
| 阶段 4 · 2 | 区分没找到、找错和引用错误 | 比较逐题平均与合并召回 | [Lewis 等 · 检索增强生成](https://arxiv.org/abs/2005.11401) · 摘要 · 看检索怎样为生成补充材料，列出仍需本项目独立核验的字段。 约 6 分钟。 |
| 阶段 5 · 1 | 决定什么工作应该搬上设备 | 按进程峰值核算内存限制 | [ONNX Runtime · 量化原理](https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html#quantization-overview) · Quantization overview · 对照整数表示和浮点值之间的关系，核对为什么不能只看模型体积。 约 7 分钟。 |
| 阶段 5 · 2 | 从一组耗时给出有条件的部署建议 | 核查分位数、三重约束与能耗证据 | [NumPy · percentile 的 method 参数，查 inverted_cdf 与默认 linear 的区别，约 5 分钟。](https://numpy.org/doc/stable/reference/generated/numpy.percentile.html#numpy.percentile) |

## 实测边界

- Python 12 段通过语法编译，其中 L02 两段、L04、L05 和 L17 共 5 段实际运行并核对输出。当前测试解释器缺少所需第三方库，L06、L07、L08、L10、L11、L12、L14 仅做语法和原理检查。未安装依赖或训练模型。L05 可按需核对 [MIT](https://opensource.org/license/mit)、[Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)、[GPLv3](https://www.gnu.org/licenses/gpl-3.0.html) 和 [AGPLv3](https://www.gnu.org/licenses/agpl-3.0.html) 原文。
- U1 位运算示例用主机 GCC 编译运行。未编译 C51 工程、烧录或实板测量。
- EdgeGuard 只验证教学样例，未执行独立研究任务、真实模型评测或设备部署。

