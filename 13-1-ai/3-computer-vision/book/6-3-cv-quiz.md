---
title: 自测｜计算机视觉
---

# 自测｜计算机视觉

## 基础题

1. HOG 通过图像局部方向梯度直方图，主要描述什么特征？

   <details><summary>参考答案</summary>

   局部边缘和形状分布特征。

   </details>

2. HOG 和 SIFT 中，哪一种以关键点为中心描述局部特征？

   <details><summary>参考答案</summary>

   SIFT。

   </details>

3. RCNN、YOLO 和 SSD 中，哪些是单阶段检测器，哪些是两阶段检测器？

   <details><summary>参考答案</summary>

   经典 RCNN 系列先产生候选区域再分类，属于两阶段思路；YOLO 和 SSD 直接在特征图上预测类别和位置，属于单阶段检测器。

   </details>

4. 实例分割的作用是什么？

   <details><summary>参考答案</summary>

   它不仅识别对象类别和位置，还为每个对象给出像素级轮廓，从而区分同类的不同实例。

   </details>

## 开放题

5. 举一个你所在工作场景中可能需要的计算机视觉应用，并说明它需要哪些数据、可能造成什么误判、哪些结论必须人工确认。
