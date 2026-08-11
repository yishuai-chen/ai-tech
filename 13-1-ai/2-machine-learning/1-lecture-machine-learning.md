class: middle, center

# 机器学习模型

### AI技术和云技术在视频监控中的应用

陈一帅

<!-- [yschen@bjtu.edu.cn](mailto:yschen@bjtu.edu.cn) -->

<!-- .footnote[网络智能实验室]

北京交通大学电子信息工程学院 -->
---
# 内容
- .red[算法类型]
- 机器学习模型
- 深度学习模型
- 模型训练
- 模型选择
---
# 算法类型
- 有监督
- 无监督
- 半监督
- 增强学习
---
# 有监督和无监督
- 有监督：已知正确答案，比如图片类别
- 无监督：没有正确答案，比如只有图片

.center[.width-100[![](img/1-3/sup-unsup.jpg)]]
---
class: middle, center

# 1）有监督学习

Supervised learning

已知正确答案
---
# 步骤
1. 打标
2. 训练
3. 测试
---
# 1）打标

1. 收集数据集
2. 打标
  * 给图片标注：“猫”，“狗”
3. 把数据分为三部分
    * 训练集：训练模型
    * 验证集：选择模型参数
    * 测试集：测试模型准确度
---
# 2）训练模型

1. 训练：训练模型
2. 验证：选择模型参数
3. 测试：在测试集上，对模型进行最终的评估

<br>
<!-- .center[.width-100[![](img/1-1/protocol1.jpg)]] -->
<!-- .center[.width-100[![](img/1-1/protocol2.jpg)]] -->
.center[.width-100[![](img/1-1/protocol3.jpg)]]
---
class: middle, center

# 2）无监督学习

Unsupervised learning

有数据，无标签，就在数据上寻找规律
---
# 1）聚类

指定聚为3个簇

.center[.width-100[![](img/1-3/k-means.png)]]
---
# 1）聚类

- 聚完类后，观察各簇，获得其物理意义
- 结果可能是这样的

.center[.width-100[![](img/1-1/unsuper.png)]]
---
# 1）聚类

- 结果也可能是这样的

<br>
.center[.width-100[![](img/1-1/unsupervised.png)]]
---
# 2）异常检测

发现离群的点，即异常点

.center[.width-100[![](img/1-3/outlier_detection.png)]]
---
# 3）自编码

- 编码压缩，得到原始图像的压缩表征
- 译码根据此压缩表征，恢复原图像

.center[.width-100[![](img/1-3/autoencoder_schema.jpg)]]
---
# 3）自编码

- 压缩后的结果，就是自编码得到的数据的Code
- 一般用深度神经元网络做编码器和解码器
.center[.width-90[![](img/1-1/autoencoder.jpg)]]
---
# 4）主元素分析
- PCA：Principal Component Analysis
- 数据信息主要在其主元素向量上
.center[.width-60[![](img/1-1/pca2.png)]]
---
# 4）主元素分析

- 利用PCA，将3维数据表示在2维上
- 丢失信息不多，达到了降维效果

.center[.width-100[![](img/1-3/pca.png)]]
---
# 4）主元素分析
利用PCA得到的单词表征

.center[.width-90[![](img/1-3/capitals.jpg)]]
---
class: middle, center

# 3）半监督学习

Semisupervised Learning
---
# 半监督学习

打标费时费力，利用大量没有打标的数据，结合少量打标数据，提高性能

.center[.width-50[![](img/1-3/semisupervised_learning.png)]]
---
class: middle, center

# 4）增强学习

Reinforcement Learning

根据获得的回报，进行学习
---
# 基于回报的学习

- 没有打标数据集
- 但能判断是否有回报reward
- 根据获得的回报，进行学习
- 目标：最大化收益

.center[.width-60[![](img/1-1/rl1.png)]]
---
# 增强学习
.center[.width-100[![](img/1-1/rl-figures-llm.png)]]
---
# 增强学习

- 进行大量尝试
- 跳进火坑也不怕

.center[.width-70[![](img/1-1/rl3.png)]]
---
# 增强学习

- 不断尝试
- 得到每一个位置的“价值”
- 或者每一个位置下的最佳动作

.center[.width-70[![](img/1-1/rl.png)]]

???
class: middle, center
多臂老虎机
Multi-Arm Bandit
.center[.width-100[![](img/1-1/mab.png)]]
选择哪个机器玩呢？

多臂老虎机
- “利用”：玩已经发现的赢率最高的机器
- “探索”：玩那些还没有充分探索的机器
- 关键：平衡好“利用”和“探索”的关系
.center[.width-70[![](img/1-1/mab1.png)]]

UCB算法
- Upper Confidence Bounds：置信区间上界方法
- 包括了平均赢率（均值）和探索空间（标准差）
- 综合“利用”和“探索”两种信息
.center[.width-100[![](img/1-1/bern_UCB.png)]]

???
https://lilianweng.github.io/lil-log/2018/01/23/the-multi-armed-bandit-problem-and-its-solutions.html
---
# 应用

- 机器人
- 游戏
- 自动控制
---
# 视频演示

- 机器人足球：RoboCup 2018
- 游戏：OpenAI Dota
- 学习行走：DeepMind Walk

???
# 挑战

- 收益会有延时：期末才知道成绩
- 收益反馈稀疏：学了一个学期，才有一个期末考试

.center[.width-100[![](img/1-1/rl2.png)]]
Robot


---
# 小结：学习类型

1. 有监督学习
  - 已知正确答案（标签）
1. 无监督学习
  - 从纯数据中发现规律
1. 半监督学习
  - 利用大量没有打标的数据
1. 增强学习
  - 通过尝试进行学习

---
# 内容
- 算法类型
- .red[机器学习模型]
- 深度学习模型
- 模型训练
- 模型选择

???
class: middle, center
模型
Model
---
class: middle, center
# 线性回归

Linear Regression

$$ y = ax + b $$

.center[.width-60[![](img/1-1/lr.png)]]
.center[直线]
---
class: middle, center
# Logistic回归
$$ y = \frac{1}{1+e^{-(ax + b)}} $$
---
# 考试通过与学习时间关系

.center[.width-70[![](img/1-1/lreg.jpeg)]]
$$ Pr(pass) = \frac{1}{1+e^{-(1.5 * time - 4)}} $$
.center[S曲线]
---
class: middle, center
# 感知机
模型人脑神经元
$$ \vec{w} * \vec{x} \geq b$$

.center[.width-80[![](img/1-7/nuron.jpg)]]
---
# 神经元
* 神经元（脑细胞）通过突触连接
* 大脑会不断创建、强化、弱化这些连接
.center[.width-90[![](img/1-7/perceptron.jpg)]]
---
# 输入线性加权和
- $x_i$：神经元输入
- $w_i$：连接权重
- $w_1 x_1 + w_2 x_2 + b$：求和

.center[.width-40[![](img/1-1/neuron2.jpg)]]
---
# 非线性激活函数
- $w_1 x_1 + w_2 x_2 + b \geq 0$ ?
<br>

.center[.width-50[![](img/1-1/neuron3.png)]]

.center[非线性激活函数 $\sigma(x): x \geq 0$]
---
# 激活函数
.center[.width-100[![](img/1-1/activation-grad-relu.jpg)]]
.center[非线性激活函数 $\sigma(x): x \geq 0$]
---
# 感知机
## 输入线性加权 + 非线性激活函数输出
<br>
<br>
.center[.width-80[![](img/1-1/logistic-neuron.jpg)]]
$$ y = \sigma (w_1 x_1 + w_2 x_2 + b) $$
---
# 感知机
.center[.width-60[![](img/1-1/perceptron2.jpg)]]

???
class: middle, center
模型训练方法
在错误中学习

???
* 涉及到一点代数和向量的知识
* 简单的例子：
  * 把一个直角坐标系里画满数据的坐标，然后在上面放上一个指针，这个指针的位置是会根据数据的对或者错更改位置的，这也是人工智能的本质。
---
# 大脑学习过程
* 根据实验结果，不断创建、强化、弱化神经元之间连接
* 也就是调整连接的权重：$w$

.center[.width-80[![](img/1-7/nuron.jpg)]]
---
# 感知机学习过程
- 出现错误，调整模型参数
<br>
<br>
<br>
.center[.width-100[![](img/1-1/image_ml_2.jpg)]]
---
# 感知机学习过程
- 发现错误，调整权重$w$，使错误减少
.center[.width-90[![](img/1-7/perceptron.jpg)]]
---
# 感知机学习过程
- 发现错误，调整$w$，调整决策边界

.center[.width-100[![](img/1-1/perceptron1.jpg)]]
<!-- .center[.width-100[![](img/1-1/knobs.jpg)]] -->
???
模型效果
.center[.width-80[![](img/1-1/train_test_set_2d_classification.jpg)]]
---
# SVM：支持向量机
不仅避免错误，而且两边距离越远越好

.center[.width-60[![](img/1-9/SVM_margin.png)]]

???
SVM：Support-vector machine
$$ y (\vec{w} * \vec{x} - b ) \geq 1$$
<!-- .center[.width-100[![](img/1-9/svm.jpg)]] -->
---
# 核函数：支持非线性边界

用非线性核函数代替向量点积，支持曲线边界

<br>
.center[.width-100[![](img/1-9/Kernel_Machine.png)]]
---
# 机器学习模型

- 线性回归
- Logistic 回归
- 感知机
- 支持向量机

---
# 内容
- 算法类型
- 机器学习模型
- .red[深度学习模型]
- 模型训练
- 模型选择

???
class: middle, center
深度学习
Deep Learning
复习：机器学习
- 先提取图片特征
- 然后根据这些特征进行学习
.center[.width-100[![](img/1-1/image_ml.jpg)]]
---
# 深度学习模型
- 不专门提取数据特征
- 将原始数据直接送入多层神经元网络进行学习
- 出现错误，调整到底

.center[.width-100[![](img/1-1/image_dl.jpg)]]
---
class: middle, center
# 常用结构
FFN、CNN、RNN
---
class: middle, center
# 前向神经元网络
FFN：Feed Forward Network
---
# 前向神经元网络
输入层，隐藏层，输出层

.center[.width-80[![](img/1-1/nn_basic_arch.jpg)]]
---
# 隐藏和输出层单元：感知机
输入线性加权 + 非线性激活函数输出
<br>
<br>
.center[.width-80[![](img/1-1/logistic-neuron.jpg)]]
$$ y = \sigma (w_1 x_1 + w_2 x_2 + b) $$
---
# 常用激活函数：ReLU
.center[.width-100[![](img/1-1/activation-relu.jpg)]]
.center[$\sigma(x)$: Rectified Linear Unit]
---
# 常用激活函数：Sigmoid
.center[.width-100[![](img/1-5/activation-sigmoid.jpg)]]
.center[$\sigma(x)$: S曲线]
---
# 常用激活函数：Tanh
<!-- .center[.width-100[![](img/1-1/tanh.png)]] -->
<br>
.center[.width-80[![](img/1-1/tanhreal.gif)]]

<br>
.center[$\sigma(x)$：Hyperboilic Tangent]
<!-- ---
# 前向神经元网络
.center[.width-100[![](img/1-1/layer.jpg)]] -->
<!-- ---
# 前向神经元网络
.center[.width-100[![](img/1-1/mlp.jpg)]] -->
<!-- ---
# 1）前向神经元网络
.center[.width-100[![](img/1-1/bnn.jpg)]] -->
---
# 深度神经元网络
<br>
.center[.width-100[![](img/3-2/ffn.png)]]
.center[多个隐藏层]
---
# 深度的好处
越深，模型能力越强
<br>
<br>
.center[.width-100[![](img/3-2/depth-2-vs-depth-1.jpg)]]
---
# FNN 演示
- 基于浏览器的TensorFlow实验平台
- http://playground.tensorflow.org

.center[.width-90[![](img/3-2/tfplayground.png)]]
---
class: middle, center
# 卷积神经元网络
CNN：Convolutional Neural Network
---
# 卷积神经元网络
* 一种特别的多层前向神经元网络
* 起源：手写体识别
* 常用于图像视觉应用、文本处理

.center[.width-80[![](img/1-1/convnet-pattern.jpg)]]
---
# 组成
- 卷积层
  * 卷积 + 非线性激活函数（如ReLU）
- 池化层

.center[.width-90[![](img/1-1/convnet-pattern.jpg)]]
---
# 卷积操作
二维卷积，对应位置相乘，然后相加

.center[.width-100[![](img/1-1/convExample.png)]]
---
# 图像卷积
滤波器在图片上滑动，进行卷积操作
.center[.width-100[![](img/3-3/convolution-example-matrix.gif)]]
---
# 图像卷积效果
选择合适卷积核（滤波器），卷积计算图像像素梯度

.center[.width-100[![](img/3-3/2dgradient.jpg)]]
---
# 卷积神经元网络
- 将原始数据直接送入多层神经元网络进行学习
- 多次卷积池化
- 出现错误，一路调整卷积核

<br>
.center[.width-100[![](img/1-1/image_dl.jpg)]]
---
# 池化
采样降低数据量

<br>
.center[.width-100[![](img/3-3/maxpool.jpg)]]
<br>
.center[最大池化：Max Pooling]
---
# LeNet
- 手写体识别
- 1988年，LeCun

<br>
.center[.width-100[![](img/3-3/lenet.jpg)]]
---
# 图像处理效果
经过第一层卷积和池化

.center[.width-100[![](img/1-1/after_first_pooling.jpg)]]
---
# 图像处理效果
经过第二层卷积和池化

.center[.width-100[![](img/1-1/after_second_pooling.jpg)]]
---
# 深度CNN
实际应用的模型层次非常多

<br>
.center[.width-100[![](img/1-1/googlenet.jpg)]]
<br>
.center[GoogleNet]
---
# GPU
- 几千万像素、上千万参数需要计算、调整
- 利用GPU的数千计算单元并行计算
<!-- .center[.width-100[![](img/1-1/gpu_tpu.jpg)]] -->

.center[.width-60[![](img/1-1/titan.jpg)]]
---
# 深度带来性能极大改善

ImageNet目标识别图像数据集

.center[.width-100[![](img/1-1/imagenet.jpg)]]
---
# 对各层卷积核的理解
- 底层提取简单特征，高层提取复杂特征

.center[.width-100[![](img/3-3/lecunconv.jpg)]]
---
# CNN演示
- Andrej Karpathy ConvNetJS
- https://cs.stanford.edu/people/karpathy/convnetjs/demo/mnist.html
- 在浏览器里训练CNN，实验MNIST手写体识别任务
---
class: middle, center
# 循环神经元网络
RNN：Recurrent Neural Network
---
# 循环神经元网络
* “记忆单元”
* 适合处理时间序列数据、NLP任务
* 序列输入

<br>
.center[.width-100[![](img/5-3/rnn.png)]]

<!-- # 复习：通信系统中的卷积码
有记忆

.center[.width-80[![](img/5-3/convolutional_encoder.png)]] -->
---
# LSTM

长短期记忆单元：Long short-term memory
.center[.width-90[![](img/5-3/lstm.png)]]
---
# LSTM
- 人的大脑会遗忘
- 输入门，输出门，遗忘门

.center[.width-100[![](img/1-1/lstm-gate.png)]]
---
.center[.width-90[![](img/5-3/lstm-detail.png)]]
---
# 基于LSTM的RNN

.center[.width-100[![](img/1-1/lstm1.jpg)]]

???
RNN的广泛应用

1. 语音识别
1. 机器翻译
1. 文本生成
1. 推荐系统
1. 时间序列预测

???
小结：深度学习模型三种结构

1. 前向神经元网络（FFN）
1. 卷积神经元网络（CNN）
1. 循环神经元网络（RNN）

class: middle, center
进展
进展
* 有许多不同类型的神经网络
* 每种神经网络都可用于解决特定的AI问题
* 这个领域正在迅速发展
  * Ian Goodfellow在2014年发明了GAN
  * Capsule network

class: middle, center
ResNet
残差网络
---
# ResNet

一般的深度神经元网络，超过一定的层数后，层数越多，越难优化，性能反而变差

.center[.width-100[![](img/1-1/plain-deep.png)]]

.center[CIFA-10数据集]
---
# ResNet

- 残差网络
- 加入直连链路

<br>
.center[.width-60[![](img/1-1/resnet1.png)]]

.center[Residual Network]
---
# ResNet

支持更深的网络，获得更好的性能

.center[.width-100[![](img/3-3/resnet.png)]]

???
class: middle, center
Attention
注意力机制
---
# Attention：注意力机制
- 人的注意力不是平均的
- 给不同元素不同注意力，能够改进性能

.center[.width-100[![](img/1-1/attention1.png)]]
---
# 注意力机制
.center[.width-100[![](img/5-5/attention.png)]]
---
# 图像 Attention
生成图像的文字描述

.center[.width-100[![](img/1-1/image-attention.jpeg)]]
---
# 图像 Attention
将文字和图像中的目标匹配

.center[.width-100[![](img/5-5/visual_attention.jpg)]]
---
class: middle, center

# Transformer

避免RNN结构，利用Attention

.center[.width-40[![](img/1-1/transformer-cartoon.png)]]
---
# 自注意力机制
.center[.width-70[![](img/1-1/self-attention.png)]]
---
# 自注意力块
.center[.width-40[![](img/1-1/attention.png)]]
---
# 位置编码
.center[.width-70[![](img/5-7/rope.png)]]
---
# Transformer
.center[.width-50[![](img/5-7/transformer.jpg)]]

???
http://jalammar.github.io/illustrated-transformer/

---
# 深度学习模型
- FNN、CNN、RNN（LSTM）
- ResNet
- Attention
- Transformer

---
# 内容
- 算法类型
- 机器学习模型
- 深度学习模型
- .red[模型训练]
- 模型选择

???
class: middle, center
模型性能
Model Performance
---
# 模型训练
- 数据
- 模型
- 训练方法
- 优化
- 测试调优
---
class: middle, center
# 1）数据
好的数据是成功的关键
---
# 数据量对结果的影响
数据量少，模型误差大
.center[.width-100[![](img/1-11/poly-N-5.jpg)]]
---
# 数据量对结果的影响
随着数据量增长，模型误差减少
.center[.width-100[![](img/1-11/poly-N-10.jpg)]]
---
# 数据量对结果的影响
随着数据量增长，模型误差减少
.center[.width-100[![](img/1-11/poly-N-50.jpg)]]
---
# 数据量对结果的影响
随着数据量增长，模型误差减少
.center[.width-100[![](img/1-11/poly-N-100.jpg)]]
---
# 数据量对结果的影响
随着数据量增长，模型误差减少
.center[.width-100[![](img/1-1/poly-N-500.jpg)]]
---
# 数据量对结果的影响
随着数据量增长，模型误差减少
.center[.width-100[![](img/1-11/poly-N-1000.jpg)]]
---
class: middle, center
# 2）模型

模型选择非常重要
---
# 模型能力
模型能力不够，欠拟合
.center[.width-100[![](img/1-13/poly-1.jpg)]]
---
# 模型能力
模型能力不够，欠拟合
.center[.width-100[![](img/1-13/poly-2.jpg)]]
---
# 模型能力
模型能力适中
.center[.width-100[![](img/1-13/poly-3.jpg)]]
---
# 模型能力
模型能力适中
.center[.width-100[![](img/1-13/poly-4.jpg)]]
---
# 模型能力
模型能力适中
.center[.width-100[![](img/1-13/poly-5.jpg)]]
---
# 模型能力
模型能力太强，过拟合
.center[.width-100[![](img/1-1/poly-10.jpg)]]
---
# 模型能力
- 训练集上，模型错误随模型能力增长一直下降
- 但最后的下降，是过拟合了
.center[.width-90[![](img/1-1/training-error.jpg)]]
---
# 过拟合
- 过拟合导致模型在测试集上错误上升
.center[.width-100[![](img/1-1/training-test-error.jpg)]]
---
# 模型能力
选择合适的模型非常重要

.center[.width-100[![](img/1-13/underoverfitting.jpg)]]
---
# 模型选择

* 深度神经网络不是唯一的机器学习算法
* 完全可以基于干净的数据集、更简单的算法（如线性回归）来解决问题
* 记住奥卡姆剃刀准则
---
class: middle, center

# 奥卡姆剃刀准则

简约至上

“The explanation requiring the fewest assumptions is most likely to be correct”

"解释能力相同情况下，假设越少越好”
---
# 奥卡姆剃刀

- Occam’s Razor
- 14世纪逻辑学家，奥卡姆的威廉（William of Occam）提出
- “切勿浪费较多东西，去做‘用较少的东西，同样可以做好的事情’
---
# 奥卡姆剃刀

- 关于同一个问题有许多种理论，每一种都能作出同样准确的预言，那么挑选其中使用假定最少的
- 尽管越复杂的方法通常能做出越好的预言，但是在不考虑预言能力（即结果大致相同）的情况下，假设越少越好
- 在结果大致相同的情况下，模型越简单越好

???
简约之法则，是由14世纪逻辑学家、圣方济各会修士奥卡姆的威廉（William of Occam，约1287年至1347年，奥卡姆（Ockham）位于英格兰的萨里郡）提出的一个解决问题的法则，他在《箴言书注》2卷15题说“切勿浪费较多东西，去做‘用较少的东西，同样可以做好的事情’。”换一种说法，如果关于同一个问题有许多种理论，每一种都能作出同样准确的预言，那么应该挑选其中使用假定最少的。尽管越复杂的方法通常能做出越好的预言，但是在不考虑预言能力（即结果大致相同）的情况下，假设越少越好。
---
class: middle, center
# 3）训练方法

---
# Dropout
- 每轮优化中，随机选择部分神经元进行计算
- 防止某些神经元特别厉害，一股独大

.center[.width-100[![](img/1-13/dropout.jpg)]]
---
# Dropout
- 大家拾柴火焰高

.center[.width-80[![](img/1-1/dropout2.jpg)]]

---
class: middle, center
# 4）优化

Optimization

寻找合适的$w$，令模型错误最小
---
# 梯度下降寻找错误最小的模型权重

- 斜率为正，减少权重
- 斜率为负，增加权重

.center[.width-80[![](img/1-15/gd.png)]]
.center[权重]
---
class: middle, center
# 梯度下降过程
<video width="500" controls>
  <source src="video/1-15/opt-gd-easy-0.01.mp4" type="video/mp4">
</video>
---
class: middle, center
# 梯度下降过程
<video width="500" controls>
  <source src="video/1-15/opt-gd-difficult-0.4.mp4" type="video/mp4">
</video>
---
class: middle,center
# 自适应步长选择
<video width="500" controls>
  <source src="video/1-15/opt-adaptive.mp4" type="video/mp4">
</video>
---
class: middle,center

# 5）调参

参数影响模型性能
---
class: middle,center
# 高维下情况复杂

.center[.width-90[![](img/1-15/sgd.png)]]
---
class: middle,center
# 自适应步长参数选择
Momentum（冲量）

.center[.width-100[![](img/1-15/momentum-00.jpg)]]
.center[未达最优点]
---
class: middle,center
# 自适应步长参数选择
Momentum（冲量）

.center[.width-100[![](img/1-15/momentum-06.jpg)]]
.center[未达最优点]
---
class: middle,center
# 自适应步长参数选择
Momentum（冲量）

.center[.width-100[![](img/1-15/momentum-08.jpg)]]
.center[到达最优点]
---
class: middle,center
# 自适应步长参数选择
Momentum（冲量）

.center[.width-100[![](img/1-15/momentum-09.jpg)]]
.center[到达最优点，但震荡]
---
# 调参非常重要
1. 随机初始化模型
2. 用该模型进行预测
3. 将预测结果和真实结果比对：如果错误，调整模型
3. 重复第2-3步，直到性能无法提升
4. 在验证集上验证，选择最好的模型参数
---
# 复习题I
- 什么是有监督学习？什么是无监督学习？
- 图片分类是有监督学习，还是无监督学习？
- 聚类是有监督学习，还是无监督学习？
- 线性回归模型是直线还是S曲线？
- Logistic回归模型的是直线还是S曲线？
- 感知机由哪两部分组成？
---
# 复习题II
- 三种最典型的深度神经元网络，分别是什么？
- 模型的能力不够，会过拟合还是欠拟合？
- 模型的能力太强，会过拟合还是欠拟合？
- 什么是奥卡姆剃刀原则？