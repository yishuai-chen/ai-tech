class: middle, center

# 多模人工智能

### AI技术和云技术在视频监控中的应用

陈一帅

[yschen@bjtu.edu.cn](mailto:yschen@bjtu.edu.cn)

.footnote[网络智能实验室]

北京交通大学电子信息工程学院
---
# 内容
- .red[多模融合]
- 图像文本对齐
- 图像问答
- 图像生成
???
class: middle, center
多模融合
---
# 多模融合
- 不同模态信息：图像、区域、像素
- 不同任务：分类、字幕、检测、接地、分割、深度
- 不同类型输入
- 时间性：静态图像、短视频、长视频
---
# 多模融合

.center[.width-90[![](img/6-5/1-multimodal-task.png)]]

???
Different modalities of information: Images, regions, pixels, …. Different tasks: Classification, captioning, detection, grounding, segmentation, depth, …Different types of inputs，Temporality: static images, short videos, very long videos, …
---
# 多模任务

.center[.width-100[![](img/6-5/1-task.png)]]

???
Examples of Multimodal Tasks
---
# 视觉 Transformer
- 2020 年代 - Vision Transformer 时代
- 将图像切割成 16x16 像素的块，将每个块视为一个标记，进行图像编码，将其嵌入到向量空间中
- 添加位置嵌入，标记块的位置。

.center[.width-90[![](img/6-5/4-vit.png)]]

???
2020s - Era of Vision Transformer，tokenize" the image by cutting it into patches of 16px², and treating each patch as a token, e.g. embedding it into input space，The Vision Transformer: Image Encoding via Patch Tokens， Tokenize images as sequence of “patches” of fixed size (e.g. 16 x16 px) • Resize images to same size to ensure same number of patches in training. • Image Size 224*224px = 14*14 patches • Use the same transformer encoder architecture in NLP • Add [CLS] token for classification tasks. • Add positional embedding to be aware of location of patches.
---

# 内容
- 多模融合
- .red[图像文本对齐]
- 图像问答
- 图像生成
???
class: middle, center
图像文本对齐
---
# 图像文本对齐
- 世界上存在海量单文本/图像数据
- 可以建立强大的单模自监督模型
- 多模模型：关键挑战是对齐
  - 创建一个向量空间，表示语言和图像的语义
  - 创建可以对齐文本和图像语义的模型。

---
# 图像文本对齐

.center[.width-90[![](img/6-5/6-0-repre.png)]]

???
1）图像文本对齐：▪ There are massive amounts of unimodal data in the world. o We can build strong unimodal self-supervised models. ▪ Multi-modal models: the key challenge is aligning the representations. The idea is to create a space to represent both semantics of language and image. Then, create a model that can align semantically-equivalent text and images nearby. 
---
# 对比学习
- 训练：图像-文本对之间的简单对比损失

.center[.width-90[![](img/6-5/6-1-constractive-learn.png)]]

???
Training: simple contrastive loss between image-text pairs：
---
# CLIP
- 图像对比学习
- 可以做图像分类，搜索

.center[.width-100[![](img/6-5/6-2-clip.png)]]

???
CLIP：图像分类，搜索，不能生成
---
# CLIP 训练
  - 给定 N 个（图像，文本）对
  - 预测 N × N 个可能的（图像，文本）配对

.center[.width-70[![](img/6-5/6-3-clip2.png)]]

???
对比预训练：Given a batch of N (image, text) pairs, predict which of the N × N possible (image, text) pairings across a batch occurred，
---
# CLIP 的数据
- 对比预训练
- 从网络爬取的 4 亿个图像-文本对
- 未经过滤、高噪声
- 涵盖海量概念和图像

---
# CLIP 的效果
- 大规模训练 -> 出色的零样本性能
  - 在图像分类方面可与全监督 Resnet50 相比
  - 线性探针：在固定的预训练嵌入之上训练线性层
  - 提供了更好的可迁移的视觉表示
  - 对任务迁移更鲁棒

---
# 为什么CLIP这么好？
- 在语言监督下学习视觉表征
- 更有效地学习视觉概念
- 通过语言监督将图像与语义概念对齐，而不仅仅是对齐纹理和形状

???
.center[.width-90[![](img/6-5/6-4-clip-code.png)]]

???
对比预训练：CLIP: 400M Image-Text pairs crawled from web • Unfiltered, highly varied, and highly noisy data • Covers much more diverse concepts and images，Large-Scale Training on Noisy Image- Text Data -> Great Zero-Shot Performance • Zero-Shot CLIP is competitive with fully supervised Resnet50 in Image Classification • Linear Probe: Train linear layer on top of fixed, pre-trained embeddings. provides visual representations with better transferability，more robust to task shift；Why is CLIP so good? • Learning visual representation with language supervision: learns visual concepts much more efficiently. Aligns images to semantic concepts thanks to language supervision, rather than just aligning texture and shapes.
---
# CLIP 的应用
- 下游任务
- 零样本图像分类
- 图像文本检索
  - 通过标签分类，进行检索
  - N 类预测，选择给出最高相似度的最佳文本提示
- 考虑对“狗”和“猫”的照片进行分类
  - 检查 CLIP 是否预测文本描述“狗的照片”或“猫的照片”

???
.center[.width-90[![](img/6-5/6-3-clip.png)]]

???
Downstream: zero-shot image classification and image-text retrieval Image classification can be reformatted as a retrieval task via considering the semantics behind label name. Consider classifying photos of “dogs” vs “cats”—for each image, check if CLIP predicts text description “a photo of a dog” or “a photo of a cat” is more likely to be paired with it.Create Prompt to Class Labels for more context，N-Classes Prediction，Select the best text prompt that gives the highest similarity.
---
# 添加更多模态
- ImageBind 链接 7 种模态
- 构建统一的嵌入空间，包括不同模态

.center[.width-100[![](img/6-5/6-4-imagebind.png)]]

???
Adding more modalities: ImageBind: linking 7 modalities：One can build models that embed different modalities in the same space.
---
# 两种图像划分方法
- 基于区域
  - 在 Vision Transformer 之前，使用检测到的对象和区域级 ConvNet 特征，而不是原始图像块，对图像进行标记
  - 直觉：基于对象之间的关系来理解图像，直接将这种关系编码到模型中
  - 模型：LXMERT、ViLBERT、VLBERT、UNITER、OSCAR
- 基于方块
  - VILT: The Vision-Language Transformer

???
视觉和语言融合
- 工作方式
  - 预训练学习图像文本对齐
  - 微调下游任务（例如 VQA）
---
# 对齐方法
- ITM - 图像和文本匹配，每批随机采样负对
  - 图像-文本匹配(ITM)
  - 对图像-文本对是否对齐进行分类
- MLM - 预测屏蔽的文本标记，不屏蔽图像
  - 掩码语言模型 (MLM)
  - 预测掩码文本标记的标签
- WPA - 对齐图像块和单词标记
  - 单词与图像区域/块对齐(WPA)
  - 将图像区域/块与文本标记对齐
---
# 基于图像块的对齐
- 图像到文本生成(ITG)
  - 生成下一个文本标记
- 掩码图像建模(MIM)
  - 预测/回归掩码的图像块
- 区域预测
  - 预测区域的对象标签
---
# 两种划分方法的比较
- 基于区域的视觉模型
  - 性能比基于图像块（Patch）的视觉模型稍高
- 基于图像块的视觉模型
  - 更高效的训练和运行时间，不会损失太多准确性
  - 不依赖于物体检测
  - 易于扩展

---
# 基于图像块的视觉模型
.center[.width-100[![](img/6-5/7-vilt.png)]]

???
Vision and Language Fusion：VILT: The Vision-Language Transformer：ITM - Classify 0/1 if image and text are matching - Negative pairs are sampled randomly every batch，MLM - Predict the masked text tokens - Without masking the images， WPA - Align image patches and word tokens together. Before Vision Transformer: Tokenize images with detected objects and region-wise ConvNet features instead of raw image patches. Intuition: We understand images based on interaction among objects, so let’s directly encode this inductive bias to the model. LLM Innovation Multimodality 32 Models: LXMERT ViLBERT, VLBERT, UNITER OSCAR，Potential Pre-Training Objectives • Masked Language Modeling (MLM): Predict labels of masked text tokens. • Image-Text Matching (ITM): Classify if image-text pairs are aligned • Word Region/Patch Alignment (WPA): Align image regions/patches with text tokens • Image to Text Generation (ITG): Generate the next text tokens. • Masked Image Modeling (MIM): Predict/Regress masked image patches • Region Prediction: Predict object labels of provided regions. Pre-Training to Learn Image-Text Alignment，Finetune to Downstream Tasks (e.g. VQA)。结果：• Region based visual models • Slightly higher performance than patch based • Patch based visual models: More efficient training and running time without losing much accuracy • Not reliant on object detections • Easily scalable：
---
# ALBEF/BLIP 模型
- 掩码语言模型 (MLM) 
- 图文匹配 (ITM) 
- 图文对比学习 (ITC)

.center[.width-90[![](img/6-5/8-pretrain.png)]]

???
ALBEF/BLIP • Masked Language Modeling (MLM) • Image-Text Matching (ITM) • Image-Text Contrastive Learning (ITC)
---
# CoCA
- 同时优化对比学习目标和生成目标
  - 对比学习增强表示的判别能力
  - 生成任务提升模型的细粒度描述能力

.center[.width-60[![](img/6-5/9-coca.png)]]

???
CoCA: Contrastive Captioning
---
# BEIT3：VL 掩蔽建模目标

.center[.width-100[![](img/6-5/10-masked.png)]]

???
BEIT3: VL Masked Modeling Objectives
---
# BEIT3 性能

.center[.width-100[![](img/6-5/11-performance.png)]]

???
微调性能
---
# 内容
- 多模融合
- 图像文本对齐
- .red[图像问答]
- 图像生成
---
class: middle, center
# 图像问答

## 零样本视觉理解和推理能力
---
# AI 问答系统
ChatGPT：零样本对话理解和推理能力

.center[.width-90[![](img/6-5/13-multimodal-lm.png)]]

???
2）图像理解
---
# 图像理解和推理

.center[.width-90[![](img/6-5/2-2-vqa-humor.png)]]

???
指令调优：2）图像到文本的图像理解：zero-shot visual understanding & reasoning capability：QA，Fusion 模型，need stronger fusion mechanism for complex reasoning tasks
---
# 图像问答

- 指令调优
- 图像嵌入的前缀调优（Prefix Tuning）

.center[.width-100[![](img/6-5/12-prefix-tuning.png)]]

???
Frozen: Prefix Tuning of Image Embeddings
---
# 图像理解和推理
- 复杂推理，需要更强的图像-文本融合机制
- 三部分
  - 预训练的图像编码器
  - 预训练的语言模型
  - 连接两种模式的模块（待训练）

.center[.width-90[![](img/6-5/2-0-img2txt.png)]]

???
Model architectures: o Pre-trained image encoders o Pre-trained language models o Modules (to be trained) to connect the two modalities
---
# LLaVA 视觉推理（VQA）

.center[.width-90[![](img/6-5/2-2-vqa-humor.png)]]

???
LLaVA 多模语言模型 VQA
---
# LLaVA 视觉推理（VQA）

.center[.width-90[![](img/6-5/2-5-llava-code.png)]]

???
---
# LLaVA 结构

LLAMA + CLIP VE + VIT-L

.center[.width-90[![](img/6-5/2-4-llava-model.png)]]

两步训练

---
# LLaVA 训练
- 第 1 步：特征对齐预训练
  - 对齐 Vision Encoder 和 LLM 的表示
  - Vision Encoder 和 LLM 都保持冻结状态
  - 仅更新投影矩阵 W
  - W 将嵌入图像映射到与 LLM 输入（词嵌入）相同的维度
  - 在 CC3M 子集（595k IT 对）上进行训练

---
# LLaVA 训练
- 第 2 步：端到端微调
  - 针对用户和任务方向进行微调
  - 视觉编码器保持冻结。训练参数是 W 和 LLM
  - 投影矩阵和 LLM 均更新
  - 调整关于视觉聊天（类似用户聊天的方向 158k）和科学 QA（复杂科学推理）

???
LLaVA 结构：This projection W matrix maps the embedded image to the same dimension as the LLM input (word embeddings). Vision Encoder is CLIP image encoder：训练 W 和 LM：Step 1: Feature alignment — aligning the representation of Vision Encoder and LLM o Both Vision Encoder and LLM are kept frozen. o The only training parameter is W (the projection matrix) ▪ Step 2: End-to-end fine-tuning o Vision Encoder is kept frozen. The training params are W and LLM. • Stage 1: Pre-training for feature alignment • Only projection matrix is updated • Trained on a subset of CC3M (595k IT pairs) • Stage 2: Fine-tuning for user and task orientation • Both projection matrix and LLM are updated • Tuned on Visual chat (user chat-like orientation 158k) & Science QA (complex science reasoning)
---
# GPT4 辅助图像理解数据生成
- 原始数据：图像字幕数据集
  - 由图像、标题和对象边界框组成
  - 来自 GPT4 的图像符号表示

.center[.width-100[![](img/6-5/2-7-llava-gpt.png)]]

???
LLaVA: GPT4-assisted data generation ▪ The raw data: image captioning datasets o Consists of images, captions and bounding boxes of objects。• Symbolic representations of images from GPT4 • Captions • Bounding boxes • GPT-assisted self-instruct tuning example generation
---
# GPT4 辅助图像理解数据生成
- 使用 GPT4 生成详细的文字描述，来增强文字内容
- 生成 3 种类型的指令问题和回答
  - 对话（顺序问答对）
  - 详细描述
  - 复杂推理（非常重要）

---
# GPT4 辅助图像理解数据生成

.center[.width-100[![](img/6-5/2-6-llava-gpt.png)]]

???
Augmentation: it uses GPT4 to augment these with detailed captions. 3 types of instruction-following questions and responses (text-only with symbolic repr.) • Conversation (sequential QA pairs) • Detailed Description • Complex Reasoning (very important)
---
# GPT4 辅助图像理解数据生成
- 使用 COCO 图像和字幕
- 少量手动示例提示
- 158k 指令跟随样本
  - 58k 对话
  - 23k 详细描述
  - 77k 复杂推理

---
# 增强后的效果

.center[.width-100[![](img/6-5/2-7-llava-gpt-conversation.png)]]

???
增强后的效果：• Use COCO images and captions • GPT-4 Language only model to prompt • Few-shot prompting with manual examples • 158k instruction following samples • 58k conversations • 23k detailed descriptions • 77k complex reasoning
---
# 增强后样本示例

.center[.width-70[![](img/6-5/14-instruct-tuning.png)]]

???
增强后效果
---
# 其它训练方法

基于 RLHF 的训练方法

.center[.width-90[![](img/6-5/2-9-rl.png)]]

???
Can Also do Multimodal RLHF
---
# 思维链推理

.center[.width-100[![](img/6-5/16-cot.png)]]

???
Multimodal Chain of Thought • Plug and Play style
思维链推理
.center[.width-100[![](img/6-5/16-cot2.png)]]

???
Multimodal Chain of Thought • Plug and Play style
---
# Instruct-BLIP
- 任务和数据点采样
- 将学术数据集转换为指令

.center[.width-100[![](img/6-5/18-2.png)]]

???
Instruct-BLIP • Task and datapoint sampling • Convert academic datasets into instructions
---
# 各种学术领域的数据集
- 几何、艺术和设计
- 图像类型：图表、表格、绘图、化学结构
- 专业技能：数学方程、科学公式

.center[.width-100[![](img/6-5/18-edu.png)]]

???
Applications to Domains/Tasks mmmu-benchmark.github.io/ LLM Innovation Multimodality Medical: Med-LLaVA PMC-VQA
mmmu-benchmark.github.io/LLM 创新多模态医疗：Med-LLaVA PMC-VQA

医疗图像问答

.center[.width-90[![](img/6-5/18-medical.png)]]

???
Domains - pathology, geometry, art and design， Image types - diagrams, tables, plots, chemical structures，Expert skill - Mathematical equations, science formula
---
# 其它各种多模应用

.center[.width-100[![](img/6-5/18-misc-app.png)]]

???
各种应用
---
# 语音问答

语言用户交互

.center[.width-90[![](img/6-5/19-speech.png)]]

???
Speech-GPT
---
# 跨模态大语言模型

X-LLM

.center[.width-90[![](img/6-5/20-xllm.png)]]

???
X-LLM
---
# 多模态情境学习

<!-- In-context learning -->

.center[.width-100[![](img/6-5/21-multimodal-icl.png)]]

???
Multimodal In-context learning
---
# 多模推理

.center[.width-110[![](img/6-5/21-reason.png)]]

???
多模推理
---
# 内容
- 多模融合
- 图像文本对齐
- 图像问答
- .red[图像生成]

---
# 图像生成

四种方法

.center[.width-100[![](img/6-5/140-0-gen.png)]]

???
3）Rise of image generation (VAEs, GANs, etc.)
---
# GAN

敌对网络生成

.center[.width-90[![](img/6-3/140-1-gan.png)]]

???
GAN
---
# 扩散模型

加噪和去噪

.center[.width-110[![](img/6-5/140-3-diffusion.png)]]

???
Diffusion：https://cvpr2022-tutorial-diffusion-models.github.io/
https://cvpr2022-tutorial-diffusion-models.github.io/
---
# 文本到图像生成
- DALL-E
  - 构建在预训练的 CLIP 模型之上
  - 提供文本和图像的表示
  - 图像使用“扩散模型”生成

.center[.width-90[![](img/6-5/140-5-dall-e.png)]]

???
Text to Image Generation：DALL-E，built on top of a pre-trained CLIP model. This frozen model provides the representations of text and images。First, a text prompt is input into a text encoder that is trained to map the prompt to a representation space. A prior maps the text encoding to a corresponding image encoding that captures the semantic information of the prompt contained in the text encoding. Finally, an image decoder stochastically generates an image which is a visual manifestation of this semantic information. Both modules are implemented using “diffusion models”.
---
# DALL-E 训练方法
- 
  - 首先，将文本提示输入到文本编码器中，文本编码器经过训练，将提示映射到表示空间
  - 然后，通过先验，将文本编码映射到相应的图像编码，该图像编码捕获文本编码中包含的提示的语义信息
  - 最后，图像解码器随机生成图像，该图像是该语义信息的视觉表现

.center[.width-90[![](img/6-5/140-5-dall-e.png)]]

---
# Imagen
- 比 DALL-E 简单
- 冻结的语言模型，为所有扩散模型提供文本嵌入
  - T5-XXL 作为文本编码器，比 CLIP 编码器性能好
- 级联扩散模型
  - 生成高质量图像

---
# Imagen

.center[.width-80[![](img/6-5/140-6-imagen.png)]]

???
Imagen ▪ Simpler than DALL-E ▪ Key components: o Frozen language model providing text embeddings to all diffusion models. • Human raters prefer T5-XXL as the text encoder over CLIP encoder. o Cascaded diffusion models providing effective way to generate high-quality images.
---
# Imagen 生成效果

.center[.width-100[![](img/6-5/140-7-imagen.png)]]

???
Imagen
---
# 文生视频

.center[.width-100[![](img/6-5/140-8-text2video.png)]]

???
Text to video
