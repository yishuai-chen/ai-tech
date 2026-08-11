class: middle, center

### AI技术和云技术在视频监控中的应用

# 云计算概念

陈一帅

[yschen@bjtu.edu.cn](mailto:yschen@bjtu.edu.cn)

北京交通大学网络智能实验室

.footnote[铁路综合视频监控维护管理培训班]

---

class: middle, center

# 云计算

.center[.width-90[![](img/6-3/1-cloud.jpg)]]

---

# 内容

- .red[云计算的起源]
- 云计算的组成
- 云计算的服务模式
- 虚拟化
- 微服务

???
The development of the digital computer led computation to join experiment and theory as a third major paradigm of scientific discovery and engineering design. Supercomputers became essential lab instruments. In the 40 years that followed, the power of supercomputers has grown by a factor of over one billion. But now science is rapidly evolving into a fourth paradigm [153] of data-driven discovery.

T. Hey, S. Tansley, and K. Tolle. The Fourth Paradigm: Data-Intensive Scientific Discovery. Kindle, 2009.

---

# 云计算的起源

- 大型网络公司业务规模庞大
  - 腾讯、百度、阿里、谷歌、亚马逊、微软
- 为自己的业务建设了大规模信息基础设施
  - 存储、计算、网络
- 这些信息基础设施利用率不高
  - 亚马逊首席执行官对其计算机数量和利用率低感到惊讶
  - 因为这是为高峰负载（圣诞节）设计的
- 开放它们
  - 2006 年 8 月 25 日，亚马逊宣布 EC2
  - 云的诞生

???

The technology companies whose business depends on understanding their online customers are the same companies that have built the cloud to handle data analytics workloads.

As a result, data science and machine learning are now among the most in-demand technical specialties [215].

R. Orihuela and D. Bass. Help wanted: Black belts in data, Jun 2015. http://www.bloomberg.com/news/articles/2015-06-04/help-wanted-black-belts-in-data.

To meet the needs of “big data” analysis, cloud builders are rapidly evolving cloud data centers architectures down paths pioneered by the supercomputer vendors.

云的起源

⇒ Birth of Cloud Computing in reality
(Prior theoretical concepts of computing as a utility)

- Amazon’s CEO was amazed by the number of computers in their datacenter and their low utilization
- Computing facilities are designed for peak load (Christmas)
- Needed a way to rent unused capacity, like renting their warehouses and other infrastructure
  ⇒ Develop an application programming interfaces (APIs) to remotely use computers.
- So began the computer rental business that we now call cloud computing.
- Sharing an underutilized resource is good for cloud service customers as well as for the cloud service providers.
  Ref: Raj Jain and Subharthi Paul, "Network Virtualization and Software Defined Networking for Cloud Computing - A Survey," IEEE Communications Magazine, Nov 2013, pp. 24-31, ISSN: 01636804, DOI: 10.1109/MCOM.2013.6658648,

---

# 内容

- 云计算的起源
- .red[云计算的组成]
- 云计算的服务模式
- 虚拟化
- 微服务

???
The development of the digital computer led computation to join experiment and theory as a third major paradigm of scientific discovery and engineering design. Supercomputers became essential lab instruments. In the 40 years that followed, the power of supercomputers has grown by a factor of over one billion. But now science is rapidly evolving into a fourth paradigm [153] of data-driven discovery.

T. Hey, S. Tansley, and K. Tolle. The Fourth Paradigm: Data-Intensive Scientific Discovery. Kindle, 2009.

---

# 云计算

- 存储
  - 低成本，大容量
- 计算
  - 多核处理器
  - 数据中心，服务器集群
- 网络
  - 100G 以太网
  - 大规模高速 Clos 网络连接
  - 最小化任何规模的延迟

???

Why Big Data Now?

1. Low cost storage to store data that was discarded earlier
2. Powerful multi-core processors
3. Low latency possible by distributed computing: Compute clusters and grids connected via high-speed networks
4. Virtualization  Partition, Aggregate, isolate resources in any size and dynamically change it  Minimize latency for any scale
5. Affordable storage and computing with minimal man power via clouds
    Possible because of advances in Networking
6. Better understanding of task distribution (MapReduce), computing architecture (Hadoop),
7. Advanced analytical techniques (Machine learning)
8. Managed Big Data Platforms: Cloud service providers, such as Amazon Web Services provide Elastic MapReduce, Simple Storage Service (S3) and HBase – column oriented database. Google’ BigQuery and Prediction API.
9. Open-source software: OpenStack, PostGresSQL

使大数据成为可能的因素（大数据侧重分析）

1. Big data has become possible due to low cost storage, high performance servers, high-speed networking, new analytics
2. Google File System, BigTable Database, and MapReduce framework sparked the development of Apache Hadoop.
3. Key components of Hadoop systems are HDFS, Avro data serialization system, MapReduce or YARN computation engine, Pig Latin high level programming language, Hive data warehouse, HBase database, and ZooKeeper for reliable distributed coordination.
4. Discovering patterns in data and using them is called Analytics. It can be descriptive, predictive, or prescriptive
5. Types of Databases: Relational, SQL, NoSQL, NewSQL,
   Key-Value Pair (KVP), Document, Columnar, Graph, and
   Spatial

---

# 云计算的组成

- 一台弹性计算机
  - 按需存储和计算
  - 对象存储以及虚拟机和容器的执行
- 一种模型
  - 对可配置资源（网络，服务器，存储，应用程序和服务）共享池的便捷、按需网络访问
  - 这些资源可以以最少的管理工作量或服务提供商交互，进行快速配置和释放

???

- 资源的可伸缩性
- Infrastructure as a service (IaaS)
  (NIST)

> Cloud computing is a model for enabling convenient, on-demand network access to a shared pool of configurable computing resources (e.g., networks, servers, storage, applications, and services) that can be rapidly provisioned and released with minimal management effort or service provider interaction.

- National Institute of Standards and Technology (NIST)
  http://www.nist.gov/itl/cloud/
- Key Characteristics:
- On-Demand self-service
- Scalable
- Shared
- Ubiquitous access
- Rapid provisioning/released
- Minimal management

四种技术的融合使云成为可能。

- 硬件虚拟化和多核芯片使在云中进行动态配置成为可能
- 网格计算技术奠定了计算云的必要基础
- 面向服务的体系结构（SOA），Web 2.0 和平台的 mashup 的最新进展将云推向了另一个新的台阶
- 自主计算和自动化数据中心操作已启用云

Why Cloud?

- Clouds are better than private data center, because of they are on-demand, large-scale, and dispersed.

10 Laws of Cloudonomics

1. Utility services cost less even though they cost more. (Customers don't pay when they don't use it).
2. On-Demand trumps forecasting. (Forecasting is often wrong.)
3. The peak of the sum is never greater than the sum of the peaks.
4. Aggregate demand is smoother than individual.
5. Average unit costs are reduced by distributing fixed costs over more units of output.
6. Superiority in numbers is the most important factor in the result of a combat
   (Numerical superiority is the key to winning battles.)
7. Space-time is a continuum.
   (You can reduce time by having more VMs)
8. Dispersion is the inverse square of the latency.
9. Don't put all your eggs in one basket.
   (High reliability with many data centers per CSP).
10. An object at rest tends to stay at rest.
    (Private datacenters are located in suboptimal locations: headquarters).
    While cloud data centers are located optimally)

Ref: Joe Weinman, "The 10 Laws of Cloudonomics," Sep 7, 2008, http://gigaom.com/2008/09/07/the-10-laws-of-cloudonomics

AWS

The introduction by Amazon of its Elastic Compute Cloud (EC2) service in 2006 marked the true beginning of cloud computing.

AWS 公共云由最高管理层，PaaS 和 IaaS 平台以及在全球各个区域的可用性区域中的数据中心之上构建的全球基础架构组成。

实时 VM 迁移步骤

将 VM 从 Dom0 域实时迁移到启用 XEN 的目标主机

---

# 视频的特点

- 数据量大
- 数据产生速度快
- 数据维度高、类型多
- 要求底层信息基础设施具有可伸缩性（scalability）
- 云提供这种可伸缩性

???

- 虚拟化
- 微服务
> Big Data refers to digital data volume, velocity and/or variety whose management requires scalability across coupled horizontal resources

---

# 内容

- 云计算的起源
- 云计算的组成
- .red[云计算的服务模式]
- 虚拟化
- 微服务

---

# 云的三种服务模式

- Infrastructure as a service (IaaS)
  - 提供基础设施，如虚拟机，存储和网络
  - 用户可以自己管理，在上面部署自己的操作系统和软件
  - Amazon AWS
- Platform as a service (PaaS)
  - 提供软硬件平台，包括硬件和操作系统，开发和管理工具
  - 用户可以利用这些工具，开发和部署他们的软件
  - Microsoft Azure
- Software as a service (SaaS)
  - 具有用户界面的完整应用程序，用户直接用
  - 如 Salesforce.com

???

Cloud Service Models

Application
Operating System
Hardware

- Infrastructure as a service (IaaS): Provide virtual machines, storage, and network facilities that users can manage. Users install their own operating systems and software, e.g., Amazon Web Services
- Platform as a service (PaaS): Includes hardware and operating systems, development and administrative tools. Users develop and deploy their software, e.g., Microsoft Azure
- Software as a service (SaaS): Complete application with a user interface, e.g., Google Docs, Gmail, Salesforce.com

PaaS

.center[.width-100[![](img/6-11/13-paas-emr.png)]]

---

# SaaS

- Salesforce CRM（客户关系管理）SaaS 服务
  - 销售云：管理客户资料，跟踪商机，优化活动
  - 服务云：创建，跟踪和路由服务案例，包括社交媒体网络服务
  - 市场云：社交营销，从社交媒体中识别销售线索，发现粉丝
  - 数据云：获取和管理 CRM 记录
  - 协作云：业务协作
  - 分析云：基于机器学习的销售绩效分析
  - 定制云：在标准 CRM 应用程序之上创建附加应用程序

---
# 内容

- 云计算的起源
- 云计算的组成
- 云计算的服务模式
- .red[虚拟化]
- 微服务

---
# 虚拟化的好处

- 最小化硬件成本（CapEx）
  - 一台物理硬件上的多个虚拟服务器
- 能够轻松将 VM 移至其他数据中心
  - 提供灾难恢复，硬件维护
  - 跟随太阳（活跃的用户）或跟随月亮（便宜）
- 合并空闲的工作负载，释放未使用的物理资源
  - 用户流量是突发性的和异步的，提高设备利用率，省电
- 更轻松的自动化（降低 OpEx）
  - 简化的硬件和软件供应/管理
- 可扩展、灵活，支持多种操作系统


---
# 容器

- 一种虚拟化方法
- 在同一操作系统上运行许多应用
  - 这些应用共享操作系统及其开销
- 但不会互相干扰
  - 未经明确许可就无法访问彼此的资源
- 像公寓一样 ⇒ 容器

---
# 容器的隔离

- 容器将应用程序及其所有库依赖关系和数据打包到一个易于管理的单元中
- 每个容器有自己的网络，主机名，域名，进程，用户，文件系统，IPC，互不干扰
- Docker 允许在封装所有应用程序依赖项的容器中供应应用程序
  - 该应用程序可以看到一个完整的私有进程空间，文件系统和网络接口，与同一主机操作系统上其他容器中的应用程序隔离
  - 例如，容器中的“显示进程”（在 Linux 上为 ps）命令将仅显示容器中的进程

---
# 容器的轻量级

- 在操作系统上提供隔离，轻量级
- 比 VM 轻
  - 是一个应用
  - 应用和它的依赖库、配置、数据的打包
- 启动快
  - 可以在几秒钟内将应用程序初始化并运行
- 比 Process 重
  - 一个容器内能运行多个 Process

---
# 容器的低成本

- 在一个操作系统上运行多个容器
- 所有容器共享操作系统
- CapEx 和 OpEx

---
# 容器的优点

- 具有虚拟机的所有良好特性
- 可移植
  - 容器从 Image 中生成，也可以另存为 Image
  - 同一个 Image 可以在个人计算机，数据中心或云中运行
  - 可以停下来、保存并移动到另一台计算机上或以后运行
- 可扩展
  - 可以在同一台计算机或不同计算机上运行多个副本
- 灵活
  - 可根据容器构建时的设计来限制或不限制操作系统资源

---
# 内容

- 云计算的起源
- 云计算的组成
- 云计算的服务模式
- 虚拟化
- .red[微服务]

---
# 微服务

- 大型云应用程序的主要设计范式
- 消息 + 参与者
  - 计算由许多进行消息通信的参与者执行
  - 每个参与者都有自己的内部专用内存，并且在收到消息后开始行动
  - 根据消息，它可以更改内部状态，也可以向其他参与者发送消息
  - 参与者可实现为功能单一的 Web 服务 （Unix 设计原则）
- 如果服务无状态，就是微服务
  - 微服务通常被实现为容器实例

---

# 微服务系统模型

- 微服务构成群（Swarm）
- 微服务利用云中的虚拟网络进行异步通信

.center[.width-100[![](img/6-11/10-microservice.png)]]

---

# 微服务适合大规模互联网应用

- 大型在线服务的需求
  - 需要支持数千个并发用户
  - 在维护和升级的同时，还必须保持每天 24 小时在线
- 微服务集群，可伸缩

???

design and build a large, heterogeneous application that is secure, maintainable, fault tolerant, and scalable.

DevOps

particularly important for large online services that need to support thousands of concurrent users.

The app must remain up twenty-four hours a day while being maintained and upgraded.

This task is closely related to a software engineering methodology called DevOps, which integrates product delivery, quality testing, feature development, and maintenance releases in order to improve reliability and security and provide faster development and deployment cycles.

From the programmer’s perspective this is a “you built it, so now you run it” philosophy. Updates to parts of this system occur while the system is running, so the developers are tightly integrated with the IT professionals who manage the system.

---

# 微服务组件设计

- 将应用程序划分为小型、独立的微服务组件
- 每个微服务必须能独立于其他微服务进行管理
  - 复制，扩展，升级和部署
- 每个微服务仅具单一功能，在有限上下文中运行
  - 责任有限，对其他服务的依赖也有限
- 所有微服务都应能支持不断发生故障和恢复
- 尽可能重用现有可信服务，如数据库，缓存和目录

---

# 微服务组件间通信

- 组件之间通过简单，轻便的机制进行通信
- 通信机制
  - REST Web 服务调用
  - RPC 机制（例如 Google 的 Swift）
  - 高级消息队列协议（AMQP）

???

partition the application into small, independent service components communicating with simple, lightweight
mechanisms.

The microservice paradigm design rules dictate that each microservice must be able to be managed, replicated, scaled, upgraded, and deployed independently of other microservices.

Each microservice must have a single function and operate in a bounded context; that is, it has limited responsibility and limited dependence on other services.

When possible one should reuse existing trusted services such as databases, caches, and directories.

All microservices should be designed for constant failure and recovery.

The communication mechanisms used by microservice systems are varied: they include REST web service calls, RPC mechanisms such as Google’s Swift, and the Advanced Message Queuing Protocol
(AMQP).

---

# 微服务的广泛应用

- 微服务理念已被广泛采用
  - Netflix，Google，Microsoft，Spotify 和 Amazon
- 云中的应用被设计成可扩展的服务
  - 如 Web 服务器或移动应用程序的后端
  - 接受来自远程客户端的连接，并根据客户端请求执行一些计算并返回响应
  - 处理来自远程传感器的事件，通知控制系统如何响应
  - 如当地球传感器检测到以明显方式发生的地面震动时，会发出地震警告
- 大数据系统

???

The microservice philosophy has been adopted in various forms by many companies, including Netflix, Google, Microsoft, Spotify, and Amazon.

The cloud is designed to host applications that are realized as scalable services, such as a web server or the backend of a mobile app. Such applications accept connections from remote clients and, based on the client request, perform some computation and return a response.

processes events from remote sensors, with the goal of informing a control system on how to respond, as when geosensors detecting ground motion tremors occurring in a significant pattern sound an earthquake warning.

---

# 微服务的管理

- 大规模微服务应用，需要管理大量分布式通信服务
- 管理平台
  - 启动实例
  - 停止实例
  - 创建新版本
  - 扩展实例数量

???

To build a substantial microservice application, you need to build on a platform that can manage large collections of distributed, communicating services.

use a resource manager to launch instances, stop them, create new versions, and scale their number up and down.

管理工具

- Mesos
- Docker
  - Kubernetes: Google 云容器调度程序
  - Swarm: Docker 容器调度程序
  <!-- - Compose: Docker 容器组管理工具，允许容器通过消息相互通信 -->

---

# 小结

- 云计算的起源
- 云计算的组成
- 云计算的服务模式
- 虚拟化
- 微服务

---

class: center, middle, inverse
# 人工智能技术的应用与创新
## 模块六｜多模态与云平台
### 从整课 PPT 拆分的自学课件

---

class: middle, center
# 导引

文字、图像、视频与模型连接后，需要怎样的算力、存储、实时性和权限？

先写下你的判断，再进入材料寻找证据。


---

# GPU 与算力

为什么 AI 需要 GPU？

因为图像、视频和大模型计算量极大。

- 一张高清图像有大量像素；
- 视频每秒有很多帧；
- 深度模型有很多层、很多参数；
- 训练和推理需要大量矩阵计算。

GPU 像大量“小计算员”同时工作，适合做并行计算。

---

# 现场演示：让 AI 理解一张图片

可以用手机拍一张非敏感、非隐私的现场图片或课件图片，然后问：

```text
请解释这张图片的主要内容。
请分三点说明：
1. 画面中有哪些主要对象；
2. 它们之间可能有什么关系；
3. 如果这是一个客运现场画面，需要注意什么。
```

提醒：真实生产画面、旅客人脸、内部系统界面，不建议上传到公开 AI 工具。

---

class: center, middle

# 云计算与视频云平台

---

# 为什么需要云计算？

视频、图片、语音、文本、模型都需要存储和计算。

云计算提供：

- 存储：大量视频和文件；
- 计算：运行 AI 模型；
- 网络：连接摄像头、终端和后台；
- 弹性扩展：需要更多资源时快速增加；
- 工具平台：便于开发、测试和部署应用。

云不是“神秘的地方”，而是被虚拟化、集中管理的计算资源。

---

# 视频云平台的基本能力

一个视频云平台通常包括：

- 视频采集；
- 视频传输；
- 流式存储；
- 直播与点播；
- 检索与索引；
- 权限管理；
- 数据加密；
- 智能分析。

对客运现场来说，实时性、安全性、稳定性同样重要。
