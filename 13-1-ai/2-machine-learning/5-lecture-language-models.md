class: middle, center



# 对话人工智能

陈一帅

[yschen@bjtu.edu.cn](mailto:yschen@bjtu.edu.cn)

北京交通大学网络智能实验室

.footnote[铁路综合视频监控维护管理培训班]

---
# 内容
- .red[语言模型]
- 对话人工智能
- 大语言模型的神奇特性
- 各种应用
---
class: middle, center
# 语言模型

预测下一个单词

火车就要 ___
---
# 智能输入法

语言模型的一种应用

.center[.width-90[![](img/5-3/input.png)]]
???
自动邮件回复

.center[.width-80[![](img/5-3/autoreply.png)]]
---
# 理论基础：概率语言模型

香农的研究

.center[.width-100[![](img/5-3/shannonpaper.png)]]
---
# 香农
信息论、人工智能创始人

.center[.width-60[![](img/5-3/shannon.png)]]
---
# 理论基础：马尔可夫性

给定现在状态及所有过去状态，未来状态仅依赖于当前状态

.center[.width-50[![](img/5-3/markov.png)]]
---
# 概率语言模型的效果

Fred Jelinek：“每次我解雇一名语言学家，语音识别器的性能都会提高”！

.center[.width-40[![](img/5-3/jelink.png)]]
---
# 性能

预测越来越准

Perplexity：模型误差

.center[.width-100[![](img/5-3/perplexity.png)]]
---
# 应用

统计方法，应用于语音识别

.center[.width-100[![](img/5-3/speechreg.png)]]
---
# 神经元概率语言模型

Yoshua Bengio：图灵奖获得者

.center[.width-100[![](img/5-3/neurallm.png)]]
---
# 两种模型结构

RNN vs. Transformer

.center[.width-110[![](img/5-3/rnnvstransformer.png)]]
---
# Transfomer 语言模型

采用注意力掩码，实现向后预测

.center[.width-80[![](img/5-7/causal-attention.png)]]
---
# 注意力掩码的原理

最初的 Attention

.center[.width-60[![](img/5-3/attention-orig.png)]]
---
# 注意力掩码的原理

Mask

.center[.width-60[![](img/5-3/attention-mask.png)]]
---
# 注意力掩码的原理

Masked Attention

.center[.width-60[![](img/5-3/attention-masked.png)]]
---
# 注意力掩码的原理

Softmax

.center[.width-60[![](img/5-3/attention-softmax.png)]]
---
# Transformer 编解码模式

.center[.width-110[![](img/5-3/transformer2.png)]]
---
# 内容
- 语言模型
- .red[对话人工智能]
- 大语言模型的神奇特性
- 各种应用
---
class: middle, center
# 对话人工智能

## 把语言模型的输出和人类的希望对齐
---
# 对齐

.center[.width-100[![](img/5-3/align.png)]]
---
# 对齐方法 I：指令调优

利用对话示例，训练模型

.center[.width-100[![](img/5-3/instruct-finetune.png)]]
---
# 对齐方法 II：RLHF

人类反馈的增强学习

人类对模型的输出进行评价，然后利用这个评价，调整模型

.center[.width-80[![](img/5-3/rlhf.png)]]
---
# 对齐方法 III：DPO

直接比较优化（Direct Preference Optimization）

一种比 RHLF 更直接的模型优化方法

.center[.width-80[![](img/5-3/dpo.png)]]
---
# AI 反馈优化

人类反馈费时费力，可以利用现有的 AI 模型提供反馈

.center[.width-110[![](img/5-3/aifeedback.png)]]
---
# 内容
- 语言模型
- 对话人工智能
- .red[大语言模型的神奇特性]
- 各种应用
---
class: middle, center
# 大语言模型的神奇特性
## 涌现
---
# 深度学习模型的尺度

层数越多，模型越大，性能越好

.center[.width-80[![](img/5-3/more-layer.png)]]
---
# 模型大小逐年增长

.center[.width-100[![](img/5-3/size.png)]]

---
# 模型规模和计算量

层数、维数、参数数目、计算量

.center[.width-80[![](img/5-3/size2.png)]]
---
# 涌现

当模型规模足够大，其输出的结果，看起来智能了

.center[.width-70[![](img/5-3/scale1.png)]]
---
# 涌现理论

模型足够大时，模型变得不同

.center[.width-80[![](img/5-3/moreisdifferent.png)]]
---
# 涌现

- 物理系统足够复杂时，其行为超出其微观部分遵守的定律的描述
- 这是尺度变化时出现的新效应
- 每个复杂程度都会出现新的属性。
- 例：
  - 分子：较大尺度的分子会出现一种奇特的不对称性
  - 虽然化学受物理定律的约束，但我们不能从物理知识中推断出化学
---
# Anderson 老师

提出涌现的概念

.center[.width-60[![](img/5-3/anderson.png)]]
---
# 模型规模和性能的关系

实验发现：
- 小模型不能从额外计算中获益，很早进入平台期
- 大模型初训练速度慢，​​随着计算量增加，性能改善

.center[.width-60[![](img/5-3/scale2.png)]]
---
# LLM 发展

最近一年来的大发展

.center[.width-80[![](img/5-3/llm-tree.png)]]
---
# 内容
- 语言模型
- 对话人工智能
- 大语言模型的神奇特性
- .red[应用方法]

---
# 大语言模型的基本提示方法

1. 任务描述
  - 将中文翻译成法语：
2. 示例
  - 海獭 => loutre de mer
  - 薄荷 => menthe poivrée
3. 输入
  - 火车 =>
---
# 思维链提示方法

给出示例的推理过程

.center[.width-100[![](img/5-3/cot.png)]]
---
# 提示词工程

现代人应该掌握的基本技能

.center[.width-60[![](img/5-3/prompt-eng.png)]]

---
# 检索增强

利用本地知识库，首先检索和问题相关的内容，然后把这些内容和问题一起，送入大模型，请大模型基于这些内容，进行回答

.center[.width-80[![](img/5-3/rag.png)]]

---
# 大模型训练方法

需要较多的数据和训练硬件

预训练和调优

.center[.width-100[![](img/5-3/pretain-tune.png)]]

---
# 附加调优方法

在已经训练好的大模型的基础上，进行进一步调优

.center[.width-100[![](img/5-3/peft.png)]]