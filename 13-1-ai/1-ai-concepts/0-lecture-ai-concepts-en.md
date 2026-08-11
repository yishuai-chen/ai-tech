class: middle, center

# Introduction

#### Machine Learning & Artificial Intelligence

Chen Yishuai

[yschen@bjtu.edu.cn](mailto:yschen@bjtu.edu.cn)

.footnote[Network Intelligence Lab]

Network Intelligence Lab of Beijing Jiaotong University
---
# Content

- Definition
- History
- Type
- Application
- Concerns
---
# Content

- .red[Definition]
- History
- Type
- Application
- Concerns

---
class: middle, center
# Artificial Intelligence

## AI

---
class: middle, center

# What is Intelligence?
---
# Intelligence

- Ability to acquire and apply knowledge and skills.
  - Understanding: text, vision
  - Communication: text, voice
  - Planning: design, planning
  - Learning: knowledge, imitation

---
class: middle, center
# Artificial Intelligence

Make Computers as *Smart* as Human

---
# Artificial Intelligence
Make people think they are talking to people

.center[.width-90[![](img/0-3/turing-test1.png)]]

???
.smaller[
- Question: Please write me a sonnet on the subject of the Forth Bridge.
- Answer: Count me out on this one. I never could write poetry.
- Question: Add 34957 to 70764.
- Answer: pause for about 30 seconds . . . 105621.
- Question: Do you play chess?
- Answer: Yes.
- Question: My King is on the K1 square, and I have no other pieces. You have only your King on the K6 square and a Rook on the R1 square. Your move.
- Answer: after a pause of about 15 seconds . . . Rook to R8, checkmate.
]
# Turing Test (2)
.center[.width-100[![](img/0-3/turingtest2.png)]]

???
https://www.yicai.com/news/5314066.html

---
# Turing Test (2)
.smaller[
- Question: In the first line of the sonnet which reads “Shall I compare thee to a summer’s day,” would not “a spring day” do as well or better?
- Answer: It wouldn’t scan.
- Question: How about “a winter’s day”? That would scan all right.
- Answer: Yes, but nobody wants to be compared to a winter’s day.
- Question: Would you say Mr. Pickwick reminded you of Christmas?
- Answer: In a way.
- Question: Yet Christmas is a winter’s day, and I don’t think Mr. Pickwick would mind the comparison.
- Answer: I don’t think you’re serious. By a winter’s day one means a typical winter’s day, rather than a special one like Christmas.
]
---
# Review

- What is AI?
  - Make Computers as *Smart* as Human
- What is turing test?
  - Make people think they are talking to people

---
# Content

- Definition
- .red[History]
- Type
- Application
- Concerns
---
class: middle, center

# 60 Years of Artificial Intelligence

1956 to present
---
class: middle, center

# 1956-1974

## First wave
---
# 1956 Dartmouth conference

* Introduced the term "artificial intelligence"

.center[.width-100[![](img/0-9/dartmouth-ai.png)]]

---
# 1957 Perceptron model

.center[.width-100[![](img/0-3/perceptron.jpg)]]
1967, Marvin Minsky: AI can be solved in one generation
---
# ELIZA Dialogue robot

.center[.width-100[![](img/0-9/ELIZA_conversation.jpg)]]
???
http://blog.sciencenet.cn/blog-77605-446185.html
---
# ELIZA Dialogue robot
.smallest[
- ELIZA: Please tell me what’s been bothering you.
- ME:   Oh, hello, ELIZA.  It’s been a long time.
- ELIZA: Hi. What seems to be your problem ?
- ME:   Lately, I’ve been feeling a little depressed.
- ELIZA: And how do you feel right now ?
- ME:   I feel sad, but relieved to be writing.
- ELIZA: Of what does feeling sad remind you ?
- ME:   Well, I’m an alcoholic, and I’ve been sober for a long time, but I drank yesterday.  And then I decided to stop drinking again. But still; that makes me feel sad.
- ELIZA: Is it because you are an alcoholic that you came to me ?
- ME:   I suppose that that’s one of the reasons.
- ELIZA: Can you elaborate on that ?
- ME:   I mean, it’s not the only reason, but alcoholism is a primary thing that has messed up my life.
- ELIZA: That’s quite interesting.
- ME:   …Thank you.
]

???
魏泽鲍姆在1966年1月发表的一篇论文中介绍了自己编写的这个程序，并举例说明它是如何工作的。如果有人输入“I am very unhappy these days” (我这些日子很不快乐) 这句话，计算机只要识别“I am”这个短语通常用于描述说话者的当前情形或精神状态就可以了。计算机随后会对这句话进行改造，把它变成一句回应“How long have you been very unhappy these days” (你这些日子很不快乐有多久了) 。魏泽鲍姆解释说，程序首先“对原始语句”应用“一种模板，模板中的部分内容和‘I am’这两个单词相匹配，模板中的剩余部分把‘very unhappy these days’这些单词分离出来”。然后程序使用一个算法上的“重组工具包”，按照模板格式裁剪句子内容。“任何具有‘I am BLAH’格式的句子”都会被“转换为‘How long have you been BLAH’，这种转换跟BLAH的含义无关”，这样的规则包含在程序算法当中。

魏泽鲍姆把他的软件程序命名为ELIZA，取自英国作家萧伯纳《卖花女》中的伦敦女孩伊莱扎的名字。在小说中，伊莱扎在傲慢的语言学教授亨利希金斯辅导下，学说正确的英语。为了让模拟交谈更有趣，魏泽鲍姆还给这个人工谈话者安排了一个角色——心理医生罗杰斯。根据魏泽鲍姆后来发表的文章中的解释，选择这个名字是有现实意义的。20世纪40年代，心理学家卡尔罗杰斯 (Carl Rogers) 开发了一套心理治疗技术。采用罗氏治疗法治疗心理疾病时，心理医生在跟病人交谈的过程中，假装自己对这个世界一无所知。在大部分情况下，他们只是简单模仿病人的说法，以开放式的陈词滥调回应病人。知道心理医师的无知是假装的之后，病人就不会把“各种各样的背景知识、深刻洞见和推理能力”归因于他们的治疗师了。魏泽鲍姆认识到，罗氏治疗法中的医师角色对ELIZA具有“至关重要的心理效用”: 它表明程序的虚无性会掩盖某些真正的智能。
---
# ELIZA Dialogue Robot

.center[.width-100[![](img/0-3/eliza.png)]]

---
class: middle, center

# First winter

## 1974-1980

---
# Fall of Perceptron

- Perceptron’s limitations are discovered
  - Marvin Minsky & Seymour Papert (1969). Perceptrons, MIT Press, Cambridge, MA.
  - Unless input categories were “linearly separable”, a perceptron could not learn to discriminate between them.
- Many important categories were not linearly separable
  - E.g., those inputs to an XOR gate that give an output of 1 (namely 10 & 01) are not linearly separable from those that do not (00 & 11).

---
# First winter: 1974-1980

- Artificial intelligence is gradually being ignored
- Funding disappear

.center[.width-80[![](img/0-3/aiwinter_clown2.png)]]

---
# 1980-1987: Expert System

- Learn experts' behavior and decisions
- Extract rules and build expert systems

.center[.width-100[![](img/0-9/medical_expert_system.png)]]

---
# Second winter: 1987-1993

- Too complex to extract rules and build systems
  - Some rules cannot be written
- Performance is below expectations

.center[.width-60[![](img/0-3/AI-winter.jpg)]]

---
# 1993 until now

* Machine learning
* Deep learning
* Computer vision
* AlphaGo

---
class: middle, center

.center[.width-90[![](img/0-9/turing-award.jpg)]]

---
# Content

- Definition
- History
- .red[Type]
- Application
- Concerns

---
class: middle, center

# Methods

---
# Methods

- Machine Learning
- Searching
- Reasoning
  * Symbolic reasoning
  * Logical reasoning
- Statistics

---
class: middle, center
# Human *Learning*
# Machine .red[Learning]

---
class: middle, center

# Machine learning

Arthur Samuel，1959

> “Field of study that gives computers the ability to *learn* .red[without being explicitly programmed]”

---
class: middle, center

# Machine learning

Tom Mitchell, 1998

> “Well posed Learning Problem: A computer program is said to *learn from experience* E with respect to some task T and some performance measure P, if its performance on T, as measured by P, improves with experience E.”

---
# Experience is Data

- Learn from Historical Data
  - Trend
  - Predict based on this trend

.center[.width-70[![](../2-machine-learning/img/1-1/lr.png)]]

---
# Learn from Historical Data

- Trend and Seasonality

.center[.width-100[![](img/0-3/prophet.png)]]

---
class: middle, center

# Eight Typical Machine Learning Tasks

---
class: middle, center

# 1) Regression

Predict "numerical" value

---
# Predict House Price

- Based on
  - Number of rooms
  - Distance to city center
  - etc.

.center[.width-60[![](img/0-3/house-price.png)]]

---
# Data

.center[.width-110[![](img/0-3/house-feature.png)]]

---
# Linear Regression

.center[.width-90[![](../2-machine-learning/img/1-5/cancer-lr.png)]]
- $ y = ax + b $, $a$ and $b$ are model parameters
- Learn $a$ and $b$ based on data

<!-- ---
# Stock Market Forecast
Moutai stock price and average target price

.center[.width-100[![](img/0-3/maotai.png)]] -->
<!-- ---
# Warming the World

- Earth has warmed 1.4 degrees Fahrenheit since 1880

.center[.width-100[![](img/0-3/temprature.png)]]

- How to predict? -->

<!-- ---
class: middle, center
# Linear Regression Model

.center[.width-60[![](../2-machine-learning/img/1-1/lr.png)]] -->
<!-- .center[Straight Line] -->

---
# Non-Linear Regression

.center[.width-80[![](img/0-7/mobility_nonlinear.png)]]

- $ y = ax + bx^2 + cx^3 $, $a, b, c$ are model parameters
- Learn $a, b, c$ based on data

---
# Comparison

- Linear Regression: Line
- Non-Linear Regression: Curve

.center[.width-80[![](../2-machine-learning/img/1-13/poly-1.jpg)]]

---
# Discussion

- What regression task in you mind?

.center[.width-60[![](img/0-3/house-price.png)]]

---
# Discussion

- What are its related factors?

.center[.width-90[![](img/0-3/house-feature.png)]]
---
# Discussion
- Linear model or non-linear model?

.center[.width-70[![](../2-machine-learning/img/1-13/poly-1.jpg)]]
---
class: middle, center

# 2) Classification

Predict "Categorical" values

???
Classification

- Image classification
- Text classification
- Audio classification
- etc.
---
# Value-based classification

- Cold or Hot?
.center[.width-80[![](../2-machine-learning/img/1-1/weather.jpeg)]]
.center[Threshold-based Model: $x > 60$F ?]

???

Text Classification

Spam Mail

Review

Reading & comprehension
---
# Spam Mail Classification
* Input
  * Sending time
  * From
  * Key words: .red[free, prize]
* Output
  * spam or not?

.center[.width-30[![](img/0-3/spam.png)]]

---
# Neuron Classification Model
* Neurons (brain cells) are connected through synapses
* The brain constantly creates, strengthens, and weakens these connections

.center[.width-60[![](../2-machine-learning/img/1-7/nuron.jpg)]]

---
# Perceptron Model I
- Linear weighted sum of inputs
  - Neuron input: $x_i$
  - Connection weight: $w_i$
  - Sum: $w_1 x_1 + w_2 x_2 + b$

.center[.width-40[![](../2-machine-learning/img/1-1/neuron2.jpg)]]
---
# Perceptron Model II
- Nonlinear activation function
.center[.width-90[![](../2-machine-learning/img/1-1/activation-grad-relu.jpg)]]
.center[$\sigma(x): x \geq 0$]
---
# Perceptron Model
- Input linear weighting sum
- Non-linear activation function <br>
<br>
.center[.width-80[![](../2-machine-learning/img/1-1/logistic-neuron.jpg)]]
$$ f(x): w_1 x_1 + w_2 x_2 + b \geq 0 $$
---
# Perceptron Classification
- Linear separation

.center[.width-80[![](../2-machine-learning/img/1-1/perceptron1.jpg)]]
$$ w_1 x_1 + w_2 x_2 + b \geq 0 $$

---
# Implementation

.center[.width-100[![](../2-machine-learning/img/1-7/perceptron.jpg)]]

---
# Implementation
.center[.width-60[![](../2-machine-learning/img/1-1/perceptron2.jpg)]]
---
class: middle, center
# Model Training Method
Learn from mistakes

???
* 涉及到一点代数和向量的知识
* 简单的例子:
  * 把一个直角坐标系里画满数据的坐标，然后在上面放上一个指针，这个指针的位置是会根据数据的对或者错更改位置的，这也是人工智能的本质。
---
# Brain Learning Process
* Continuously create, strengthen, and weaken connections between neurons based on experimental results
* i.e., .red[adjust the weight of the connection: $w$]

.center[.width-60[![](../2-machine-learning/img/1-7/nuron.jpg)]]
---
# Machine Learning Process
- An error occurred, adjusting model parameters $w$ backwards
<br>
<br>
.center[.width-100[![](../2-machine-learning/img/1-1/image_ml_2.jpg)]]
---
# Perceptron Learning Process
- Find errors, adjust weight $w$ to reduce errors
$$ w_1 x_1 + w_2 x_2 + b \geq 0 $$
.center[.width-70[![](../2-machine-learning/img/1-1/knobs.jpg)]]
---
# Perceptron Learning Process
- Adjust $w$ <=> adjust decision boundaries
<br>

.center[.width-80[![](../2-machine-learning/img/1-1/perceptron1.jpg)]]
$$ y = \sigma (w_1 x_1 + w_2 x_2 + b) $$
---
# SVM
- Support Vector Machines
  - Adjust decision boundaries. Not only avoid mistakes, the farther the two sides are, the better

.center[.width-70[![](img/0-3/svm.png)]]

???
SVM: Support-vector machine
$$ y (\vec{w} * \vec{x} - b ) \geq 1$$
<!-- .center[.width-100[![](../2-machine-learning/img/1-9/svm.jpg)]] -->

---
# Forward Neural Network
<!-- Input layer, hidden layer, output layer -->

<br>
.center[.width-70[![](../2-machine-learning/img/1-1/nn_basic_arch.jpg)]]

.center[Hidden and output layer units: *perceptron*]

---
# Deep Neural Network
<br>
.center[.width-100[![](../2-machine-learning/img/3-2/ffn.png)]]
.center[Multiple hidden layers]
---
# Benefits of Depth
Generally, the deeper, the stronger the model
<br>
<br>
.center[.width-100[![](../2-machine-learning/img/3-2/depth-2-vs-depth-1.jpg)]]
---
# FNN Experiments
- Browser-based TensorFlow experiments
- http://playground.tensorflow.org

.center[.width-90[![](../2-machine-learning/img/3-2/tfplayground.png)]]

---
class: middle, center

# More Text Classification Examples

### Sentiment Classification

### Question - Answer

---
# Sentiment Classification

- IMDB Review, 50000 reviews in English
   - positive or negative

.center[.width-100[![](img/0-3/imdb.png)]]
[IMDB User Review](https://www.imdb.com/title/tt6751668/reviews?ref_=tt_ql_3)

[Dataset](https://ai.stanford.edu/~amaas/data/sentiment/)

---
# Data

.center[.width-80[![](img/0-3/imdb2.png)]]

---
# Question Answering

- Stanford Question Answering Dataset (SQuAD)
  - Reading comprehension dataset
  - Questions posed by crowdworkers on Wikipedia articles
  - Answer is a segment of text, or span, from the reading passage, or might be unanswerable.
- Classification problem
  - .red[Is this word the answer?]

[SQuAD Website](https://rajpurkar.github.io/SQuAD-explorer/)

---
# Data

- Text
  - Tesla gained experience in telephony and electrical engineering before emigrating to the United States in .red[1884] to work for Thomas Edison in New York City. He soon struck out on his own with financial backers, setting up laboratories and companies to develop a range of electrical devices.
- Question
  - In what year did Nikola Tesla emigrate to the United States?
- Answer
  - 1884

---
# Deep Learning Text Model

.center[.width-110[![](img/0-3/bert-intro.jpg)]]
.center[IMDB Sentiment Classification: BERT 93.46%]

---
# BERT for SQuAD

.center[.width-60[![](img/0-3/bert-squad.jpeg)]]

.center[BERT: 88.5%]

---
# Discussion

- Classification is to learn "Categories"
  - Cats🐱 vs Dogs🐶
  - Spam or not
- Any classification tasks in your mind?
  - Share it with us?

---
class: middle, center

# Classification Metrics

### Confusion Matrix

<!-- - True Negative
- False Positive
- False Negative
- True Positive -->

---
# Confusion Matrix

<!-- .center[.width-50[![](img/0-3/confusion_matrix.jpg)]] -->

.center[.width-90[![](img/0-3/confusion-matrix2.png)]]

---
# Example

.center[.width-100[![](img/0-3/confusion-matrix.jpg)]]

---
# Discussion

- When we predict that someone is positive and the actual result from the blood test is positive
  - True Positives (TP) or False Positives (FP)?
- When we predict that someone is negative and the actual result from the blood test is negative.
  - ?

---
# Discussion

- Review
  - Classification: predict .red[categorical] label
  - Regression: predict .red[numerical] label
- Consider weather forecast
- *classification* or *regression* ?
  - Forecasting up or down
  - Forecasting temperature

---
class: middle, center

# 3) Ranking
---
# Ranking

- Sort through options to find the most relevant results
- Central part of information retrieval
  - Document retrieval
  - Online advertising

.center[.width-50[![](img/0-3/rank.jpg)]]

---
# Search Engine
.center[.width-100[![](img/0-3/google-licai.png)]]
---
# Ranking Features

- Google 2016
  - Hyperlinks: 29％
  - Regularly produced, original content: 23％
  - Keywords in meta info, titles, tags: 8％
  - Response speed on mobile phone and tablet: 8％
  - Landing pages optimized for conversions: 8％
  - Clean code: 6％
  - Website access speed: 5％
  - Popularity in social networks: 4％
  - Age: 4％

???
https://firstpagesage.com/seo-blog/seo-basics/2016-guide-google-algorithm-ranking-factors/
https://optinmonster.com/seo-ranking-factors/
---
# PageRank
Random access to all hyperlinks, the probability of coming to a page

.center[.width-70[![](img/0-3/PageRanks.jpg)]]

---
class: middle, center

# 4) Recommendation
---
# Product Recommendation

.center[.width-100[![](img/0-3/taobao1.jpg)]]
---
# News Recommendation

.center[.width-70[![](img/0-3/toutiao.jpg)]]

---
# Efficiency

- Personalized product recommendations dramatically increase AOV (average order value)
  - Saleforce: 4.5x more likely to add items to cart

.center[.width-90[![](img/0-3/product-recom.png)]]


???
This number multiplies by 369% when prospects engage with a single recommendation. The effect continues to climb until tapering off around 5 clicks.

Value

- Saleforce
  - Shoppers that clicked on recommendations are 4.5x more likely to add items to cart
  - 4.5x more likely to complete their purchase.

---
# Content-based Recommendation

.center[.width-80[![](img/0-3/content-recommendation.png)]]

---
# News Recommendation

.center[.width-90[![](img/0-3/news-recom.png)]]

---
# Collaborative Filtering
- User-based
  * Find people with similar interests (.red[share items]) as you
  * Recommend his favorite to you
.center[.width-100[![](img/0-3/cf.jpeg)]]

---
# Collaborative Filtering
- Item-based
  * Find movies similar to those you liked (.red[share users])
  * Recommend them to you
.center[.width-100[![](img/0-3/cf.jpeg)]]

???

User-based
.center[.width-60[![](img/0-3/cf2.png)]]
.center[Who has same interest as user E? Who has the opposite?]

Collaborative Filtering: Item-based
.center[.width-60[![](img/0-3/cf2.png)]]
.center[What has same user distribution as "Video"? What has the opposite?] -->

Recommendation (Deep Learning)
.center[.width-70[![](img/0-3/youtube-neural-recsys.jpg)]]
---
# Netflix 1M Prize

- Improve accuracy of rating predictions

.center[.width-100[![](img/0-3/netflix-1m.png)]]

---
# Netflix 1M Prize

- Highly engaged research community

.center[.width-100[![](img/0-3/netflix-1m2.jpg)]]

---
# Metric

- CTR = No. of Clicks/No. of Impressions

.center[.width-80[![](img/0-3/ctr.jpeg)]]

---
# Quiz

- User-based or item-based collaborative filtering?
  * Find people with similar interests as you, recommend his favorite to you
  * Find movies similar to those you liked, recommend them to you

---
class: middle, center

# 5) Clustering

---
# Clustering

.center[Clustered samples as a class]

.center[.width-100[![](img/0-7/clustering.png)]]

---
# Clustering

Need specify number of clusters: 3

.center[.width-110[![](../2-machine-learning/img/1-3/k-means.png)]]
---
# K-Means Clustering Method

- Randomly initialize cluster centroids
- Repeat until convergence
  - Assign observations to the closest centroid
  - Recalculate centroids

.center[.width-100[![](img/0-3/kmeans.png)]]
---
# K-Means Clustering Method

.center[.width-70[![](img/0-3/kmeans.png)]]

---
# Understanding Results

- After clustering, observe each cluster to get its meaning
  - The result might look like this:

.center[.width-80[![](../2-machine-learning/img/1-1/unsuper.png)]]

---
class: middle, center

# 6) Representation

Represent complex data as mathematical vectors
---
# Word Representation

Word positions indicate their meaning

.center[.width-100[![](img/0-3/word2vec2.png)]]
---
# Word Representation

The distance vector between two words indicates their semantic relationship
- Gender relationship
- Singular and plural relations

.center[.width-100[![](img/0-7/king_queen.jpg)]]
---
# Image Representation
Picture position indicates their content

.center[.width-50[![](img/0-3/mnist_tsne.jpg)]]

.center[MNIST 0-9 digit pictures, clustered into 10 clusters]

---
# Document Representation

Find similar document better

.center[.width-100[![](img/0-3/doc2vec.jpg)]]

---
class: middle, center

# 7) Structured Prediction

Leveraging structured information
---
# Structured data

- Data that consists of several parts
  - Not only the parts themselves contain information
  - But also the way in which the parts belong together
- Text, Image, Documents are type of structured data

.center[.width-100[![](img/0-3/structured-data.png)]]

---
# Speech Recognition
- The next word depends on the previous words
- Therefore, you can use the previous words to predict the next word

.center[.width-80[![](img/0-3/speech.jpg)]]
---
# Man-machine dialogue

.center[.width-100[![](img/0-3/nlp2.jpg)]]
---
# Auto Translation

- Video: ASR speech translation and synthesis

<!-- .center[
<video width="600" controls>
    <source src="video/0-3/asr-2012.mp4" type="video/mp4">
</video>
] -->

<div class="aspect-ratio">
    <!-- <iframe src="//player.bilibili.com/player.html?aid=24287094&cid=40734416&page=1" scrolling="yes" border="0" frameborder="no" framespacing="1" allowfullscreen="true"></iframe> -->
    <iframe src="//player.bilibili.com/player.html?aid=54906064&cid=96019207&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

---
class: middle, center

# 8) Reinforcement Learning

Learning based on the rewards received
---
# Reward-Based Learning

- No labeled data set
- There is a reward
- Learning based on the rewards received
- Goal: maximize reward

.center[.width-60[![](../2-machine-learning/img/1-1/rl1.png)]]
---
# Reinforcement Learning

- Make a lot of experiments
- Don't be afraid to jump into the fire pit
- Replay

.center[.width-70[![](../2-machine-learning/img/1-1/rl3.png)]]
---
# Reinforcement Learning

- Keep trying
- Get the "value" of each position
- Or get the best action in every position

.center[.width-80[![](../2-machine-learning/img/1-1/rl.png)]]
---
# Application

- Robot
- Game
- Automatic control
---
class: middle, center
# Game

Video: OpenAI Dota
---
class: middle, center

# Walk

Video: DeepMind Walk
---
class: middle, center
# Robot

Video: RoboCup 2018

---
# Review

- Machine Learning Tasks
  1. Classification
  2. Regression
  3. Ranking
  4. Recommendation
  5. Clustering
  6. Representation
  7. Structured prediction
  8. Reinforcement learning

---
# Content

- Definition
- History
- Type
- .red[Application]
- Concerns

---
class: middle, center
# Application
---
class: middle,center
# Generating Image Descriptions (2015)
<!-- <video width="700" controls>
    <source src="../3-computer-vision/video/6-3/caption-2015.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54906321&cid=96021881&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
<!-- .center[.width-100[![](../3-computer-vision/img/6-1/caption1.jpg)]] -->
<!-- .center[.width-100[![](../3-computer-vision/img/6-1/captioning_model.jpg)]] -->
---
# Object Detection & Recognition

.center[.width-100[![](../3-computer-vision/img/6-1/dataset-examples.png)]]
---
# Image
.center[.width-100[![](../3-computer-vision/img/6-1/dog_small.jpg)]]
---
# Object Detection
.center[.width-100[![](../3-computer-vision/img/6-3/dog.jpg)]]
---
# Object Detection
.center[.width-70[![](../3-computer-vision/img/6-1/localisationresults.jpg)]]
---
class: middle, center
# Segmentation
<!-- <video width="700" controls>
    <source src="../3-computer-vision/video/6-3/5-seg-2017.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907833&cid=96023749&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

---
# Segmentation
.center[.width-100[![](../3-computer-vision/img/6-7/maskrcnn.gif)]]
---
# Photo Effects
.center[.width-100[![](../3-computer-vision/img/6-1/maskrcnn-project_shiny1.jpg)]]

???
https://github.com/matterport/Mask_RCNN
---
# Tracking and Coloring Object
.center[.width-60[![](../3-computer-vision/img/6-1/maskrcnn-balloon_color_splash.gif)]]
---
# 3D Buildings
.center[.width-100[![](../3-computer-vision/img/6-1/maskrcnn-project_3dbuildings.png)]]
---
# Face Detection
.center[.width-90[![](../3-computer-vision/img/6-1/face-challenge.png)]]
---
# Face Recognition
- Face recognition technology finds suspect in Maryland shootings
- Pop star Taylor Swift, filtering fans and followers at concerts
- Shelter tracks use of shelters
---
# Pose Detection and Recognition

.center[.width-80[![](../3-computer-vision/img/6-3/instance-segmentation.jpg)]]
---
# Emotion

.center[.width-100[![](../3-computer-vision/img/6-1/emotion.jpg)]]
---
# Traffic Flow Counting

.center[.width-100[![](../3-computer-vision/img/6-5/retinanet.gif)]]

???
https://towardsdatascience.com/review-retinanet-focal-loss-object-detection-38fba6afabe4

---
class: middle, center
# Traffic Flow Counting

<!-- <video width="700" controls>
    <source src="../3-computer-vision/video/6-9/3-traffic-count.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907357&cid=96026074&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
class: middle, center
# Traffic Flow Counting

<!-- <video width="700" controls>
    <source src="../3-computer-vision/video/6-9/4-traffic-count2.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907492&cid=96024461&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
# Traffic Signal Recognition

.center[.width-90[![](../3-computer-vision/img/6-7/traffic-challenge.png)]]
---
class: middle, center
# Rail Recognition
<!-- <video width="700" controls>
    <source src="../3-computer-vision/video/6-5/1-railway.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907949&cid=96020491&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
class: middle, center
# Crossing Monitoring
<!-- <video width="700" controls>
    <source src="../3-computer-vision/video/6-5/2-crossing.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907949&cid=96020491&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
# Text Recognition
.center[.width-100[![](../3-computer-vision/img/6-1/text-challenge.png)]]
---
# Industrial Robot
.center[.width-100[![](../3-computer-vision/img/6-1/maskrcnn-video.gif)]]
---
class: middle, center
# Folding laundry (2010)
<!-- <video width="700" controls>
    <source src="../3-computer-vision/video/6-7/22-towel-2010.mp4" type="video/mp4">
</video> -->

<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907629&cid=96020505&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
class: middle, center
# Driving a car (2016)

Video: Driving a car

<!-- <video width="700" controls>
    <source src="../3-computer-vision/video/6-9/21-car-2016.mp4" type="video/mp4">
</video> -->
---
class: middle, center
# Learning to sort waste
<!-- <video width="700" controls>
    <source src="../3-computer-vision/video/6-9/23-waste-0-2018.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907070&cid=96020544&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
Norman Marlier, ULiège, 2018
---
class: middle, center
# Games
.center[.width-100[![](img/0-3/games.jpg)]]
---
# Atari

Reinforcement learning

.center[.width-100[![](img/0-3/rl.jpg)]]
---
class: middle, center
# Atari
<!-- <video width="400" controls>
    <source src="video/0-9/atari.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54906213&cid=96020411&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
# AlphaGo
.center[.width-100[![](img/0-9/alphago.jpg)]]

Video: Beat the best human Go players (2016)
<!-- <video width="600" controls>
    <source src="video/0-9/go-2016.mp4" type="video/mp4">
</video> -->

---
# Content

- Definition
- History
- Type
- Application
- .red[Concerns]

---
class: middle, center
# Concerns
Accuracy, privacy protection, fairness
---
# Accuracy
- Tesla's autonomous driving system fails to identify white vans

.center[.width-90[![](../3-computer-vision/img/6-3/crash.jpg)]]
---
# Accuracy
.center[.width-50[![](../3-computer-vision/img/6-3/crash2.jpg)]]
<!-- ---
# Misidentification Causes Public Outrage
Recognize people as gorillas

.center[.width-70[![](../3-computer-vision/img/6-1/gorillas.jpg)]] -->
---
# Privacy
- On May 14, 2019, the San Francisco City Supervisory Commission passed a decree by 8 votes to 1 to ban city workers from purchasing and using face recognition technology
- Face recognition technology tends to endanger civil rights and civil liberties far more than its claimed benefits. This technology will exacerbate racial inequalities and threaten our ability to live without long-term government surveillance.
---
# Quiz
- In reality, what problems should be paid attention to in the application of computer vision technology?
---
# Quiz
- Give examples of computer vision applications you might need at work
---
# Quiz
- Deep learning brings major breakthroughs in the field of images, please give an example that impresses you

---
# Summary

- Definition
- History
- Type
- Application
- Concerns