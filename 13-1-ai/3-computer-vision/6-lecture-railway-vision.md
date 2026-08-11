class: middle, center

# AI和云技术在铁路视频监控中的应用

陈一帅

.smaller[[yschen@bjtu.edu.cn](mailto:yschen@bjtu.edu.cn)]

.footnote[北京交通大学网络智能实验室]

---
# 内容
- .red[铁路视频监控]
- 视觉机器人
- 监控运营管理
- 视频云平台

---
class: middle, center
# 铁路视频监控

.center[.width-70[![](img/6-1/crh.jpeg)]]
---
class: middle, center
# 铁路视频监控

.center[.width-100[![](img/6-5/rail.png)]]
---
class: middle, center
# 实例分割
.center[.width-100[![](img/6-7/maskrcnn.gif)]]
???
class: middle, center
缺陷检测
视频
---
class: middle, center
# 人脸
.center[.width-90[![](img/6-1/face-challenge.png)]]

---
class: middle, center
# 车辆

.center[.width-100[![](img/6-5/retinanet.gif)]]

???
https://towardsdatascience.com/review-retinanet-focal-loss-object-detection-38fba6afabe4
class: middle, center
交通流量计数
路口视频

---
class: middle, center
# 交通标志

.center[.width-90[![](img/6-7/traffic-challenge.png)]]

???
铁轨识别
视频

---
class: middle, center
# 障碍物

.center[.width-70[![](img/6-5/lineblocked.jpg)]]

---
class: middle, center
# 障碍物

.center[.width-90[![](img/6-1/Obstacle-train-tracks.jpg)]]

???
class: middle, center
# 障碍物

.center[.width-90[![](img/6-5/obstacle.png)]]

---
class: middle, center
# 行人

.center[.width-90[![](img/6-5/man.jpg)]]

---
class: middle, center
# 工作人员

.center[.width-80[![](img/6-1/sbb-cargo-1.jpg )]]

---
class: middle, center
# 挑战

.center[.width-110[![](img/6-1/weather.png )]]

---
class: middle, center
# 挑战

.center[.width-100[![](img/6-5/night.png)]]

???
---
# 视频演示

- 轨道
- 道口
- 交通
- 自动驾驶
- 通用视频监控
  - 旷视/商汤

---
# 内容
- 铁路视频监控
- .red[视觉机器人]
- 监控运营管理
- 视频云平台

---
class: middle, center
# 工业机器人

.center[.width-100[![](img/6-1/maskrcnn-video.gif)]]

---
# 视频演示

- 折毛巾（2010）
- 自动驾驶
- 流水线机器人，分捡物体（2018）

---
# 内容
- 铁路视频监控
- 视觉机器人
- .red[基于视觉的运营管理]
- 视频云平台
---
# 流量监控

.center[.width-80[![](img/6-9/demand2.png)]]

.center[北京地铁入口流量]
.smallest[Haodong Yin, etc., Modeling and Simulating Passenger Behavior for a Station Closure in a Rail Transit Network, 2016]

---
# 流量预测

.center[.width-90[![](img/6-9/demand1.png)]]
.smallest[Yun Wang, Deep Learning for Bus Passenger Demand Prediction Using Big Data]

???

.smallest[Zhenzhu Wang, Yishuai Chen, Jian Su, Yuchun Guo, Yongxiang Zhao, etc. Measurement and Prediction of Regional Traffic Volume in Holidays, IEEE Intelligent Transportation Systems Conference (ITSC) 2019, pp.486-491]
魏中锐，基于深度学习的交通流量预测，硕士学位论文，2019年，导师：郭宇春

风险信息采集和分析

.center[.width-110[![](img/6-1/acc4.png)]]
.center[厦门公路网监控大数据平台]
.smallest[Xiaoliang Fan, etc., Big Data Analytics and Visualization with Spatio-Temporal Correlations for Traffic Accidents, ICA3PP 2015]

风险信息分析

.center[.width-100[![](img/6-1/acc5.png)]]
.center[厦门公路网事故时间/地理位置信息分析]

???
区域风险预测

- 北京公路网事故多发地区小时级预测
  - 考虑天气、时间、日期（周日/周末/假日）、车速

.center[.width-110[![](img/6-1/acc1.png)]]
.smallest[Honglei Ren, etc. A Deep Learning Approach to the Prediction of Short-term Traffic Accident Risk, 2017, arXiv:1710.09543v1]

区域风险预测

- 北京公路网事故多发地区小时级预测结果

.center[.width-110[![](img/6-1/acc2.png)]]
.smallest[Honglei Ren, etc. A Deep Learning Approach to the Prediction of Short-term Traffic Accident Risk, 2017, arXiv:1710.09543v1]

路段风险预测

- 美国休斯顿公路网周日下午5点-6点路段风险预测

.center[.width-90[![](img/6-1/acc3.png)]]
.smallest[Linhua Li, A GIS-Based Bayesian Approach For Analyzing Spatial-Temporal Patterns Of Traffic Crashes, MS Thesis, Texas A&M University, August 2006]

故障路段影响评估和规避

.center[.width-110[![](img/6-1/acc6.png)]]
.center[.smaller[（a）根据当前事故的影响计算出的路线（b）驾驶员接近事故位置时受影响区域的时变扩展（c）根据影响的准确预测计算出的路线]]
.smallest[Bei Pan, etc., Forecasting Spatiotemporal Impact of Traffic Incidents on Road Networks,
]

???
(a) route calculated based on current incident’s impact (b) time-varying expansion of impacted region as driver approaches the incident location (c) route calculated based on accurate prediction of impact

事故风险预测

.center[.width-60[![](img/6-1/acc7.png)]]
.center[仿真结果，考虑人流移动性]
.smallest[Quanjun Chen, etc., Learning Deep Representation from Big and Heterogeneous Data for Traffic Accident Inference, AAAI 2016]
---
# 内容
- 铁路视频监控
- 视觉机器人
- 视觉监控运营管理
- .red[视频云平台]
---
# 视频云平台

- 自动连接并管理成千上万个摄像头
- 支持视频流式传输，存储、重放和机器学习分析
- 实时计算机视觉的机器学习应用

---
# 室内视频监控

- 安全监控
- 媒体播放，智能照明，室温控制
- 门铃、重点场所监视器、网络摄像头和监视系统
- 在手机上远程控制搭载摄像头的巡检机器人

---
# 户外视频监控

- 交通信号灯、停车场、商场
- 监测应用
  - 入口传感器、运动检测器、视频监控
- 应用
  - 交通管理
  - 犯罪防范
  - 应急人员调度
  - 实体零售店（“拿上就走”）

---
# 技术

- 视频提取、存储、播放
- 直播、点播
- 低延时实时视频通话
- 计算机视觉和视频分析
- 设备管理、连接
- 安全
- 应用开发
- 计费

---
# 视频提取、存储、播放

- 自动配置，弹性扩展，支持从数百万台设备中提取视频流
- 持久存储和加密视频数据，并为其创建索引，以供检索
  - 可逐帧从流中检索数据，以构建实时应用程序
  - 帧级对象检索、片段元数据提取和收集、连续片段合并

???
存储和检索

- 持久存储
  - 使用对象（Object）存储作为底层数据存储
  - 可以持久可靠地存储
  - 可以设置和控制每个流的保留期，可以有限期，也可以无限期存储，可随时更改
- 检索
  - 可基于设备生成的时间戳或接收时间戳自动编制关于视频流数据索引
  - 可结合使用流级标签和时间戳轻松搜索和检索特定视频片段，以进行播放、分析和其他处理

---
# 视频应用

- 直播和点播
- 低延时实时视频通话
- 计算机视觉和视频分析

---
# 设备

- 智能手机
- 监控摄像机
- 雷达、激光雷达
- 无人机、卫星、行车记录仪
- 深度传感器

---
# 连接

- 可扩展
  - 轻松安全地将数十亿台设备连接到云
  - 支持数万亿条消息的路由、处理
- 随时跟踪所有设备并与其通信

???
设备连接方法

- HTTP
- WebSockets
- MQTT
  - 轻型通信协议
  - 专门设计，容许间断式连接
  - 最大限度减少代码在设备上占用的空间
  - 最大限度降低网络带宽要求

---
# 安全

- 访问安全
  - 身份识别和接入管理，控制对视频流的访问权限
  - 创建用户组操作策略，例如将数据输入视频流或从视频流中检索数据
- 数据安全
  - 静态加密：自动对视频流数据进行加密，保护静态数据。先加密，然再存储。因此，流数据始终处于静态加密状态
  - 传输安全：使用传输层安全性 (TLS) 进行安全流式传输，该协议可在两个互相通信的应用程序之间提供隐私和数据完整性。

???
例 1：智能城市交通摄像头

- 大都市里有 150 个安全摄像头，覆盖繁忙的交通路口
- 每个摄像头每天产生 260 MB 的视频数据
- 此数据被流式传输，在云中存储 2 周
- 在云中对五个摄像头数据运行行人计数算法，并生成视频片段摘要

例 2：视频监控和实时通话

- 一个安全系统提供商拥有 1000 个摄像头
- 功能 1：视频监控
  - 摄像头部署运动检测算法
  - 在检测到运动时进行流式传输
  - 假设摄像头平均每天传输 20 分钟，每分钟 7.5 MB 数据
  - 视频在云中存储 1 周
  - 其中 100 个摄像头的用户将使用手机 HLS 功能回放存储的视频

---
# 小结

- 铁路视频监控
- 视觉机器人
- 监控运营管理
- 视频云平台

---

class: middle, center

# 铁路智能运维

### 从一条异常日志开始追问

陈一帅

---
class: middle, center

# 导引

一列车正在运行，监测系统同时出现了 200 条报警。

**如果只能先检查一处，你会从哪条线索开始？**

---
# 先写下你的判断

1. 哪些现象可能是故障？
2. 哪些只是同一个故障引起的连锁报警？
3. 还需要哪些证据，才能决定处置方案？

暂时不求答对，先保留你的推理路径。

---
# 运维不只是“修理”

- 监测：系统正在发生什么？
- 诊断：哪些现象值得追查？
- 推理：它们可能由什么引起？
- 决策：人应该先采取什么行动？
- 复盘：这次经验如何帮助下一次？

---
class: middle, center

# 第一个问题

## 系统如何“被看见”？

---
# 三种常见线索

- **日志**：某个组件记录了什么事件？
- **指标**：温度、延迟、流量或错误率如何变化？
- **关系**：哪些设备、服务和作业相互依赖？

想一想：如果只有一条报警，缺少了哪两类信息？

---
# 从记录到可比较的数据

1. 统一时间和设备标识
2. 清理重复、缺失和噪声
3. 从文本中提取事件与参数
4. 把日志、指标和设备关系对齐

**哪一步做错了，最可能制造“假异常”？**

---
class: middle, center

# 第二个问题

## 什么才算异常？

---
# 异常不等于故障

- 数值突然偏离历史范围
- 变化的顺序与以往不同
- 多个指标的组合不常见
- 正常操作、天气或节假日也可能引起偏离

**模型能提醒“不寻常”，但谁来判断“是否危险”？**

---
# 学习正常，还是学习故障？

- 有标签的故障样本：可学习已知类型
- 只有正常运行数据：可寻找对“正常”的偏离
- 标签稀少：需要人机共同确认和迭代

选择方法前，先问：**手里的证据允许我们学什么？**

---
# 报警太多时怎么办？

- 合并重复报警
- 按影响范围和紧急程度排序
- 根据设备和服务关系聚合事件
- 保留不确定性，避免把“可能”说成“必然”

---
class: middle, center

# 第三个问题

## 怎样从现象追到根因？

---
# 先画出依赖关系

例如：

`传感器 → 通信网络 → 边缘设备 → 平台服务 → 业务应用`

如果下游同时报错，你会先检查每个下游组件，还是它们共同的上游？

---
# 知识图谱能帮什么忙？

- 记录设备、部件、故障与操作的关系
- 联系历史案例与当前现象
- 帮助缩小排查范围
- 为推理结果提供可追溯的路径

它不会自动保证结论正确；错误的知识也会引出错误的路径。

---
# 人机如何分工？

| AI 可以辅助 | 人需要负责 |
| --- | --- |
| 聚合事件、检测异常 | 确认场景与影响 |
| 给出排查顺序 | 衡量安全与成本 |
| 检索历史案例 | 审核证据与最终决策 |
| 记录处置过程 | 对行动后果承担责任 |

---
# 一次完整的探究

1. 选择一个设备或数字服务
2. 列出可观测的日志、指标和关系
3. 设计一种“不寻常”的情形
4. 画出从报警到根因的候选路径
5. 说明人应在哪个节点介入

---
# 回到开始的 200 条报警

现在请再回答：

- 你会如何合并、排序它们？
- 你需要哪些依赖关系？
- 哪一步可以交给 AI？
- 哪一个判断必须由人确认？

---
class: middle, center

# 带走一个新问题

如果系统从历史故障中学习，

**它会不会因此忽略从未发生过的风险？**
