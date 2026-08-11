class: middle, center

# Algorithm

#### Introduction To Artificial Intelligence

Chen Yishuai

[yschen@bjtu.edu.cn](mailto:yschen@bjtu.edu.cn)

.footnote[Network Intelligence Lab]

School of Electronic Information Engineering, Beijing Jiaotong University
---
# Content
- Introduction
- Machine learning model
- Deep learning model
- Model training
- Model selection
---
# Example: Objection Recognition

.center[.width-90[![](img/1-1/twocats_detec.jpg)]]

---
# What is a Cat?
* Cat = "four legs" + "beard"
- Break down into a series of sub-problems
  * Find four legs
  * Find a beard

---
# Sub-Problems
Find the edge, extract the cat from the background

.center[.width-80[![](img/1-1/twocats_segm.jpg)]]
---
# Machine Learning Methods

* No need to give clear rules for "what a cat is"
  * Give the computer many pictures of cats, and many pictures of other objects (dogs, cars, ...)
  * The computer learns "what a cat is" from the *data*
* Performance
  * Better than human recognition
---
# Traditional Machine Learning Methods

* Feature extraction
* Machine learning

.center[.width-100[![](img/1-1/image_ml.jpg)]]
---
# Deep Learning Methods
- No specific feature extraction step
- Send the raw data directly to the multilayer neural network for learning
- Error occurred, adjust the model parameters

.center[.width-100[![](img/1-1/image_dl.jpg)]]

---
# Algorithms
- Supervised
- Unsupervised
- Semi-supervised
- Reinforcement learning
---
# Supervised
.center[.width-100[![](img/1-3/sup-unsup.jpg)]]

.center[Labeled correct answers, e.g., picture categories]
.center[Learn a model to obtain correct answer]
---
# Unsupervised

.center[.width-100[![](img/1-3/sup-unsup.jpg)]]
.center[No labeled correct answer, e.g., only pictures]
.center[Use algorithm to learn the *data pattern*]
---
class: middle, center

# 1) Supervised Learning

Known correct answer
---
# Supervised Learning

.center[.width-100[![](img/1-1/weather.jpeg)]]
---
# Steps
1. Labeling
2. Training
3. Testing
---
# Preparing Data

1. Collecting data set
2. Labeling
  * Label the pictures: "Cat", "Dog"
3. Divide the data into three parts
    * Training set: training model
    * Validation set: selecting model parameters
    * Testing set: test model accuracy

---
# Variable Selection

- Correlation analysis

.center[.width-40[![](img/1-1/regession-procedure.jpeg)]]

---
# Training Model

1. Training: training the model
2. Validation: selecting model parameters
3. Testing: evaluate the model on the test set

<br>
<!-- .center[.width-100[![](img/1-1/protocol1.jpg)]] -->
<!-- .center[.width-100[![](img/1-1/protocol2.jpg)]] -->
.center[.width-100[![](img/1-1/protocol3.jpg)]]
---
class: middle, center

# 2) Unsupervised learning

Without labels, look for patterns on the data
---
# Unsupervised learning

- Clustering
- Outlier detection
- Auto-encoder
- Principal component analysis
---
# 1) Clustering

Specify number of clusters: 3

.center[.width-110[![](img/1-3/k-means.png)]]
---
# 1) Clustering

- After clustering, observe each cluster to get its meaning
- The result might look like this:

.center[.width-80[![](img/1-1/unsuper.png)]]
---
# 1) Clustering

- The result may also be like this

.center[.width-80[![](img/1-1/unsupervised.png)]]
---
# 2) Outlier Detection

Find outliers, i.e., abnormal points

.center[.width-100[![](img/1-3/outlier_detection.png)]]
---
# 3) Auto-Encoder

- Encoding: get compressed representation of original image
- Decoding: restore original image based on compressed representation

.center[.width-100[![](img/1-3/autoencoder_schema.jpg)]]
---
# 3) Auto-Encoder

- The result of compression is the code of the data obtained by auto-encoding
- Generally, deep neural network is used as encoder and decoder
.center[.width-90[![](img/1-1/autoencoder.jpg)]]
---
# 4) PCA: Principal Component Analysis
- The data information is mainly on its principal component vector
.center[.width-60[![](img/1-1/pca2.png)]]
---
# 4) PCA

- Use PCA to represent 3D data in 2D
- Little information is lost, achieving dimensionality reduction

.center[.width-100[![](img/1-3/pca.png)]]
---
# 4) PCA
Word representation using PCA

.center[.width-90[![](img/1-3/capitals.jpg)]]
---
class: middle, center

# 3) Semi-Supervised Learning
---
# Semi-Supervised Learning

- Labeling is time-consuming and labor-intensive
- Uses a large amount of data without labeling
- Combines a small amount of labeling data to improve performance

.center[.width-30[![](img/1-3/semisupervised_learning.png)]]
---
class: middle, center

# 4) Reinforcement Learning

Learning based on the rewards received
---
# Reward-Based Learning

- No labeled data set
- There is a reward
- Learning based on the rewards received
- Goal: maximize reward

.center[.width-60[![](img/1-1/rl1.png)]]
---
class: middle, center

# Multi-Arm Bandit

.center[.width-100[![](img/1-1/mab.png)]]

Which machine to choose?
---
# Problems

.center[.width-70[![](img/1-1/mab1.png)]]

- "*Utilization*": Play the highest win rate machine ever found
- "*Exploration*": Play on machines that have not been fully explored
---
class: middle, center
# Key

## *Balance* "utilization" & "exploration"

---
# UCB Algorithm
- Upper Confidence Bounds: Upper bound of confidence interval
- Includes average win rate (mean) and exploration space (standard deviation)
- Balance "utilization" and "exploration"

.center[.width-80[![](img/1-1/bern_UCB.png)]]

???
https://lilianweng.github.io/lil-log/2018/01/23/the-multi-armed-bandit-problem-and-its-solutions.html
---
# Reinforcement Learning

- Make a lot of experiments
- Don't be afraid to jump into the fire pit
- Replay

.center[.width-70[![](img/1-1/rl3.png)]]
---
# Reinforcement Learning

- Keep trying
- Get the "value" of each position
- Or get the best action in every position

.center[.width-80[![](img/1-1/rl.png)]]
---
# MDP: Markov Decision Process

.center[.width-100[![](img/1-1/rl2.png)]]
---
# Application

- Robot
- Game
- Automatic control
---
# Game

Video: OpenAI Dota
---
# Walk

Video: DeepMind Walk
---
# Challenge

- Reward is delayed: examination results will not be known until the end of the semester
- Sparse reward feedback: only one final exam per semester
---
# Robot

Video: RoboCup 2018
---

# Summary

1. Supervised learning
  - Known correct answer (label)
1. Unsupervised learning
  - Discovering patterns from data
1. Semi-supervised learning
  - Leverage large amounts of data without labeling
1. Reinforcement Learning
  - Learn by trying
---
class: middle, center
# Model

---
class: middle, center
# Linear Regression

$$ y = ax + b $$

.center[.width-60[![](img/1-1/lr.png)]]
.center[Straight Line]
---
class: middle, center
# Logistic Regression
$$ y = \frac{1}{1+e^{-(ax + b)}} $$
---
# Logistic Regression
- Classification model
- Relationship between exam passing probability and study time
.center[.width-70[![](img/1-1/lreg.jpeg)]]
<!-- Pr(pass) = $\frac{1}{1+e^{-(1.5 * time - 4)}} $ -->
.center[S Curve]
---
class: middle, center
# Perceptron
Model human brain neurons
$$ \vec{w} * \vec{x} \geq b$$

.center[.width-80[![](img/1-7/nuron.jpg)]]
---
# Neuron Model
* Neurons (brain cells) are connected through synapses
* The brain constantly creates, strengthens, and weakens these connections
.center[.width-80[![](img/1-7/perceptron.jpg)]]
---
# Perceptron Model
- Linear weighted sum of inputs
  - Neuron input: $x_i$
  - Connection weight: $w_i$
  - Sum: $w_1 x_1 + w_2 x_2 + b$

.center[.width-40[![](img/1-1/neuron2.jpg)]]
---
# Perceptron Model
- Nonlinear activation function
.center[.width-90[![](img/1-1/activation-grad-relu.jpg)]]
.center[$\sigma(x): x \geq 0$]
---
# Perceptron Model
- Input linear weighting sum
- Non-linear activation function <br>
<br>
.center[.width-80[![](img/1-1/logistic-neuron.jpg)]]
$$ f(x): w_1 x_1 + w_2 x_2 + b \geq 0 $$
---
# Perceptron Model
<br>
.center[.width-80[![](img/1-1/perceptron1.jpg)]]
$$ w_1 x_1 + w_2 x_2 + b \geq 0 $$
---
# Implementation
.center[.width-50[![](img/1-1/perceptron2.jpg)]]

---
.center[.width-110[![](img/1-1/perceptron-failed.jpg)]]

---
# Fall of Perceptron

- NB Minsky and Papert restrict discussion to "linear threshold"
  - Sigmoid threshold functions prevalent in ANN now
- Conclusion?
  - Don’t believe everything you hear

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
* i.e., adjust the weight of the connection: $w$

.center[.width-60[![](img/1-7/nuron.jpg)]]
---
# Machine Learning Process
- An error occurred, adjusting model parameters backwards
<br>
<br>
.center[.width-100[![](img/1-1/image_ml_2.jpg)]]
---
# Perceptron Learning Process
- Find errors, adjust weight $w$ to reduce errors
$$ w_1 x_1 + w_2 x_2 + b \geq 0 $$
.center[.width-70[![](img/1-1/knobs.jpg)]]
---
# Perceptron Learning Process
- Find errors, adjust $w$, adjust decision boundaries
<br>

.center[.width-80[![](img/1-1/perceptron1.jpg)]]
$$ y = \sigma (w_1 x_1 + w_2 x_2 + b) $$
---
# Learning Process
.center[.width-80[![](img/1-1/train_test_set_2d_classification.jpg)]]
---
# SVM
- Support Vector Machines
- Not only avoid mistakes, the farther the two sides are, the better

.center[.width-50[![](img/1-9/SVM_margin.png)]]

???
SVM: Support-vector machine
$$ y (\vec{w} * \vec{x} - b ) \geq 1$$
<!-- .center[.width-100[![](img/1-9/svm.jpg)]] -->
---
# Kernel

Use a non-linear kernel function instead of a vector dot product to support curve boundaries

.center[.width-100[![](img/1-9/Kernel_Machine.png)]]
---
class: middle, center
# Deep Learning
---
# Machine Learning

- First extract image features
- Then learn based on these features

.center[.width-100[![](img/1-1/image_ml.jpg)]]
---
# Deep Learning
- No specific feature extraction step
- Send the raw data directly to the multilayer neural network for learning
- Error occurred, adjust the model parameters

.center[.width-100[![](img/1-1/image_dl.jpg)]]
---
class: middle, center
# Typical Neural Network Structures
FFN、CNN、RNN
---
class: middle, center
# Forward Neural Network
FFN
---
# Forward Neural Network
<!-- Input layer, hidden layer, output layer -->

<br>
.center[.width-70[![](img/1-1/nn_basic_arch.jpg)]]

.center[Hidden and output layer units: *perceptron*]
<!-- Input linear weighting + non-linear activation function output
<br>
<br>
.center[.width-80[![](img/1-1/logistic-neuron.jpg)]]
$$ y = \sigma (w_1 x_1 + w_2 x_2 + b) $$ -->
---
# Activation Function
- ReLU: Rectified Linear Unit
- Sigmoid
- Tanh: Hyperboilic Tangent
---
# ReLU
.center[.width-80[![](img/1-1/activation-relu.jpg)]]
.center[$\sigma(x)$: Rectified Linear Unit]
---
# Sigmoid
.center[.width-80[![](img/1-5/activation-sigmoid.jpg)]]
.center[$\sigma(x)$: S曲线]
---
# Tanh
<!-- .center[.width-100[![](img/1-1/tanh.png)]] -->
<br>
.center[.width-80[![](img/1-1/tanhreal.gif)]]

<br>
.center[$\sigma(x)$: Hyperboilic Tangent]
<!-- ---
# 前向神经元网络
.center[.width-100[![](img/1-1/layer.jpg)]] -->
<!-- ---
# 前向神经元网络
.center[.width-100[![](img/1-1/mlp.jpg)]] -->
<!-- ---
# 1) 前向神经元网络
.center[.width-100[![](img/1-1/bnn.jpg)]] -->
---
# Deep Neural Network
<br>
.center[.width-100[![](img/3-2/ffn.png)]]
.center[Multiple hidden layers]
---
# Benefits of Depth
Generally, the deeper, the stronger the model
<br>
<br>
.center[.width-100[![](img/3-2/depth-2-vs-depth-1.jpg)]]
---
# FNN Experiments
- Browser-based TensorFlow experiments
- http://playground.tensorflow.org

.center[.width-90[![](img/3-2/tfplayground.png)]]
---
class: middle, center
# CNN

## Convolutional Neural Network
---
# 2D Convolution
Multiply corresponding positions, then add

.center[.width-100[![](img/1-1/convExample.png)]]
---
# Image Convolution
The filter *slides* on the picture for convolution.
.center[.width-100[![](img/3-3/convolution-example-matrix.gif)]]
---
# Convolution Pixel Gradient
Select appropriate convolution kernel (filter) to calculate the pixel gradient of the image

.center[.width-100[![](img/3-3/2dgradient.jpg)]]
---
# Convolutional Neural Network
* A special multilayer forward neuron network
* Origin: Handwriting Recognition
* Commonly used in image and vision applications, text processing

<!-- .center[.width-80[![](img/1-1/convnet-pattern.jpg)]] -->
---
# Architecture
.smaller[
- Convolutional layer
  * Convolution + non-linear activation function (such as ReLU)
- Pooling layer
]
.center[.width-90[![](img/1-1/convnet-pattern.jpg)]]
---
# Pooling Layer
Sampling reduces the amount of data

<br>
.center[.width-100[![](img/3-3/maxpool.jpg)]]
<br>
.center[Max Pooling]
---
# Deep CNN
- Send the raw data directly to the multilayer neural network for learning
- Multiple convolution and pooling layers
- An error occurred, adjusting the convolution kernel all the way

<br>
.center[.width-100[![](img/1-1/image_dl.jpg)]]
---
# LeNet
- Handwriting recognition
- 1988, LeCun

<br>
.center[.width-100[![](img/3-3/lenet.jpg)]]
---
# Image Processing Result
After the first layer of convolution and pooling

.center[.width-100[![](img/1-1/after_first_pooling.jpg)]]
---
# Image Processing Result
After the second layer of convolution and pooling

.center[.width-100[![](img/1-1/after_second_pooling.jpg)]]
---
# Deep CNN
- Many layers
- Tens of millions of pixels
- Tens of millions of parameters need to be calculated and adjusted

<br>
.center[.width-100[![](img/1-1/googlenet.jpg)]]
<br>
.center[GoogleNet]
---
# GPU
- Parallel computing with thousands of computing units in GPU
<!-- .center[.width-100[![](img/1-1/gpu_tpu.jpg)]] -->

.center[.width-60[![](img/1-1/titan.jpg)]]
---
# Great Performance Gain

ImageNet object recognition image dataset

.center[.width-100[![](img/1-1/imagenet.jpg)]]
---
# Understanding of CNN
- Extract simple features at the bottom and complex features at the high level

.center[.width-100[![](img/3-3/lecunconv.jpg)]]
---
# CNN Demo
- Andrej Karpathy ConvNetJS
- https://cs.stanford.edu/people/karpathy/convnetjs/demo/mnist.html
- Train CNN in browser, experiment with MNIST handwriting recognition task
---
class: middle, center
# RNN

## Recurrent Neural Network
---
# RNN
* “Memory unit”
* Suitable for processing time series data and natural language processing (NLP) tasks
* Sequence input

<br>
.center[.width-100[![](img/5-3/rnn.png)]]

<!-- # 复习: 通信系统中的卷积码
有记忆

.center[.width-80[![](img/5-3/convolutional_encoder.png)]] -->
---
# LSTM

Long short-term memory unit
.center[.width-70[![](img/5-3/lstm.png)]]
---
# LSTM
- The human brain forgets
- Input gate, output gate, forget gate

.center[.width-80[![](img/1-1/lstm-gate.png)]]
---
.center[.width-90[![](img/5-3/lstm-detail.png)]]
---
# LSTM-based RNN

.center[.width-100[![](img/1-1/lstm1.jpg)]]
---
# Wide Application of RNN

1. Speech recognition
1. Machine translation
1. Text generation
1. Recommendation system
1. Time series prediction

---
## Summary: Deep Learning Models

1. Forward neural network（FFN)
1. Convolutional neural network（CNN)
1. Recurrent neuron network（RNN)
---
class: middle, center

# Progress
---
# Overview
* There are many different types of neural networks
* Each neural network can be used to solve specific AI problems
* This field is growing rapidly
  * Ian Goodfellow invented GAN in 2014
  * Capsule network
---
class: middle, center

# ResNet

## Residual network
---
# ResNet

In general, for deep neural networks, after the number of layers exceeds a certain value, the more layers, the more difficult it is to optimize, and the performance becomes worse.

.center[.width-100[![](img/1-1/plain-deep.png)]]

.center[CIFA-10 dataset]
---
# ResNet

- Residual network
- Add direct link

<br>
.center[.width-60[![](img/1-1/resnet1.png)]]

.center[Residual Network]
---
# ResNet

Support deeper networks for better performance

.center[.width-100[![](img/3-3/resnet.png)]]
---
class: middle, center

# Attention

## Attention mechanism
---
# Attention
- Human's attention is not average
- Give different elements different attention to improve performance

.center[.width-80[![](img/5-5/attention.png)]]
---
# Application of Attention in Image Understanding
Generate a text description of the image

.center[.width-100[![](img/1-1/image-attention.jpeg)]]
---
# Application of Attention in Image Understanding
Match objects in text and images

.center[.width-100[![](img/5-5/visual_attention.jpg)]]
---
class: middle, center

# Transformer

## Avoid RNN structure and use Attention
---
# Transformer
.center[.width-50[![](img/5-7/transformer.jpg)]]

???
http://jalammar.github.io/illustrated-transformer/
---
class: middle, center
# Performance
---
# Performance
- Data
- Model
- Training method
- Optimization
- Parameter tuning
---
class: middle, center
# 1) Data

## Good data is the key to success
---
# Small Amount of Data
Large errors
.center[.width-100[![](img/1-11/poly-N-5.jpg)]]
---
# Data Volume Grows
Model errors decrease
.center[.width-100[![](img/1-11/poly-N-10.jpg)]]
---
# Data Volume Grows
Model errors decrease
.center[.width-100[![](img/1-11/poly-N-50.jpg)]]
---
# Data Volume Grows
Model errors decrease
.center[.width-100[![](img/1-11/poly-N-100.jpg)]]
---
# Data Volume Grows
Model errors decrease
.center[.width-100[![](img/1-1/poly-N-500.jpg)]]
---
# Data Volume Grows
Model errors decrease
.center[.width-100[![](img/1-11/poly-N-1000.jpg)]]
---
class: middle, center
# 2) Model

## Model selection is very important
---
# Underfitting
Too simple model, low capacity, underfitting
.center[.width-100[![](img/1-13/poly-1.jpg)]]
---
# Underfitting
Too simple model, low capacity, underfitting
.center[.width-100[![](img/1-13/poly-2.jpg)]]
---
# Model Capabilities
Moderate model
.center[.width-100[![](img/1-13/poly-3.jpg)]]
---
# Model Capabilities
Moderate model
.center[.width-100[![](img/1-13/poly-4.jpg)]]
---
# Model Capabilities
Moderate model
.center[.width-100[![](img/1-13/poly-5.jpg)]]
---
# Overfitting
Too complex model, capability is too high
.center[.width-100[![](img/1-1/poly-10.jpg)]]
---
# Overfitting
- On the training set, model errors continue to decline as model capability increases
- But the final drop is overfitting
.center[.width-90[![](img/1-1/training-error.jpg)]]
---
# Overfitting
- Overfitting causes model errors to rise incorrectly on test set
.center[.width-100[![](img/1-1/training-test-error.jpg)]]
---
# Model Capabilities
Choosing the right model is very important

.center[.width-100[![](img/1-13/underoverfitting.jpg)]]
---
# Model Selection

* Deep neural network is not the only machine learning algorithm
* You can solve the problem based on a clean data set and simpler algorithms (such as linear regression).
* Occam's Razor Guidelines
---
class: middle, center

# Occam's Razor Guidelines

## Simplicity first

> “The explanation requiring the fewest assumptions is most likely to be correct”
---
# Occam's Razor

- Proposed by 14th-century logician, William of Occam

- "When presented with competing hypotheses that make the same predictions, one should select the solution with the fewest assumptions"
---
class: middle, center
# 3) Training Method

---
# Dropout
- In each round of optimization, some neurons are randomly selected and added to the calculation
- Prevent some neurons from being particularly powerful and dominate

.center[.width-80[![](img/1-13/dropout.jpg)]]
---
# Dropout

.center[.width-80[![](img/1-1/dropout2.jpg)]]
---
class: middle, center
# 4) Optimization

Find the right $w$ to minimize model errors
---
# Gradient Descent

- Find model parameter $w$ with the smallest error
- Positive slope, reduce $w$
- Negative slope, increase $w$

.center[.width-80[![](img/1-15/gd.png)]]
.center[$w$]
---
class: middle, center
# Gradient Descent
<video width="500" controls>
  <source src="video/1-15/opt-gd-easy-0.01.mp4" type="video/mp4">
</video>
---
class: middle, center
# Gradient Descent
<video width="500" controls>
  <source src="video/1-15/opt-gd-difficult-0.4.mp4" type="video/mp4">
</video>
---
class: middle, center
# Adaptive Step Size Selection
<video width="400" controls>
  <source src="video/1-15/opt-adaptive.mp4" type="video/mp4">
</video>
---
class: middle, center
# 5) Parameter Tuning

## Parameters affect model performance
---
# Situation is Complex in High Dimensions

.center[.width-80[![](img/1-15/sgd.png)]]
---
# Adaptive Step Size Selection

.center[.width-100[![](img/1-15/momentum-00.jpg)]]
.center[Miss the best]
---
# Adaptive Step Size Selection

.center[.width-100[![](img/1-15/momentum-06.jpg)]]
.center[Miss the best]
---
# Adaptive Step Size Selection

.center[.width-100[![](img/1-15/momentum-08.jpg)]]
.center[Reach the best]
---
# Adaptive Step Size Selection

.center[.width-100[![](img/1-15/momentum-09.jpg)]]
.center[Reached the best, but oscillate]
---
# Parameter Tuning
1. Randomly initialize model
2. Use this model to make predictions
3. Compare predictions with real results: if wrong, adjust model
3. Repeat steps 2-3 until performance cannot be improved
4. Validate on the validation set and choose the best model parameters
---
# Quiz I
- What is supervised learning? What is unsupervised learning?
- Is image classification supervised or unsupervised?
- Is clustering supervised or unsupervised?
- Is the linear regression model a straight line or an S-curve?
- Is the logistic regression model a straight line or an S-curve?
- What are the two parts of a perceptron?
---
# Quiz II
- What are the three most typical types of deep neural networks?
- The model is not capable enough. Will it overfit or underfit?
- The model is too powerful. Will it overfit or underfit?
- What is Occam's Razor Principle?