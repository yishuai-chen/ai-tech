class: middle, center

# 视觉机器学习

### AI技术和云技术在视频监控中的应用

陈一帅

[yschen@bjtu.edu.cn](mailto:yschen@bjtu.edu.cn)

.footnote[网络智能实验室]

北京交通大学电子信息工程学院
---
# 内容
- .red[历史]
- 经典方法
- 深度学习方法
- 目标检测和识别
- 问题
???
class: middle, center
# 历史
---
# 20 世纪 60 年代
第一个计算机视觉项目（麻省理工学院夏季项目）
.center[.width-90[![](img/6-3/0-1-mit.png)]]
???
1960s - First computer vision projects (MIT summer project)
---
# 2000年
各种计算机视觉任务基准测试

.center[.width-80[![](img/6-3/0-2-dataset.png)]]
???
2000s - Emergence of “tasks” and benchmarking in computer vision
---
# 内容
- 历史
- .red[经典方法]
- 深度学习方法
- 目标检测和识别
- 问题
---
# 2000年
- 图像特征工程
- Viola & Jones 算法
- Haar-like 特征
  - 一种矩形对比特征，计算图像中亮与暗区域的强度差
---
# Haar-like 特征

.center[.width-80[![](img/6-1/0-3-fe.png)]]
???
2000s - Shallow classifiers and feature engineering (e.g., Viola & Jones algorithm)
---
# Haar-like 特征
- 滑动窗，在窗口内检测不同的Haar-like特征
- 常见特征: 边缘特征、线特征、四方特征

.center[.width-90[![](img/6-1/0-4-fe.png)]]
???
2000s - Shallow classifiers and feature engineering (e.g., Viola & Jones algorithm)

???
class: middle, center
经典方法
Feature Extraction

HOG、SIFT、Surf
class: middle, center
图像HOG特征
Histogram of oriented gradient
---
# 图像HOG特征
- 方向梯度直方图
- 2005年Navneet Dalal和Bill Triggs，CVPR发表
- 适合做行人检测
- 行人直立，细微肢体动作不影响检测效果

.center[.width-100[![](img/6-1/hog1.png)]]

???

https://zh.wikipedia.org/wiki/%E6%96%B9%E5%90%91%E6%A2%AF%E5%BA%A6%E7%9B%B4%E6%96%B9%E5%9B%BE

SIFT算法详解，2012年04月28日，https://blog.csdn.net/zddblog/article/details/7521424

https://medium.com/the-downlinq/histogram-of-oriented-gradients-hog-heading-classification-a92d1cf5b3cc
---
# HOG效果

描述图像中目标的外表和形状

.center[.width-100[![](img/6-1/hog-boat.png)]]

<!-- .center[.width-100[![](img/6-1/hog-digit.jpg)]] -->

???
https://es.mathworks.com/discovery/image-recognition.html
https://openi.nlm.nih.gov/detailedresult?img=PMC4970176_sensors-16-01134-g002&req=4
https://scikit-image.org/docs/0.10.x/auto_examples/plot_hog.html
---
# 实现
1. 将图像分成小区，计算区中像素梯度或边缘方向
2. 统计直方图，构成特征描述
3. 归一化，应对光照变化和阴影

<!-- Extraction-Process-of-HOG-features-The-HOG-features-are-extracted-from- -->

.center[.width-100[![](img/6-1/plot_hog_1.png)]]

???
https://www.researchgate.net/figure/Extraction-Process-of-HOG-features-The-HOG-features-are-extracted-from-local-regions_fig2_221138890
class: middle, center
SIFT算法

https://www.cnblogs.com/saintbird/archive/2008/08/20/1271943.html
---
# SIFT

- 关键点检测、描述
- Scale-invariant feature transform
  - 尺度不变特征转换
<!-- - 侦测与描述影像中的局部性特征 -->
<!-- - 寻找特征极值点，提取其位置、尺度、旋转不变数 -->
<!-- - 与影像的大小和旋转无关 -->
<!-- - 对于光线、噪声、些微视角改变的容忍度也相当高 -->
<!-- - 因此，高度显著，容易撷取，容易辨识物体而且鲜有误认 -->
- 广泛应用于目标识别
<!-- - 使用 SIFT 特征描述对于部分物体遮蔽的侦测率也相当高，甚至只需要 -->
  - 3个以上 SIFT特征就足以计算出目标的位置与方位
- David Lowe1999年发表，2004年完善总结
---
# SIFT思想

- 找到关键点的位置、尺寸、方向

.center[.width-80[![](img/6-1/sift_keypoints.jpg)]]

???
OpenCV: Introduction to SIFT (Scale-Invariant Feature Transform), https://opencv-python-tutroals.readthedocs.io/en/latest/py_tutorials/py_feature2d/py_sift_intro/py_sift_intro.html

http://silverwind1982.pixnet.net/blog/post/241014085-opencv-tutorials---feature-detection-and-description---sift

class: middle, center

1）关键点检测

a）尺度空间的极值侦测

- 图像在不同尺度下用高斯滤波进行卷积
- 利用卷积结果的差异找出关键点

.center[.width-50[![](img/6-1/sift1.jpg)]]

b）关键点定位

- 由关键点附近像素信息、关键点尺寸、主曲率，筛选关键点
- 消除边缘或易受噪声干扰的关键点
  <!-- 1	邻近资料插补
  2	舍弃不明显关键点
  3	消除边缘响应 -->

.center[.width-50[![](img/6-1/sift12.jpg)]]

class: middle, center

2）关键点描述

a）方位定向

- 以关键点相邻像素的梯度方向分布作为方向参数
- 使关键点描述子具备旋转不变性

.center[.width-80[![](img/6-1/sift2.jpg)]]

.center[一个500*500的图像，得到约2000个特征]
b）关键点描述子

- 为关键点建立描述子向量
- 基于直方图，从而在不同光线与视角下能保持不变

.center[.width-50[![](img/6-1/sift3.gif)]]

???
https://www.cnblogs.com/saintbird/archive/2008/08/20/1271943.html
---
# SIFT特征提取结果

.center[.width-90[![](img/6-1/sift-101.png)]]

???

http://www.powenko.com/wordpress/01-sift-%E6%89%BE%E5%87%BA%E7%89%B9%E5%BE%B5%E9%BB%9E/
---
# 匹配

.center[.width-90[![](img/6-1/sift-101-match.png)]]

???
http://www.powenko.com/wordpress/02-sift-%E9%85%8D%E5%B0%8D%E7%89%B9%E5%BE%B5%E9%BB%9E/

SURF

- Speeded Up Robust Features
- 加速稳健特征
- 2006年ECCV大会上发表
- 受SIFT启发，类似，速度更快，性能更稳定
  - 特征点侦测
  - 特征点邻近描述
  - 描述子配对

SURF算法效果

.center[.width-90[![](img/6-1/surf.png)]]

???
http://www.powenko.com/wordpress/9204/

https://zh.wikipedia.org/wiki/%E5%8A%A0%E9%80%9F%E7%A8%B3%E5%81%A5%E7%89%B9%E5%BE%81
---
# 应用

* 物体辨识
* 机器人地图感知与导航
* 影像缝合
* 3D模型建立
* 手势辨识
* 影像追踪和动作比对

---
# 内容
- 历史
- 经典方法
- .red[深度学习方法]
- 目标检测和识别
- 问题

---
# 2012 - 深度学习革命
- ImageNet 中卷积神经网络的成功
  - 卷积运算：提取图像中的空间关系
  - 池化：降低卷积特征的维数，实现高效计算

.center[.width-100[![](../2-machine-learning/img/3-3/0-6-cnn-classify.png)]]
???
2012 - Deep Learning revolution: Success of Convolutional neural nets in ImageNet：Vision Encoder: Convolutional Neural Networks • CNNs: Extract features that encode spatial and temporal relationships in image with convolution operations. • Pooling: Reduce dimensionality of the convoluted features for efficient computation • De facto model for Image Classification
???
class: middle, center
卷积和滤波
---
# 卷积和滤波
- 二维卷积
- 将卷积核与图形对应位置的像素值相乘，然后相加

.center[.width-100[![](../2-machine-learning/img/1-1/convExample.png)]]
---
# 图像卷积
- 卷积核在图片上滑动，进行卷积操作

.center[.width-100[![](../2-machine-learning/img/3-3/convolution-example-matrix.gif)]]
---
# 卷积实现图像平滑
模糊化

.center[.width-100[![](../2-machine-learning/img/3-3/2dsmoothing.jpg)]]
---
# 卷积获得图像梯度
提取边缘

.center[.width-100[![](../2-machine-learning/img/3-3/2dgradient.jpg)]]
???
class: middle, center
深度学习方法
---
# 深度卷积神经元网络
- 将原始数据直接送入多层神经元网络进行学习
- 多次卷积池化
- 出现错误，一路调整卷积核

<br>

.center[.width-100[![](../2-machine-learning/img/1-1/image_dl.jpg)]]
---
# 对各层卷积核的理解
- 底层提取简单特征，高层提取复杂特征

.center[.width-100[![](../2-machine-learning/img/3-3/lecunconv.jpg)]]

---
# 内容
- 历史
- 经典方法
- 深度学习方法
- .red[目标检测和识别]
- 问题

???
class: middle, center
目标检测和识别

Object Detection & Recognition
---
# 基本研究问题
- 目标检测、分割、识别
- 困难: 遮蔽、干扰、噪声

.center[.width-100[![](img/6-1/dataset-examples.png)]]
---
# 拖把狗

.center[.width-80[![](img/6-1/dog1.jpg)]]
---
# 蛋糕狗

.center[.width-80[![](img/6-1/dog2.jpg)]]
---
# 云雾

.center[.width-100[![](img/6-1/rs-challenge.png)]]

???
class: middle, center
目标检测
Object Detection
图像
.center[.width-100[![](img/6-1/dog_small.jpg)]]
---
# 目标检测

.center[.width-100[![](img/6-3/dog.jpg)]]
---
# 目标检测

.center[.width-70[![](img/6-1/localisationresults.jpg)]]
???
1）传统方法
- V-J检测
- HOG检测
- DPM算法

V-J检测
- 2001年，Paul Viola，Michael Jones提出
- 人的正脸检测
- Haar特征

.center[.width-40[![](img/6-1/haar.png)]]

HOG检测
像素梯度

.center[.width-100[![](img/6-1/hogface.png)]]

DPM算法
- Deformable Part-Based Model
- 各部分有自己的分类器（如：眼睛、嘴）
- 各部分位置应该合理（如：眼睛在嘴上面）

.center[.width-80[![](img/6-1/dpm.jpeg)]]

???
a DPM models an object as a set of parts constrained in the spatial arrangement they can take. For example, you can model the human face as two eyes, a mouth and a nose, but constrained to keeping an anthropomorphic configuration (although the parts do not need to be defined by hand and in general will not correspond to such meaningful structures).

This is implemented as follows: there is one (discriminative) model that captures the appearance of each object part (say you have a classifier of "eyes"). Then you can slide this classifier over the whole image and get a response map. You can repeat that for each of the parts. However, taking the maximum of each response would yield geometrically infeasible configurations (say, the mouth above the eyes). This can be encoded in different ways, but a popular way is the so-called spring model, in which you penalise the deviation from an expected geometric arrangement.

So to sum up, you want to maximise the local responses and minimise the global shape deformation (deviation from the expected configuration). This means that you can pull one part away from its expected location, but you pay a penalty for that, so the increase in the response for the part has to pay off. This intuition is the reason why this particular shape model is referred to as the spring model.

The most famous instance:

https://www.cs.berkeley.edu/~rbg...

This is a complex paper, but it was the best-performing method for object detection until the appearance of deep learning. Now its relevance is much less.

However, the concept of DPM is broader, and the spring model is far from the only option. For example, when working with facial point detection (the detection of inner-facial structures like the corner of the eyes, tip of the nose, etc), the shape model is encoded using PCA and the shape has to fall necessarily within the PCA space (thus it is not a soft constrain but a hard one)

without knowing your level at CV and ML it is hard to know if I went too hard or not on my answer. I hope it helped though.
---
# 深度学习方法
- 2012年，AlexNet
- 双阶段检测器
  - 先找区域，再识别目标
  - RCNN、Pyramid Networks
- 单阶段检测器
  - 不找区域，直接识别目标
  - YOLO、SSD、Retina-Net
- 评估mAP
  - VOC 83% （2018），COCO（69% 2019）
---
# VGG16
- CNN目标识别
- 牛津大学，K. Simonyan，A. Zisserman，2014年

.center[.width-90[![](../2-machine-learning/img/3-3/vgg.jpg)]]
---
class: middle, center
# 双阶段检测器
先找区域，再识别目标

---
# RCNN
- 初始化小区域
- 贪婪算法合并区域
- 最后选出2000个可能区域
<br>

.center[.width-100[![](img/6-3/RCNN.png)]]

???
https://towardsdatascience.com/r-cnn-fast-r-cnn-faster-r-cnn-yolo-object-detection-algorithms-36d53571365e
---
# RCNN
- CNN除了目标识别，也建议调整区域

.center[.width-70[![](img/6-1/rcnn2.png)]]
---
# Fast R-CNN
- R-CNN要对2000个区域分别CNN
- 改进
  * 对全部图像做一次CNN
  * 在得到的特征地图上，选出可能区域
- 速度提高几十倍

.center[.width-80[![](img/6-3/fastRCNN.jpg)]]
---
# Faster R-CNN
- 去掉选择性搜索可能区域这一费时工作
- 用另外一个网络预测可能出现目标的区域
- 速度又提高10倍

.center[.width-50[![](img/6-3/fasterrcnn.jpg)]]
---
class: middle, center
# 单阶段检测器
不找区域，直接识别目标
---
# YOLO
- You Only Look Once（只看一次），2015年提出
- 图像分成小块，每块选多个可能的目标区域。
- 对每个区域，卷积网络给出目标区域的偏移建议和目标类型判断

.center[.width-100[![](img/6-3/yolo-basic.jpeg)]]
---
# 效果

.center[.width-100[![](img/6-3/yolo1.jpg)]]
---
# YOLO
- 网络参考GoogleNet
- 速度更快，每秒45帧没问题

.center[.width-100[![](img/6-1/yolo.jpg)]]
---
# YOLO v3

.center[.width-90[![](img/6-1/yolo.png)]]
- 更准确
- 缺点：小目标识别困难，比如鸟群

---
# YOLO v8

.center[.width-80[![](img/6-1/yolov8.png)]]

???

SSD
- Single Shot MultiBox Detector
- 2016年ECCV会议上提出
.center[.width-100[![](img/6-1/ssd-net.png)]]

默认目标盒形状
- 汽车，人有特定形状
- 手工选择初始四种默认目标盒子

.center[.width-100[![](img/6-1/ssd-box.jpeg)]]

多尺度特征地图
- 分不同尺度的小块，检测不同尺度对象

.center[.width-100[![](img/6-3/ssd-box.png)]]

多分辨率卷积网络
- VGG后另加6个CNN，分辨率各不相同
- 高分辨CNN帮助识别小目标

.center[.width-80[![](img/6-1/ssd-cnn.png)]]

???
https://medium.com/@jonathan_hui/ssd-object-detection-single-shot-multibox-detector-for-real-time-processing-9bd8deac0e06

RetinaNet
- 2017 ICCV
- 骨干网：ResNet + Feature Pyramid Net（FPN）特征金字塔网
  - 金字塔网每一级的分辨率不同
- 任务网
  - 目标识别
  - 边界盒发现

.center[.width-80[![](img/6-1/retina-net-archi.png)]]

<!-- .center[.width-80[![](img/6-1/retina-net.png)]] -->

Focal Loss
- 最重要的贡献是这个Loss
- 用这个Loss代替了交叉熵，极大提高了准确度
- 降低那些容易识别的类在Loss中的权重，提高那些难分类的
- $p_t$: 准确预测概率

$$ FL(p_t) = -(1-p_t)^\gamma log(p_t)$$

RetinaNet效果

.center[.width-80[![](img/6-5/retinanet.gif)]]

???
https://towardsdatascience.com/review-retinanet-focal-loss-object-detection-38fba6afabe4

小结

.center[.width-100[![](img/6-1/mile-stones.png)]]

性能

.center[.width-100[![](img/6-1/deeper.jpg)]]
<!-- # 性能 -->

.center[.width-70[![](img/6-1/accuracy-improvements.png)]]
---
class: middle, center
# 图像分割
Object Segmentation

从图形中提取对象的轮廓
---
# 图像分割

.center[.width-100[![](img/6-3/dog_segment.jpg)]]
---
# 语义分割
Semantic Segmentation

<br>

.center[.width-100[![](img/6-1/cls_4_2.jpg)]]
---
# 实例分割
Instance Segmentation

<br>

.center[.width-100[![](img/6-1/cls_4_3.jpg)]]
---
# 实例分割

.center[.width-90[![](img/6-1/segmentation.jpg)]]
---
# 实例分割

<br>

.center[.width-100[![](img/6-1/segmentationresults.jpg)]]
---
# 实例分割

<br>

.center[.width-100[![](img/6-1/segmentationresults2.jpg)]]
---
class: middle, center
# 语义分割（2017）
<!-- <video width="700" controls>
    <source src="video/6-3/5-seg-2017.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907833&cid=96023749&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
# 实例分割
分类每个像素，得到Mask

.center[.width-100[![](img/6-1/densefc.jpg)]]

???
DeepMask
- Facebook，2015 NIPS
- VGG后分两路
  - MASK
  - 目标检测

.center[.width-100[![](img/6-1/deepmask.jpg)]]

???
https://towardsdatascience.com/review-deepmask-instance-segmentation-30327a072339

Mask RCNN
- 2017年，基于FPN（金字塔网络）和ResNet

.center[.width-100[![](img/6-1/maskrcnn.jpg)]]

Mask RCNN效果

<!-- .center[.width-100[![](img/6-1/maskrcnnresults.jpg)]] -->

.center[.width-100[![](img/6-1/maskrcnnresults2.jpg)]]
---
# Mask RCNN效果

.center[.width-100[![](img/6-7/maskrcnn.gif)]]
---
class: center, middle

# 应用
---
# 颜色气球追踪

.center[.width-80[![](img/6-1/maskrcnn-balloon_color_splash.gif)]]
---
# 细胞核分割

.center[.width-100[![](img/6-1/maskrcnn-nucleus_segmentation.png)]]
---
# 工业机器人

.center[.width-100[![](img/6-1/maskrcnn-video.gif)]]
---
# 3D建筑物

.center[.width-100[![](img/6-1/maskrcnn-project_3dbuildings.png)]]
---
# 细胞游动

.center[.width-80[![](img/6-1/maskrcnn-project_usiigaci1.gif)]]
---
# 地理多边形

.center[.width-80[![](img/6-1/maskrcnn-project_ice_wedge_polygons.png)]]
---
# 照片特效

.center[.width-100[![](img/6-1/maskrcnn-project_shiny1.jpg)]]

???
https://github.com/matterport/Mask_RCNN
---
# 人脸检测

.center[.width-90[![](img/6-1/face-challenge.png)]]
---
# 人脸识别
- 美国马里兰州枪击事件，人脸识别技术找出了嫌犯
- 流行歌星泰勒·斯威夫特，演唱会上过滤狂热粉丝和跟踪狂
- 收容所追踪收容所和避难所的使用情况

???
FaceNet
2015年Google提出

.center[.width-90[![](img/6-1/facenet.jpg)]]

FaceNet架构
利用Triplet Loss捕获不同脸之间的相似和不同

<br>

.center[.width-90[![](img/6-1/facenet.png)]]
???
https://medium.com/intro-to-artificial-intelligence/one-shot-learning-explained-using-facenet-dff5ad52bd38

FaceNet设计
将人脸转换为128维的向量表征

.center[.width-90[![](img/6-1/facenet-archi.png)]]
---
# 姿势检测与识别

.center[.width-100[![](img/6-1/pose.jpg)]]
---
# 姿势检测与识别

.center[.width-100[![](img/6-3/instance-segmentation.jpg)]]
---
# 情感

.center[.width-100[![](img/6-1/emotion.jpg)]]

???
class: middle, center
交通流量计数

<!-- <video width="700" controls>
    <source src="video/6-9/3-traffic-count.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907357&cid=96026074&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

class: middle, center
交通流量计数

<!-- <video width="700" controls>
    <source src="video/6-9/4-traffic-count2.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907492&cid=96024461&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

交通信号识别

.center[.width-90[![](img/6-7/traffic-challenge.png)]]

class: middle, center
铁轨检测
<!-- <video width="700" controls>
    <source src="video/6-5/1-railway.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907949&cid=96020491&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
class: middle, center
道口监控
<!-- <video width="700" controls>
    <source src="video/6-5/2-crossing.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907949&cid=96020491&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
# 应用：文本识别

.center[.width-100[![](img/6-1/text-challenge.png)]]

???
应用

目标检测，识别，手写体识别，目标分割

.center[.width-100[![](img/6-1/vision.jpg)]]

应用
疾病识别、人脸识别、脸部元素识别

.center[.width-100[![](img/6-1/vision2.jpg)]]
---
# 应用
绘画、图像风格转换、清晰度增强

.center[.width-90[![](img/6-1/vision_translation.jpg)]]
---
# 去噪

.center[.width-80[![](img/6-1/denoising.jpg)]]
---
# 图像转换
- 图像还原、渲染、着色
- 地图提取、场景转换

<br>

.center[.width-100[![](img/6-1/pix2pix.jpg)]]
---
# 图像理解

图像 - 问答 - 文本描述

.center[.width-100[![](img/6-1/nlp_vision.jpg)]]

???
class: middle,center
# 实时图像理解（2015）
<!-- <video width="700" controls>
    <source src="video/6-3/caption-2015.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54906321&cid=96021881&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

<!-- .center[.width-100[![](img/6-1/caption1.jpg)]] -->

<!-- .center[.width-100[![](img/6-1/captioning_model.jpg)]] -->
---
# 内容
- 历史
- 经典方法
- 深度学习方法
- 目标检测和识别
- .red[存在的问题]
---
class: middle, center
# 存在的问题
准确率、隐私保护、公平
---
# 准确率问题
- 2018年7月，“美国公民自由联盟”测试了亚马逊的人脸识别系统
- 将535名国会议员面孔，对照25000张公开的警方嫌疑犯照片。有28个无辜的国会议员被认成了嫌疑犯
- 对于皮肤较黑的人和女性，人脸识别通常不太准确。所有国会议员的错误率是5.2%，非白人国会议员错误率达39%
---
# 识别错误付出生命代价
特斯拉自动驾驶系统未成功识别出白色货车

.center[.width-100[![](img/6-3/crash.jpg)]]
---
# 识别错误付出生命代价

.center[.width-50[![](img/6-3/crash2.jpg)]]
---
# 识别错误引起民愤
把人识别成大猩猩

.center[.width-80[![](img/6-1/gorillas.jpg)]]
---
# 隐私保护
- 2019年5月14日，旧金山城市监督委员会以8票对1票通过法令，禁止城市工作人员购买和使用人脸识别技术
- “人脸识别技术危害公民权利和公民自由的倾向大大超过了其声称的好处，这项技术将加剧种族不平等，并威胁到我们不受政府长期监控的生活能力”

---
# 小测验
- 实例分割是做什么用的？
- 现实中，计算机视觉技术应用需要注意哪些问题？
- 举例说明你工作中可能需要的计算机视觉应用
- 深度学习在图像领域带来重大突破，请举出一个令你印象深刻的例子
- HOG算法通过计算图像的方向梯度直方图能够得到图像的什么特征？
