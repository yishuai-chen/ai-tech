# 把注意力一层一层堆起来：Transformer 怎样成为大模型的基础

## 一、前面学过的几种结构，在 Transformer 里汇合起来

**Transformer 并不是凭空出现的一种完全陌生的网络，它把前面已经认识的注意力机制、前馈神经网络和残差连接重新组合到了一起。**

前面几章，我们已经分别认识了：

前馈神经网络。

循环神经网络。

LSTM。

残差连接。

Attention。

Self-Attention。

这些名字看起来越来越多。

但是到了 Transformer，

前面的知识开始真正汇合。

讲稿中特别强调：

Transformer 的基本模块里：

既有：

**注意力机制。**

也有：

**前馈神经网络。**

同时还加入：

**残差连接。**

所以，学习 Transformer 的第一步不是：

重新从零开始。

而是问：

**我们已经认识的这些零件，是怎样被装到一起的？**

---

# 二、Transformer 这个名字，就是“变形金刚”的英文

**Transformer 这个词在英文里也可以指“变形金刚”，但在这里它指的是一种深度神经网络结构。**

这个名字：

很好记。

但是：

真正重要的并不是名称。

而是：

模型怎样处理信息。

详细稿从：

**Self-Attention**

继续向前。

基于自注意力机制：

构造出更完整的网络模块。

然后：

把模块重复堆叠。

最后：

形成 Transformer。

---

# 三、先从完整结构看 Transformer

**经典 Transformer 可以分成编码器和解码器两大部分。**

详细稿给出了完整结构。

![](../img/5-7/transformer.jpg)

左边：

是：

**Encoder。**

也就是：

编码器。

右边：

是：

**Decoder。**

也就是：

解码器。

编码器接收：

输入序列。

逐层处理以后：

形成一组上下文表示。

解码器则利用：

编码器的信息

和：

已经生成的目标序列，

继续生成：

后面的输出。

所以，可以先把整个 Transformer 压缩成：

$$
\boxed{
\text{输入}
\rightarrow
\text{编码器}
\rightarrow
\text{内部表示}
\rightarrow
\text{解码器}
\rightarrow
\text{输出}
}
$$

---

# 四、但不要一开始就背整张图

**完整 Transformer 结构图看起来很复杂，最好的学习方法，是先拆开其中一个基本模块。**

如果一开始就看：

整张图，

会看到：

很多箭头。

很多 Add。

很多 Norm。

很多 Attention。

还有：

Feed Forward。

很容易失去主线。

我们可以先问：

一个编码器模块里到底有什么？

详细稿把最重要的结构归纳成：

第一：

**多头注意力。**

第二：

**前馈神经网络。**

第三：

**残差连接。**

然后：

再加上：

Layer Normalization。

一个基本模块就逐渐清楚了。

---

# 五、Transformer 的第一个核心：Self-Attention

**Self-Attention 负责让序列中的每一个 Token 直接寻找与自己相关的其他 Token。**

上一章我们已经学过：

Query。

Key。

Value。

当前 Token：

产生 Query。

其他 Token：

产生 Key 和 Value。

Query 与 Key：

计算相关性。

然后：

通过 Softmax

得到：

注意力权重。

最后：

利用这些权重：

对 Value 加权求和。

所以：

Self-Attention 的核心仍然是：

$$
\boxed{
\text{当前 Token}
\rightarrow
\text{寻找相关 Token}
\rightarrow
\text{汇总相关信息}
}
$$

Transformer 就是把这套机制放到了网络的核心位置。

---

# 六、但 Transformer 不只有一个注意力头

**Transformer 会同时使用多组注意力计算，让同一个 Token 可以从不同表示空间寻找关系，这就是多头注意力。**

详细稿给出了编码器模块。

![](../img/5-5/attention.png)

其中最重要的一个名字是：

**Multi-Head Attention。**

中文：

**多头注意力。**

可以先把一个注意力头理解成：

一种：

“观察关系的方法”。

如果只有一个头：

模型只进行一组 Query、Key、Value 关系计算。

多头注意力则：

同时使用多组。

---

# 七、为什么需要多个“头”

**一个 Token 与其他 Token 之间可能存在多种不同关系，因此可以同时从多个表示角度建立注意力。**

详细稿用了一个和 CNN 很相似的教学类比。

CNN 中：

一层可以有：

多个卷积核。

不同卷积核：

提取不同局部模式。

Transformer 中：

则可以有：

多个 Attention Head。

让一个 Token：

同时建立：

多组注意力关系。

可以先把它理解成：

$$
\boxed{
\text{一个 Token}
\rightarrow
\text{多种“看上下文”的方式}
}
$$

然后：

再把这些结果综合起来。

---

# 八、多头注意力与 CNN 多通道的类比

**多头注意力和 CNN 的多个卷积核不是同一种运算，但它们都体现了“同时学习多组不同表示”的思想。**

CNN 中：

多个卷积核。

产生：

多个 Channel。

不同卷积核：

可以寻找不同局部模式。

Multi-Head Attention 中：

多个头：

分别计算自己的：

Query。

Key。

Value。

注意力关系。

然后：

把多个头的结果组合。

所以：

这个类比帮助我们理解：

为什么：

只用一种关系

可能还不够。

---

# 九、注意力以后，还要继续处理信息

**Self-Attention 负责汇总上下文关系，而 Transformer 随后还会使用前馈神经网络继续加工每个位置的表示。**

这就是：

**Feed-Forward Network。**

简称：

**FFN。**

前馈网络我们很早就见过。

输入进去。

经过：

线性变换。

非线性激活。

再进行：

新的变换。

所以：

一个 Transformer Block 并不是：

只做 Attention。

而是：

$$
\boxed{
\text{Attention}
\rightarrow
\text{FFN}
}
$$

先：

寻找和整合相关信息。

再：

对每个位置的表示进一步加工。

---

# 十、为什么还需要 FFN

**Attention 主要负责位置之间的信息交互，FFN 则进一步提供逐位置的非线性变换能力。**

如果只做：

注意力加权。

网络的表达方式还不够完整。

所以：

Transformer 在 Attention 之后加入：

前馈神经网络。

FFN 中使用：

非线性激活。

于是：

模型不只是：

把其他 Token 的信息加权搬过来。

还可以：

进一步重新变换这些信息。

从教学直觉上可以记成：

$$
\boxed{
\text{Attention：和别人交换信息}
}
$$

$$
\boxed{
\text{FFN：再加工自己的信息}
}
$$

---

# 十一、Transformer 又用到了残差连接

**在注意力和前馈神经网络的外面，Transformer 加入残差连接，让原来的信息拥有较直接的传播路径。**

残差连接我们已经学过。

输入为：

$$
x
$$

模块学到：

$$
F(x)
$$

最后：

$$
x+F(x)
$$

所以：

网络并不是要求中间模块：

重新生成全部信息。

原来的输入：

仍然可以继续向后传。

在 Transformer 中：

Attention 周围有：

Residual Connection。

FFN 周围：

同样也有。

---

# 十二、残差连接让一个 Block 更像“在已有信息上继续修改”

**残差结构可以帮助我们把每一层理解成“在现有表示上增加新的变化”，而不是每一层都重新造一个表示。**

一个 Token 的表示：

已经包含一些信息。

Attention：

加入上下文。

FFN：

继续处理。

Residual：

又让旧信息直接保留。

所以，每经过一层：

更像：

在原表示上不断：

补充。

修正。

更新。

这也是深层网络中非常有用的一种信息流动方式。

---

# 十三、一个 Transformer Block 就这样形成了

**多头注意力、前馈神经网络、残差连接，再配合归一化，就组成了一个可以反复堆叠的基本 Transformer 模块。**

可以先写成：

$$
\boxed{
\text{Multi-Head Attention}
+
\text{FFN}
+
\text{Residual Connection}
+
\text{Normalization}
}
$$

这就是：

一个基本 Block。

然后：

最关键的一步来了：

**堆。**

---

# 十四、Transformer 的“深”，来自 Block 的反复堆叠

**一个模块处理一次信息，而很多模块首尾相接，就形成了一个深层 Transformer。**

第一块：

处理输入。

然后：

送进第二块。

再进入：

第三块。

第四块。

……

所以：

$$
\boxed{
B_1
\rightarrow
B_2
\rightarrow
B_3
\rightarrow
\cdots
\rightarrow
B_N
}
$$

这和前面所有深度学习网络一样：

深度来自：

多层计算不断组合。

---

# 十五、编码器就是很多这样的模块叠起来

**Transformer 编码器可以理解成多个编码器 Block 的连续堆叠。**

输入 Token：

首先进入：

第一层。

经过：

Self-Attention。

FFN。

残差连接。

归一化。

再进入：

下一层。

经过很多层以后：

每个 Token 的表示已经结合了：

大量上下文关系。

因此：

编码器最终输出的是：

一组经过上下文加工后的表示。

---

# 十六、解码器为什么比编码器多一点结构

**解码器不仅要处理已经生成的目标序列，还需要读取编码器产生的信息，因此它比编码器多了跨注意力。**

详细稿把解码器拆成三类核心计算：

第一：

Masked Self-Attention。

第二：

Cross-Attention。

第三：

Feed-Forward Network。

所以：

解码器并不是：

简单复制编码器。

它还要解决：

**生成时不能偷看未来**

以及：

**怎样读取输入序列**

两个问题。

---

# 十七、生成时为什么不能看到后面的词

**当模型正在生成当前 Token 时，未来的 Token 还没有产生，因此模型不能利用这些未来信息。**

例如：

现在正在生成：

第5个词。

第6个词。

第7个词。

此时：

还不存在。

如果训练时让模型直接看到：

后面的正确答案，

它就相当于：

提前偷看。

所以：

解码器中的 Self-Attention

需要加一个限制。

这就是：

**Masked Attention。**

---

# 十八、Masked Attention：只能看自己和前面

**因果 Mask 会阻止当前位置关注未来位置，使生成过程保持从前到后的顺序。**

详细稿给出了示意。

![](../img/5-7/causal-attention.png)

普通 Attention：

可以看：

前面。

后面。

甚至：

所有位置。

Masked Attention 中：

当前 Token：

可以注意：

自己。

以及：

前面的 Token。

但不能注意：

后面的 Token。

所以：

$$
\boxed{
\text{现在}
\rightarrow
\text{只能利用已经出现的信息}
}
$$

---

# 十九、Mask 在数学上怎样实现

**Mask 的基本思想，是在 Softmax 之前把不允许关注的位置压到一个极小的分数。**

例如：

当前 Query 是：

位置 $i$。

如果某个 Key：

来自未来位置，

就把这个注意力分数：

设成：

非常小的值。

详细稿把它写成：

$$
-\infty
$$

这样：

经过 Softmax 以后，

这个位置的权重：

接近0。

于是：

未来 Token：

实际上就不会参与当前输出。

---

# 二十、为什么这种 Mask 也叫 Causal Attention

**它保证当前位置只依赖自己和过去，使生成遵循“前因后果”的方向。**

第1个词：

不能看后面。

第2个词：

可以看第1个。

第3个词：

可以看前两个。

依次类推。

于是：

信息具有明确的：

时间方向。

因此：

这种 Masked Self-Attention

也常被称为：

**Causal Attention。**

---

# 二十一、解码器还要看编码器：Cross-Attention

**解码器生成输出时，不仅要参考自己已经生成的内容，还要从编码器表示中取回与当前输出相关的信息。**

这就是：

**Cross-Attention。**

中文可以叫：

**跨注意力。**

它和 Self-Attention 最重要的区别是：

Query。

Key。

Value。

并不全部来自：

同一个序列。

---

# 二十二、Cross-Attention 中谁提供 Q、K、V

**解码器当前状态提供 Query，而编码器输出提供 Key 和 Value。**

也就是：

$$
Q
\leftarrow
\text{Decoder}
$$

而：

$$
K,V
\leftarrow
\text{Encoder}
$$

于是：

解码器可以问：

**“根据我现在准备生成的内容，输入序列里哪些地方最值得看？”**

这与上一章翻译中的 Attention：

正好连起来。

---

# 二十三、因此解码器可以看成两次“找信息”

**解码器先从已经生成的输出中寻找上下文，再从编码器输入中寻找相关信息。**

第一步：

Masked Self-Attention。

问：

我前面已经生成了什么？

---

第二步：

Cross-Attention。

问：

输入序列里什么和当前生成最相关？

---

然后：

进入：

FFN。

继续处理。

所以：

一个解码器 Block

的逻辑其实非常自然。

---

# 二十四、自注意力还有一个问题：它本身不知道词的先后顺序

**如果只根据 Token 内容计算注意力，模型还需要额外获得“第几个 Token”这样的位置信息。**

一句话：

“人追狗”

和：

“狗追人”

包含：

相似的 Token。

但是：

顺序不同。

意思也不同。

所以：

语言模型不能只知道：

有哪些词。

还要知道：

它们的顺序。

于是：

Transformer 需要：

**位置编码。**

---

# 二十五、为什么不能只靠 Self-Attention 自己知道顺序

**Self-Attention 主要依据输入表示之间的关系进行计算，如果不加入额外位置信息，序列顺序就缺少明确表示。**

所以：

每个 Token 除了：

词本身的表示，

还要加入：

**我在第几个位置**

的信息。

这样：

模型才有机会区分：

第1个词。

第2个词。

第10个词。

以及：

它们之间的位置关系。

---

# 二十六、经典方法：正弦和余弦位置编码

**经典 Transformer 使用不同频率的正弦和余弦函数，为每一个位置产生一个确定的位置向量。**

详细稿给出了公式：

$$
PE_{(pos,2i)}
=
\sin
\left(
\frac{pos}
{10000^{2i/d_{\text{model}}}}
\right)
$$

以及：

$$
PE_{(pos,2i+1)}
=
\cos
\left(
\frac{pos}
{10000^{2i/d_{\text{model}}}}
\right)
$$

其中：

$pos$：

表示：

Token 的位置。

$i$：

表示：

向量维度。

$d_{\text{model}}$：

是模型表示维度。

---

# 二十七、为什么要使用不同频率

**不同维度使用不同周期的正弦和余弦，使一个位置同时获得多种尺度的位置信息。**

有些维度：

变化得快。

有些维度：

变化得慢。

因此：

一个位置不是：

只用一个数字编码。

而是：

得到一组不同频率的：

sin。

cos。

组合起来：

形成位置表示。

可以把它理解成：

**用很多不同尺度的“时钟”一起表示当前位置。**

---

# 二十八、位置编码真正要解决的是“谁在前、谁在后”

**位置编码把序列顺序信息注入 Token 表示，使模型能够利用位置信息理解序列结构。**

Token 的语义表示告诉模型：

**我是什么。**

位置编码则补充：

**我在哪里。**

于是：

模型获得的输入更像：

$$
\boxed{
\text{Token 内容}
+
\text{Token 位置}
}
$$

两者共同进入：

Transformer。

---

# 二十九、另一种位置表示：RoPE

**详细稿还介绍了一种常见的旋转位置编码 RoPE，它通过与位置相关的旋转，把位置信息注入向量表示。**

RoPE：

全称：

**Rotary Position Embedding。**

详细稿给出了示意。

![](../img/5-7/rope.png)

这个方法最有意思的地方在于：

它把：

位置

转换成：

旋转角度。

然后：

用旋转矩阵

改变向量表示。

---

# 三十、先回忆二维平面中的旋转

**一个二维向量乘以旋转矩阵以后，会在平面中转过一定角度。**

旋转矩阵可以写成：

$$
R(\theta)
=
\begin{bmatrix}
\cos\theta & -\sin\theta\\\\
\sin\theta & \cos\theta
\end{bmatrix}
$$

如果：

原向量是：

$$
x
$$

那么：

$$
x'
=
R(\theta)x
$$

就得到：

旋转后的向量。

---

# 三十一、RoPE 把位置变成旋转角度

**RoPE 的直觉，是让不同位置对应不同旋转角度，因此位置不同的 Token 会得到不同的旋转后表示。**

详细稿写成：

$$
\theta_{pos}
=
\frac{pos}
{10000^{2i/d}}
$$

然后：

$$
x_{pos}
=
R(\theta_{pos})x
$$

所以：

位置：

决定旋转角度。

旋转角度：

改变 Token 向量。

于是：

位置信息被融合进：

向量表示。

---

# 三十二、RoPE 为什么叫“旋转位置编码”

**它不是简单把一个位置向量加到 Token 上，而是通过旋转变换把位置关系体现在向量中。**

所以：

它的名字非常直观：

Rotary：

旋转。

Position：

位置。

Embedding：

表示。

从教学上可以先记：

**位置不同 → 旋转角度不同 → Token 表示也随位置发生变化。**

---

# 三十三、Transformer 还有一个重要部件：Layer Normalization

**深层 Transformer 还会使用 Layer Normalization，使每层表示在训练过程中保持更稳定的数值尺度。**

Layer Normalization：

简称：

**LayerNorm。**

详细稿给出的基本思想是：

对：

一个向量内部的特征维度

进行归一化。

设输入：

$$
x=(x_1,x_2,\ldots,x_d)
$$

首先计算均值：

$$
\mu
=
\frac1d
\sum_{i=1}^{d}x_i
$$

---

# 三十四、再计算方差

**LayerNorm 根据同一个样本向量内部的各个特征计算方差。**

$$
\sigma^2
=
\frac1d
\sum_{i=1}^{d}
(x_i-\mu)^2
$$

然后：

进行归一化：

$$
\hat{x}_i
=
\frac{x_i-\mu}
{\sqrt{\sigma^2+\epsilon}}
$$

其中：

$$
\epsilon
$$

是一个很小的数，

避免：

分母为0。

---

# 三十五、归一化以后还要重新学习尺度

**LayerNorm 同样保留可学习的缩放和平移参数，使网络可以重新调整归一化后的表示。**

最终：

$$
y_i
=
\gamma\hat{x}_i+\beta
$$

其中：

$$
\gamma
$$

和：

$$
\beta
$$

都是：

可训练参数。

所以：

LayerNorm 不是：

简单强行把所有表示固定。

它仍然允许：

网络自己学习：

最合适的尺度。

---

# 三十六、为什么 Transformer 更常看到 LayerNorm

**序列模型中不同样本的长度可能不同，而 LayerNorm 的计算不需要依赖同一批次中其他样本的统计量。**

详细稿把 LayerNorm

和：

Batch Normalization

进行了比较。

在序列模型中：

句子长度不同。

训练方式不同。

因此：

Transformer 通常采用：

LayerNorm。

从教学上可以先记：

BatchNorm：

更多依赖：

Batch 统计。

LayerNorm：

更多围绕：

单个样本内部特征。

---

# 三十七、现在可以重新拼出一个完整 Transformer Block

**学完这些零件以后，一个 Transformer Block 已经可以被我们完整拆解。**

进入一个编码器 Block：

第一：

Multi-Head Self-Attention。

然后：

Residual。

LayerNorm。

接着：

FFN。

再：

Residual。

LayerNorm。

然后：

进入下一层。

所以：

复杂结构开始变成：

一组反复出现的简单部件。

---

# 三十八、为什么 Transformer 特别适合长距离关系

**Self-Attention 让相距很远的 Token 可以直接计算相关性，不需要像循环网络那样必须沿中间时间步逐级传递信息。**

RNN 中：

第1个 Token 的信息

如果要影响：

第100个 Token，

往往需要：

经过很多时间步。

Self-Attention 中：

第100个 Token：

可以直接：

和第1个 Token

计算注意力。

所以：

两个 Token：

虽然在序列里离得远，

仍然可以：

直接建立关系。

这就是 Transformer 处理：

长范围上下文

时很重要的优势之一。

---

# 三十九、为什么 Transformer 比 RNN 更容易并行

**训练时，一个序列中许多 Token 的注意力计算可以同时进行，而 RNN 的隐藏状态更新天然具有较强的前后依赖。**

RNN：

要先算：

$h_1$。

才能算：

$h_2$。

然后：

$h_3$。

存在明显的：

顺序关系。

Self-Attention：

同一层中的多个位置：

可以并行进行：

Query。

Key。

Value。

以及：

矩阵计算。

所以：

Transformer 特别适合：

大规模并行计算硬件。

---

# 四十、这为什么和 GPU 特别合拍

**Transformer 中大量计算最终可以组织成矩阵运算，而 GPU 正擅长大规模并行的数值计算。**

前面 CNN 章我们已经看到：

GPU：

非常擅长：

大量并行乘法和加法。

Transformer：

同样需要：

大量矩阵计算。

所以：

大数据。

大模型。

GPU。

Transformer。

这些技术逐渐结合到了一起。

---

# 四十一、Transformer 为什么可以堆得很深

**残差连接、归一化以及模块化结构，使 Transformer 可以把大量 Block 连续堆叠成深层网络。**

一个 Block：

并不需要承担全部工作。

第一层：

形成一些关系。

第二层：

继续加工。

第三层：

继续。

越来越深以后：

Token 表示不断：

变化。

组合。

加入上下文。

形成：

更加复杂的内部表示。

因此：

Transformer 非常自然地延续了：

深度学习的：

“多层表示学习”思想。

---

# 四十二、Transformer 的优势可以先归纳成三点

**从这一章的结构出发，可以先理解 Transformer 为什么会迅速成为重要的序列模型。**

第一：

### 可以直接建立远距离关系

Self-Attention：

让位置之间：

直接交流。

---

第二：

### 容易进行并行计算

相比逐时间步更新的 RNN：

矩阵化程度更高。

---

第三：

### 可以反复堆叠

Attention。

FFN。

Residual。

Normalization。

形成：

稳定的模块。

然后：

不断堆深。

---

# 四十三、但 Transformer 也不是没有代价

**标准 Self-Attention 需要计算大量 Token 两两之间的关系，因此序列变长以后，计算和存储开销都会迅速增加。**

假设序列长度是：

$$
n
$$

每一个 Token：

都可能需要和：

其他 Token

计算关系。

所以：

注意力矩阵大约包含：

$$
n\times n
$$

个关系。

因此：

标准注意力在序列长度维度上的计算和内存开销通常具有：

$$
O(n^2)
$$

这一量级。

---

# 四十四、序列越长，这个问题越明显

**当 Token 数量增加时，需要计算的注意力关系数量增长得更快。**

例如：

序列长度变成：

原来的2倍。

注意力矩阵的元素数量：

大约变成：

4倍。

所以：

Transformer 虽然擅长建立：

长距离关系，

但：

处理非常长的序列

也会带来：

计算成本问题。

这也是详细稿中特别提醒的：

Transformer 的一个不足。

---

# 四十五、Transformer 同样需要大量数据和计算

**复杂模型拥有大量可学习参数，要获得好的能力，通常需要较大的训练数据和计算资源支持。**

前面几章已经不断看到：

数据。

算力。

模型。

三者一起影响：

深度学习能力。

Transformer：

同样如此。

模型变深。

参数变多。

训练数据增大。

计算需求：

也随之提高。

所以：

大模型的发展

并不只是：

某一个网络公式突然变好了。

还需要：

数据和计算基础设施。

---

# 四十六、从 Transformer 到今天的大模型

**Transformer 已经成为今天许多语言和多模态大模型的重要基础结构。**

讲稿特别提到了：

ChatGPT。

腾讯元宝。

以及：

各种视频模型。

对于普通用户：

看到的是：

一个对话框。

输入一句话。

系统回答。

但是：

在模型内部，

可以看到：

Token。

Attention。

FFN。

Residual。

Normalization。

许多 Block。

大量参数。

这些计算结构：

共同形成：

大模型能力。

---

# 四十七、理解大模型时，不要把 Transformer 等同于一个固定形状

**Transformer 提供的是一套基本设计思想，而不同大型模型可以选择不同方式组织编码器、解码器和注意力模块。**

这一章首先学习的是：

经典 Transformer：

Encoder。

Decoder。

但是：

真正进入各种应用以后，

模型可以：

采用不同组合方式。

所以：

最值得学习的不是：

把一张结构图当成唯一答案。

而是理解：

里面最核心的模块：

Attention。

FFN。

Residual。

Normalization。

以及：

位置表示。

---

# 四十八、“大模型”仍然是很多小模块组成的深网络

**一个大模型并不是一个突然出现的超级神经元，而是大量可训练模块经过多层组合形成的网络。**

最开始：

一个人工神经元。

然后：

前馈网络。

再：

CNN。

RNN。

LSTM。

Attention。

Self-Attention。

现在：

Transformer。

每一次进步：

都在改变：

信息如何流动。

如何组合。

如何保留。

如何选择。

最后：

这些基本操作

被不断放大。

堆叠。

训练。

于是：

形成：

大模型。

---

# 四十九、从 Attention 到 Transformer，可以形成一条完整路线

**Transformer 的核心并不是“突然换了一种 AI”，而是把 Attention 进一步工程化、模块化、深层化。**

上一章：

Attention 回答：

**现在应该重点看谁？**

Self-Attention：

回答：

**序列中的每个 Token 应该向谁取信息？**

Transformer：

进一步问：

**怎样把这种信息交互组织成一个可以反复堆叠的深层网络？**

答案就是：

加入：

Multi-Head Attention。

FFN。

Residual。

LayerNorm。

位置编码。

Masked Attention。

Cross-Attention。

然后：

堆叠。

---

# 五十、以后看到一个 Transformer，可以先问八个问题

**不必先看它有多少亿参数，可以先从结构检查它是怎样组织信息的。**

### 第一，Token 怎样建立关系？

Self-Attention？

---

### 第二，有几个 Attention Head？

如何形成：

Multi-Head Attention？

---

### 第三，Attention 后怎样处理？

有没有：

FFN？

---

### 第四，原来的信息怎样保留？

有没有：

Residual Connection？

---

### 第五，模型怎样稳定深层训练？

用了：

LayerNorm？

---

### 第六，序列顺序怎样表示？

Sin/Cos？

RoPE？

还是其他位置方法？

---

### 第七，生成时怎样防止偷看未来？

有没有：

Causal Mask？

---

### 第八，不同序列之间怎样交换信息？

有没有：

Cross-Attention？

把这八个问题问清楚：

一个 Transformer 的核心结构

通常就已经可以理解。

---

# 五十一、从编码器重新理解 Transformer

**编码器真正做的事情，是让每个输入 Token 不断吸收上下文，并在多层 Block 中形成越来越丰富的表示。**

输入：

先得到：

Token 表示。

加入：

位置信息。

然后：

Self-Attention。

与其他 Token：

交换信息。

FFN：

进一步处理。

Residual：

保留旧信息。

LayerNorm：

稳定数值。

再：

下一层。

所以：

编码器就是：

一次一次：

**重写 Token 的表示。**

---

# 五十二、从解码器重新理解 Transformer

**解码器真正做的事情，是在“不能看未来”的条件下，一边利用已经生成的内容，一边读取编码器信息，逐步生成输出。**

它首先：

Masked Self-Attention。

只看：

自己和过去。

然后：

Cross-Attention。

读取：

编码器结果。

接下来：

FFN。

继续处理。

最后：

输出：

下一个 Token。

然后：

这个 Token

又成为下一步：

已经生成的历史。

如此：

不断向后生成。

---

# 五十三、从位置编码重新理解语言为什么不是“词袋”

**语言不仅由“有哪些词”决定，也由这些词出现的顺序决定。**

例如：

“人追狗”

和：

“狗追人”。

词：

几乎一样。

但是：

意思不同。

所以：

如果模型只有：

Token 内容，

没有：

位置，

就缺少：

序列结构。

位置编码的意义就在于：

让模型知道：

**不仅是谁，还要知道在哪里。**

---

# 五十四、从 Mask 重新理解“生成”

**语言生成不是一次把整句话同时知道，而是在每一步只利用已经出现的内容预测后面。**

所以：

Masked Attention

不是：

一个随便增加的技巧。

它对应：

生成问题本身的逻辑。

当前：

不能用：

未来正确答案。

所以：

Mask。

这也是为什么：

理解模型结构时，

最好始终问：

**这个设计是在解决什么实际问题？**

---

# 五十五、从 LayerNorm 重新理解“深”

**网络变深以后，不只是“多堆几层”这么简单，还需要让每一层的数值和优化过程保持可训练。**

Residual：

帮助信息直接传播。

LayerNorm：

帮助保持：

表示的数值尺度

更容易控制。

于是：

Transformer 才能：

不断叠加：

很多 Block。

所以：

大模型的“深”

背后还需要：

大量帮助训练稳定的设计。

---

# 五十六、Transformer 为什么改变了序列建模思路

**RNN 把序列理解成“一步一步往后走”，而 Transformer 更强调“一层里直接建立许多位置之间的关系”。**

RNN：

$$
1
\rightarrow
2
\rightarrow
3
\rightarrow
4
$$

Transformer：

在同一层里：

1 可以看 4。

4 可以看 1。

2 可以看 7。

只要：

Attention 认为：

有关系。

于是：

模型从：

**沿着序列传信息**

进一步走向：

**直接构建序列内部的关系网络。**

这是理解 Transformer 最深的一条直觉之一。

---

# 五十七、为什么 Transformer 这么适合今天的计算硬件

**Transformer 把大量序列计算转化成可以并行执行的矩阵运算，这与现代 GPU 等硬件的能力非常契合。**

前面的 RNN：

时间步依赖比较明显。

Transformer：

大量 Token：

可以同时进入：

矩阵计算。

所以：

当：

数据越来越多。

GPU 越来越强。

计算集群越来越大。

Transformer：

就拥有一个很重要的工程优势：

**容易放大计算规模。**

---

# 五十八、所以，大模型的发展并不是只有“模型结构”一个故事

**Transformer 的成功还和数据、算力以及大规模训练能力同时发展有关。**

如果只有：

Transformer 结构。

没有：

大量数据。

没有：

GPU。

没有：

大规模训练系统。

也很难出现：

今天这样的大型模型。

所以：

我们前面一路学习的：

模型。

数据。

优化。

计算硬件。

其实到了这里：

全部汇合起来。

---

# 五十九、这一章的复习题

**复习 Transformer 最好的方式，不是背名词，而是能够自己画图并解释每个模块为什么存在。**

可以尝试完成下面的问题。

### 第一

画图说明：

Self-Attention

的基本原理。

写出：

数学形式。

并解释：

为什么需要它。

---

### 第二

画图说明：

Positional Encoding

的基本原理。

写出：

数学形式。

并解释：

为什么 Transformer 需要位置信息。

---

### 第三

画图说明：

Multi-Head Attention

的基本原理。

解释：

为什么不只使用一个 Attention Head。

---

### 第四

画图说明：

Masked Attention

的基本原理。

解释：

为什么生成任务不能查看未来 Token。

---

### 第五

画出：

Transformer 的完整结构图。

并说明：

每一个模块

到底解决什么问题。

---

# 六十、进一步学习：教材

**如果希望从这一章继续深入，可以沿着 Attention → Transformer 的路线继续学习。**

推荐：

*Dive into Deep Learning*

第11章：

**Attention Mechanisms and Transformers**

这可以作为：

进一步学习 Attention 与 Transformer

的一条系统路线。

---

# 六十一、进一步学习：课程和可视化材料

**Transformer 特别适合结合结构图和可视化材料学习。**

详细稿保留了：

伯克利大学：

Transformer 课程材料。

---

**The Annotated Transformer**

适合：

结合代码和原理

逐步理解 Transformer。

---

**The Illustrated Transformer**

适合：

通过图形

建立结构直觉。

---

AI4ALL：

RNN / Transformer

课程材料。

---

斯坦福：

**CS25: Transformers United**

用于：

进一步了解 Transformer

及其发展。

---

# 六十二、练习：真正跑一次 Transformer

**阅读结构图以后，最好进一步通过已有代码观察 Transformer 怎样真正处理输入。**

详细稿推荐：

CS224N：

Hugging Face Transformers Tutorial。

可以通过：

Colab

实际运行。

这样：

Transformer 就不再只是：

一张网络结构图。

而变成：

真正可以输入文字、

得到结果的模型。

---

# 六十三、从 RNN 代码继续改到 Transformer

**另一个很好的练习方式，是从已经能够运行的 RNN 系统出发，一步一步增加新的结构。**

详细稿继续推荐：

Pascal Poupart 老师的：

深度学习课程练习。

已有：

RNN 编码器。

RNN 解码器。

Seq2Seq。

然后：

继续加入：

GRU / LSTM。

Attention。

Transformer。

这条练习路线：

和我们这几章的教材顺序：

非常接近。

---

# 六十四、这一章还保留了进一步参考资料

**如果希望从工程、产业和大模型发展史角度继续看 Transformer，还可以阅读详细稿列出的扩展材料。**

例如：

Berkeley Summit 2023。

NVIDIA。

Megatron-LM。

相关 Slides 和 Video。

---

Meta/Facebook 的：

**xFormers**

提供：

可组合、优化过的 Transformer 构建模块。

---

以及：

关于生成式 AI 和 Transformer 工作原理的：

可视化介绍。

科普文章。

技术发展资料。

这些可以作为：

教材之外的进一步阅读。

---

# 六十五、最后，从一个 Transformer Block 重新走完整章

**这一章真正值得记住的，不是一张巨大而复杂的网络图，而是一个 Block 怎样一步一步变成今天的大模型。**

最开始：

我们已经有：

Self-Attention。

它让：

一个 Token

可以直接找到：

和自己最相关的其他 Token。

然后：

我们发现：

只用一组关系还不够。

于是：

Multi-Head Attention。

从多种表示角度：

同时看上下文。

接下来：

Attention 得到的信息

还需要继续加工。

于是：

加入：

FFN。

网络变深以后：

原信息需要更容易向后传播。

于是：

加入：

Residual Connection。

数值还需要：

更加稳定。

于是：

加入：

LayerNorm。

而 Attention 本身：

并不知道：

Token 的顺序。

所以：

加入：

Positional Encoding。

可以使用：

Sin / Cos。

也可以进一步使用：

RoPE

这样的方式。

到了生成端：

当前 Token：

不能偷看未来。

于是：

Masked Self-Attention。

同时：

解码器还需要读取：

编码器信息。

于是：

Cross-Attention。

这样：

一个个模块

逐渐完整。

然后：

再把它们：

一层。

一层。

继续堆起来。

最终：

形成：

Transformer。

所以，完整路线可以写成：

$$
\boxed{
\text{Self-Attention}
\rightarrow
\text{Multi-Head Attention}
\rightarrow
\text{FFN}
\rightarrow
\text{Residual}
\rightarrow
\text{LayerNorm}
\rightarrow
\text{Position}
\rightarrow
\text{Transformer Block}
\rightarrow
\text{多层堆叠}
}
$$

而从整个系统看：

又可以写成：

$$
\boxed{
\text{输入}
\rightarrow
\text{Encoder}
\rightarrow
\text{Decoder}
\rightarrow
\text{输出}
}
$$

再继续向外：

$$
\boxed{
\text{Transformer}
+
\text{大量数据}
+
\text{大规模计算}
\rightarrow
\text{大模型}
}
$$

于是：

我们从最早的：

人工神经元。

一路学过：

前馈网络。

CNN。

RNN。

LSTM。

残差连接。

Attention。

Self-Attention。

最后：

来到 Transformer。

今天我们打开：

ChatGPT。

腾讯元宝。

以及其他各种大型人工智能应用。

看到的只是：

一个非常简单的输入框。

但如果把界面往后拆：

就能够逐渐看到：

Token。

位置。

Query。

Key。

Value。

Attention。

FFN。

Residual。

Normalization。

很多层 Block。

大量参数。

大规模训练。

所以：

今天看起来非常神奇的大模型，

并不是无法理解的魔法。

我们仍然可以坚持前面一直使用的方法：

**不要先背名字。**

先问：

它遇到了什么问题？

为什么需要这个模块？

信息在里面怎样流？

一个简单模块，

又怎样通过反复组合，

逐渐形成：

复杂能力？

沿着这条路，

我们就可以从一个最简单的神经元，

一步一步走到：

**Transformer 和今天的大模型。**