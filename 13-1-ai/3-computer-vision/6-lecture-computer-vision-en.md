class: middle, center

# Vision

#### Machine Learning & Artificial Intelligence

Chen Yishuai

[yschen@bjtu.edu.cn](mailto:yschen@bjtu.edu.cn)

.footnote[Network Intelligence Lab]

School of Electronic Information Engineering, Beijing Jiaotong University
---
# Content
- Convolution and filtering
- Classic methods
- Deep learning methods
- Object detection and recognition
- Applications
---
class: middle, center
# Convolution and Filtering
---
# Convolution and Filtering
- 2D convolution
- Multiply the convolution kernel with the pixel value at the corresponding position of the graphic, and then add

.center[.width-100[![](../2-machine-learning/img/1-1/convExample.png)]]
---
# Image Convolution
- The convolution kernel slides on the picture to perform the convolution operation
.center[.width-100[![](../2-machine-learning/img/3-3/convolution-example-matrix.gif)]]
---
# Convolution for Image Smoothing
Obscured

.center[.width-100[![](../2-machine-learning/img/3-3/2dsmoothing.jpg)]]
---
# Convolution to Get Image Gradient
Extracting edges

.center[.width-100[![](../2-machine-learning/img/3-3/2dgradient.jpg)]]
---
class: middle, center

# Classic Methods

Feature Extraction

HOG、SIFT、Surf
---
class: middle, center
# Image HOG Feature

Histogram of oriented gradient
---
# Image HOG feature
- 2005, Navneet Dalal & Bill Triggs，CVPR
- Suitable for pedestrian detection
- Pedestrians stand upright, subtle body movements do not affect detection results

.center[.width-100[![](img/6-1/hog1.png)]]

???

https://zh.wikipedia.org/wiki/%E6%96%B9%E5%90%91%E6%A2%AF%E5%BA%A6%E7%9B%B4%E6%96%B9%E5%9B%BE

SIFT算法详解，2012年04月28日，https://blog.csdn.net/zddblog/article/details/7521424

https://medium.com/the-downlinq/histogram-of-oriented-gradients-hog-heading-classification-a92d1cf5b3cc
---
# HOG Results

Describe the appearance and shape of objects in the image

.center[.width-100[![](img/6-1/hog-boat.png)]]

<!-- .center[.width-100[![](img/6-1/hog-digit.jpg)]] -->

???
https://es.mathworks.com/discovery/image-recognition.html
https://openi.nlm.nih.gov/detailedresult?img=PMC4970176_sensors-16-01134-g002&req=4
https://scikit-image.org/docs/0.10.x/auto_examples/plot_hog.html
---
# Implementation
1. Divide the image into tiles and calculate the pixel gradient or edge direction in the tile
2. Use the statistic of histogram as features
3. Normalized to deal with light changes and shadows

<!-- Extraction-Process-of-HOG-features-The-HOG-features-are-extracted-from- -->

.center[.width-80[![](img/6-1/plot_hog_1.png)]]

???
https://www.researchgate.net/figure/Extraction-Process-of-HOG-features-The-HOG-features-are-extracted-from-local-regions_fig2_221138890
---
class: middle, center
# SIFT Algorithm

Key point detection and description

???

https://www.cnblogs.com/saintbird/archive/2008/08/20/1271943.html
---
# SIFT

- Scale-invariant feature transform
<!-- - 侦测与描述影像中的局部性特征 -->
<!-- - 寻找特征极值点，提取其位置、尺度、旋转不变数 -->
<!-- - 与影像的大小和旋转无关 -->
<!-- - 对于光线、噪声、些微视角改变的容忍度也相当高 -->
<!-- - 因此，高度显著，容易撷取，容易辨识物体而且鲜有误认 -->
- Widely used in object recognition
<!-- - 使用 SIFT 特征描述对于部分物体遮蔽的侦测率也相当高，甚至只需要 -->
- More than 3 SIFT features are sufficient to calculate the position and orientation of the target
- David Lowe, published in 1999, refined in 2004
---
# Idea of SIFT

- Find the position, size, and direction of key points

.center[.width-80[![](img/6-1/sift_keypoints.jpg)]]

???
OpenCV: Introduction to SIFT (Scale-Invariant Feature Transform), https://opencv-python-tutroals.readthedocs.io/en/latest/py_tutorials/py_feature2d/py_sift_intro/py_sift_intro.html

http://silverwind1982.pixnet.net/blog/post/241014085-opencv-tutorials---feature-detection-and-description---sift
---
# Key Point

- Extreme Value Detection
- Keypoint Positioning
- Key Point Description
---
# Extreme Value Detection

- Image convolution with Gaussian filtering at different scales
- Find key points using the differences in convolution results

.center[.width-40[![](img/6-1/sift1.jpg)]]
---
# Keypoint Positioning

- From pixel information near key point, key point size, main curvature, screening key points
- Eliminate key points susceptible to noise
  <!-- 1	邻近资料插补
  2	舍弃不明显关键点
  3	消除边缘响应 -->

.center[.width-40[![](img/6-1/sift12.jpg)]]
---
# Key Point Description

<!-- ---
# a) Rotation Invariant

- Gradient direction distribution of adjacent pixels at key points as the direction parameter
- Make keypoint descriptors rotation invariant -->

.center[.width-80[![](img/6-1/sift2.jpg)]]

.center[A 500*500 image, get about 2000 features]
---
# Key Point Descriptor

<!-- - 为关键点建立描述子向量 -->
- Based on histogram, so it stays the same under different light and viewing angles

.center[.width-50[![](img/6-1/sift3.gif)]]

???
https://www.cnblogs.com/saintbird/archive/2008/08/20/1271943.html
---
# Keypoint Extraction Results

.center[.width-80[![](img/6-1/sift-101.png)]]

???

http://www.powenko.com/wordpress/01-sift-%E6%89%BE%E5%87%BA%E7%89%B9%E5%BE%B5%E9%BB%9E/
---
# Matching

.center[.width-90[![](img/6-1/sift-101-match.png)]]

???
http://www.powenko.com/wordpress/02-sift-%E9%85%8D%E5%B0%8D%E7%89%B9%E5%BE%B5%E9%BB%9E/
---
# SURF

- Speeded Up Robust Features
- 2006, ECCV
- Inspired by SIFT, similar, faster, more stable performance
  - Feature point detection and description
  - Descriptor pairing
---
# SURF Algorithm Results

.center[.width-90[![](img/6-1/surf.png)]]

???
http://www.powenko.com/wordpress/9204/

https://zh.wikipedia.org/wiki/%E5%8A%A0%E9%80%9F%E7%A8%B3%E5%81%A5%E7%89%B9%E5%BE%81
<!-- ---
# Application

* Object recognition
* Robot map perception and navigation
* Image stitching
* 3D model building
* Gesture recognition
* Image tracking and motion comparison -->
---
class: middle, center
# Deep Learning Methods
---
# Deep CNN
- Send the raw data directly to the multilayer neural network for learning
- Multiple convolution and pooling layers
- An error occurred, adjusting the convolution kernel all the way

<br>
.center[.width-100[![](../2-machine-learning/img/1-1/image_dl.jpg)]]
---
# Deep CNN
- Extract simple features at the bottom and complex features at the high level

.center[.width-100[![](../2-machine-learning/img/3-3/lecunconv.jpg)]]
---
# Application

Object detection, recognition, handwriting recognition, object segmentation

.center[.width-80[![](img/6-1/vision.jpg)]]
---
# Application
Disease recognition, face recognition, facial element recognition
.center[.width-100[![](img/6-1/vision2.jpg)]]
---
# Application
Painting, image style conversion, sharpness enhancement
.center[.width-80[![](img/6-1/vision_translation.jpg)]]
---
# Denoising

.center[.width-80[![](img/6-1/denoising.jpg)]]
---
# Image Conversion
- Image restoration, rendering, coloring
- Map extraction, scene conversion

<br>
.center[.width-100[![](img/6-1/pix2pix.jpg)]]
---
# Image understanding

Image - Q&A - Text description

.center[.width-100[![](img/6-1/nlp_vision.jpg)]]
---
class: middle,center
# Generating Image Descriptions (2015)
<!-- <video width="700" controls>
    <source src="video/6-3/caption-2015.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54906321&cid=96021881&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
<!-- .center[.width-100[![](img/6-1/caption1.jpg)]] -->
<!-- .center[.width-100[![](img/6-1/captioning_model.jpg)]] -->
---
class: middle, center
# Object Detection & Recognition
---
# Problems
Object detection, segmentation, recognition

.center[.width-100[![](img/6-1/dataset-examples.png)]]
---
class: middle, center
# Difficulty
Masking, interference, noise
---
# Mop dog
.center[.width-80[![](img/6-1/dog1.jpg)]]
---
# Cake dog
.center[.width-80[![](img/6-1/dog2.jpg)]]
---
# Clouds
.center[.width-100[![](img/6-1/rs-challenge.png)]]
---
class: middle, center
# Object Detection
---
# Image
.center[.width-100[![](img/6-1/dog_small.jpg)]]
---
# Object Detection
.center[.width-100[![](img/6-3/dog.jpg)]]
---
# Object Detection
.center[.width-70[![](img/6-1/localisationresults.jpg)]]
---
# 1) Traditional method
- V-J Detection
- HOG Detection
- DPM Algorithm
---
# V-J Detection
- 2001，Paul Viola，Michael Jones
- Human face detection
- Haar feature

.center[.width-40[![](img/6-1/haar.png)]]
---
# HOG Detection
Pixel gradient

.center[.width-100[![](img/6-1/hogface.png)]]
---
# DPM Algorithm
- Deformable Part-Based Model
- Each part has its own classifier (eg: eyes, mouth)
- The position of each part should be reasonable (eg: eyes above mouth)

.center[.width-60[![](img/6-1/dpm.jpeg)]]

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
# 2) Deep Learning Methods
- 2012，AlexNet
- Two-stage detector
  - Find the area before identifying the target
  - RCNN、Pyramid Networks
- Single-stage detector
  - Identify the target without finding the area
  - YOLO、SSD、Retina-Net
- Evaluation mAP
  - VOC 83% （2018) ，COCO（69% 2019)
---
# VGG16
- CNN objection Recognition
- Oxford university，K. Simonyan，A. Zisserman，2014

.center[.width-90[![](../2-machine-learning/img/3-3/vgg.jpg)]]
---
class: middle, center
# Two-stage detector
Find the area before identifying the target
---
# RCNN
- Initialize small areas
- Greedy algorithm merges regions
- Finally selected 2000 possible regions
<br>

.center[.width-100[![](img/6-3/RCNN.png)]]

???
https://towardsdatascience.com/r-cnn-fast-r-cnn-faster-r-cnn-yolo-object-detection-algorithms-36d53571365e
---
# RCNN
- CNN: In addition to object recognition, it also recommends to adjust the area

.center[.width-70[![](img/6-1/rcnn2.png)]]
---
# Fast R-CNN
- R-CNN: CNN on every area. Totally 2000 areas
- Improvement
  * CNN once for all images
  * Select the possible areas on the obtained feature map
- Dozens of times faster

.center[.width-80[![](img/6-3/fastRCNN.jpg)]]
---
# Faster R-CNN
- Remove the time-consuming work of selective search for possible areas, use another network to predict areas where objects may appear
- 10 times faster

.center[.width-40[![](img/6-3/fasterrcnn.jpg)]]
---
class: middle, center
# Single-Stage Detector
Identify the target without finding the area
---
# YOLO
- You Only Look Once ，2015
- Image divided into small blocks. Multiple possible object areas selected for each block.
- For each region, CNN gives its offset recommendation and object type judgment

.center[.width-90[![](img/6-3/yolo-basic.jpeg)]]
---
# YOLO
- Network: GoogleNet
- Faster, no problem at 45 frames per second

.center[.width-100[![](img/6-1/yolo.jpg)]]
---
# Results

.center[.width-110[![](img/6-3/yolo1.jpg)]]
---
# YOLO v3
.center[.width-90[![](img/6-1/yolo.png)]]
- More acurrate
- Disadvantages: small object recognition is difficult, such as bird swarms
---
# SSD
- Single Shot MultiBox Detector
- 2016, ECCV

.center[.width-100[![](img/6-1/ssd-net.png)]]
---
# Default Object Box Shape
- Cars, people have specific shapes
- Manual selection of initial four default boxes

.center[.width-100[![](img/6-1/ssd-box.jpeg)]]
---
# Multi-Scale Feature Map
- Use blocks of different scales to detect objects of different scales

.center[.width-100[![](img/6-3/ssd-box.png)]]
---
# Multi-Resolution CNN
- Add 6 CNNs after VGG with different resolutions
- High-resolution CNN helps identify small targets

.center[.width-80[![](img/6-1/ssd-cnn.png)]]

???
https://medium.com/@jonathan_hui/ssd-object-detection-single-shot-multibox-detector-for-real-time-processing-9bd8deac0e06
---
# RetinaNet
- 2017 ICCV
- Backbone network: ResNet + Feature Pyramid Net（FPN)
  - Different levels of pyramid have different resolution
- Task network
  - Objection recognition + Bounding box discovery

.center[.width-100[![](img/6-1/retina-net-archi.png)]]
<!-- .center[.width-80[![](img/6-1/retina-net.png)]] -->
---
# Focal Loss
- The most important contribution is this Loss
- Use this Loss to replace cross entropy, greatly improving accuracy
- Reduce the weight of those easily identifiable classes in Loss and increase those that are difficult to classify
- $p_t$: accurate prediction probability

$$ FL(p_t) = -(1-p_t)^\gamma log(p_t)$$
---
# RetinaNet Results

.center[.width-100[![](img/6-5/retinanet.gif)]]

???
https://towardsdatascience.com/review-retinanet-focal-loss-object-detection-38fba6afabe4
---
# Summary
.center[.width-110[![](img/6-1/mile-stones.png)]]
---
# Performance
.center[.width-100[![](img/6-1/deeper.jpg)]]
---
<!-- # 性能 -->
.center[.width-70[![](img/6-1/accuracy-improvements.png)]]
---
class: middle, center
# Object Segmentation

Extract the outline of an object from a image
---
# Image Segmentation

.center[.width-100[![](img/6-3/dog_segment.jpg)]]
---
# Semantic Segmentation

<br>
.center[.width-100[![](img/6-1/cls_4_2.jpg)]]
---
# Instance Segmentation

<br>
.center[.width-100[![](img/6-1/cls_4_3.jpg)]]
---
# Instance Segmentation

.center[.width-90[![](img/6-1/segmentation.jpg)]]
---
# Instance Segmentation

<br>
.center[.width-100[![](img/6-1/segmentationresults.jpg)]]
---
# Instance Segmentation

<br>
.center[.width-110[![](img/6-1/segmentationresults2.jpg)]]
---
class: middle, center
# Segmentation
<!-- <video width="700" controls>
    <source src="video/6-3/5-seg-2017.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907833&cid=96023749&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
# Instance Segmentation
Classify each pixel to get Mask

.center[.width-100[![](img/6-1/densefc.jpg)]]
---
# DeepMask
- Facebook，2015 NIPS
- Two tasks after VGG
  - MASK
  - Object detection

.center[.width-100[![](img/6-1/deepmask.jpg)]]

???
https://towardsdatascience.com/review-deepmask-instance-segmentation-30327a072339
---
# Mask RCNN
- 2017，Based on FPN (pyramid network) and ResNet

.center[.width-100[![](img/6-1/maskrcnn.jpg)]]
---
# Mask RCNN Results
<!-- .center[.width-100[![](img/6-1/maskrcnnresults.jpg)]] -->
.center[.width-100[![](img/6-1/maskrcnnresults2.jpg)]]
---
# Mask RCNN Results
.center[.width-100[![](img/6-7/maskrcnn.gif)]]
---
class: center, middle

# Application
---
# Tracking and Coloring Object
.center[.width-60[![](img/6-1/maskrcnn-balloon_color_splash.gif)]]
---
# Nuclear Segmentation
.center[.width-100[![](img/6-1/maskrcnn-nucleus_segmentation.png)]]
---
# Industrial Robot
.center[.width-100[![](img/6-1/maskrcnn-video.gif)]]
---
# 3D Buildings
.center[.width-100[![](img/6-1/maskrcnn-project_3dbuildings.png)]]
---
# Cell
.center[.width-70[![](img/6-1/maskrcnn-project_usiigaci1.gif)]]
---
# Geographic Polygon
.center[.width-80[![](img/6-1/maskrcnn-project_ice_wedge_polygons.png)]]
---
# Photo Effects
.center[.width-100[![](img/6-1/maskrcnn-project_shiny1.jpg)]]

???
https://github.com/matterport/Mask_RCNN
---
# Face Detection
.center[.width-90[![](img/6-1/face-challenge.png)]]
---
# Face Recognition
- Face recognition technology finds suspect in Maryland shootings
- Pop star Taylor Swift, filtering fans and followers at concerts
- Shelter tracks use of shelters
---
# FaceNet
In 2015 Google proposed

.center[.width-100[![](img/6-1/facenet.jpg)]]
---
# FaceNet Architecture
Using Triple Loss to capture similarities and differences between different faces

<br>
.center[.width-100[![](img/6-1/facenet.png)]]
???
https://medium.com/intro-to-artificial-intelligence/one-shot-learning-explained-using-facenet-dff5ad52bd38
---
# FaceNet Design
Convert a human face into a 128-dimensional vector representation
.center[.width-80[![](img/6-1/facenet-archi.png)]]
---
# Pose Detection and Recognition

.center[.width-80[![](img/6-1/pose.jpg)]]
---
# Pose Detection and Recognition

.center[.width-80[![](img/6-3/instance-segmentation.jpg)]]
---
# Emotion

.center[.width-100[![](img/6-1/emotion.jpg)]]
---
class: middle, center
# Traffic Flow Counting

<!-- <video width="700" controls>
    <source src="video/6-9/3-traffic-count.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907357&cid=96026074&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
class: middle, center
# Traffic Flow Counting

<!-- <video width="700" controls>
    <source src="video/6-9/4-traffic-count2.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907492&cid=96024461&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
# Traffic Signal Recognition

.center[.width-90[![](img/6-7/traffic-challenge.png)]]
---
class: middle, center
# Rail Recognition
<!-- <video width="700" controls>
    <source src="video/6-5/1-railway.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907949&cid=96020491&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
class: middle, center
# Crossing Monitoring
<!-- <video width="700" controls>
    <source src="video/6-5/2-crossing.mp4" type="video/mp4">
</video> -->
<div class="aspect-ratio">
  <iframe src="//player.bilibili.com/player.html?aid=54907949&cid=96020491&page=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>
---
# Text Recognition
.center[.width-100[![](img/6-1/text-challenge.png)]]
---
class: middle, center
# Problems
Accuracy, privacy protection, fairness
---
# Accuracy Problem
- Tesla's autonomous driving system fails to identify white vans

.center[.width-90[![](img/6-3/crash.jpg)]]
---
# Accuracy Problem
.center[.width-50[![](img/6-3/crash2.jpg)]]
<!-- ---
# Misidentification Causes Public Outrage
Recognize people as gorillas

.center[.width-70[![](img/6-1/gorillas.jpg)]] -->
---
# Privacy Protection
- On May 14, 2019, the San Francisco City Supervisory Commission passed a decree by 8 votes to 1 to ban city workers from purchasing and using face recognition technology
- Face recognition technology tends to endanger civil rights and civil liberties far more than its claimed benefits. This technology will exacerbate racial inequalities and threaten our ability to live without long-term government surveillance.
---
# Quiz
- What is instance segmentation for?
- In reality, what problems should be paid attention to in the application of computer vision technology?
- Give examples of computer vision applications you might need at work
- Deep learning brings major breakthroughs in the field of images, please give an example that impresses you
