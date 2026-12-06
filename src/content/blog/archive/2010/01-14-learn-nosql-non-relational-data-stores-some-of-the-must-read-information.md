---
title: "了解NoSQL 非关系型数据存储的一些必读资料"
date: 2010-01-14
category: "历史归档"
tags: []
readTime: "3 分钟阅读"
description: "NoSQL 是非关系型数据存储的广义定义。它打破了长久以来关系型数据库与 ACID 理论大一统的局面。NoSQL 数据存储不需要固定的表结构，通常也不存在连接操作。在大数据存取上具备关系型数据库无法比拟的性能优势。该术语在 2009 年初得到了广泛认同。"
permalink: "blog/2010/01/14/learn-nosql-non-relational-data-stores-some-of-the-must-read-information"
---
NoSQL 是非关系型数据存储的广义定义。它打破了长久以来关系型数据库与 [ACID](http://en.wikipedia.org/wiki/ACID) 理论大一统的局面。NoSQL 数据存储不需要固定的表结构，通常也不存在[连接](http://en.wikipedia.org/wiki/Join_%28SQL%29)操作。在大数据存取上具备关系型数据库无法比拟的性能优势。该术语在 2009 年初得到了广泛认同。
当今的应用体系结构需要数据存储在[横向伸缩性](http://en.wikipedia.org/wiki/Scalability)上能够满足需求。而 NoSQL 存储就是为了实现这个需求。Google 的 [BigTable](http://en.wikipedia.org/wiki/BigTable)与 [Amazon](http://en.wikipedia.org/wiki/Amazon) 的 [Dynamo](http://en.wikipedia.org/wiki/Dynamo_%28storage_system%29)是非常成功的商业 NoSQL 实现。一些开源的 NoSQL 体系，如Facebook 的 [Cassandra](http://en.wikipedia.org/wiki/Cassandra_%28database%29)， Apache 的[HBase](http://en.wikipedia.org/wiki/HBase)，也得到了广泛认同。
如果您刚接触 NoSQL，那有必要学习一些背景知识。下列资料是Kas Thomas，一位国外的[技术分析师](http://asserttrue.blogspot.com/)认为非常有价值的 NoSQL 相关必读资料：
[Amazon Dynamo 论文](http://s3.amazonaws.com/AllThingsDistributed/sosp/amazon-dynamo-sosp2007.pdf)。几乎所有懂 NoSQL 的人都阅读过它。
Google 的 [Bigtable 论文](http://labs.google.com/papers/bigtable.html)。 也许您已经耳熟能详。
Werner Vogels 的 [Eventually Consistent](http://www.allthingsdistributed.com/2008/12/eventually_consistent.html) （发布于 [ACM Queue](http://delivery.acm.org/10.1145/1470000/1466448/p14-vogels.pdf?key1=1466448key2=8241830621coll=GUIDEdl=GUIDECFID=65986758CFTOKEN=76261788)）。如果您对最终一致性不是非常清晰，请阅读这篇文章。
Brewer 的 CAP 理论（可伸缩性的基础）在[这里](http://www.julianbrowne.com/article/viewer/brewers-cap-theorem)可以找到非常好的诠释。也可以看看 2000 7 月 PODC 上 Brewer的[原始幻灯片](http://www.cs.berkeley.edu/%7Ebrewer/cs262b-2004/PODC-keynote.pdf)。
[在 2009 年 6 月在 SFO 的 NoSQL 见面会的幻灯片](http://blog.oskarsson.nu/2009/06/nosql-debrief.html)。这些资料可以用经典的、关键的、将影响巨大的、值得纪念的来形容。
[SQL Databases Don't Scale](http://adam.blog.heroku.com/past/2009/7/6/sql_databases_dont_scale/) 是一篇简短、基础、直切问题的文章。除非您是一位在伸缩性问题上身经百战的数据库管理员，否则，这篇文章讲述的内容对于您可能是非常关键的。
[Jonathan Ellis](http://twitter.com/spyced) 的文章 [NoSQL Ecosystem](http://www.rackspacecloud.com/blog/2009/11/09/nosql-ecosystem/) 以表格的方式对当今主流的分布式数据库做了比较。类似的比较还有 [Quick Reference to Alternative data storages](http://themindstorms.blogspot.com/2009/05/quick-reference-to-alternative-data.html)。Ellis 的文章除了表格对比外对于想了解 NoSQL 生态的人来说是非常值得一读的，该文章内涵丰富，短小精悍；而 [Quick Reference to Alternative data storages](http://themindstorms.blogspot.com/2009/05/quick-reference-to-alternative-data.html) 主要是表格，这些表格对比的内容又比 Ellis 的完整。
 **【相关国外资源】** 
[[http://nosql-databases.org/](http://nosql-databases.org/)](http://nosql-databases.org/) 该站点的标语是：非关系型世界的终结向导！，该站点非常确信自己是：在互联网上拥有 NoSQL 相关链接最多的网站。总之，该网站值得关注。
另外，作为 NoSQL 极客（geeks），请 follow [@nosqlupdate](http://twitter.com/nosqlupdate)。另外，请 follow [@al3xandru](http://twitter.com/al3xandru) （[MyNoSQL blog](http://nosql.mypopescu.com/) 与 [NoSQL Week in Review](http://nosql.mypopescu.com/post/272903545/nosql-week-review-part-1) 的创建者）。[NoSQL Week in Review](http://nosql.mypopescu.com/post/272903545/nosql-week-review-part-1) 比较新，希望能保持正常更新，因为它确实很棒！
当然，您还可以看看 Ricky Ho 最近的博文，他总结了一些分布式数据存储技术关键点。他的博文中有两篇非常值得一看的文章：[Query Processing for NoSQL Databases](http://horicky.blogspot.com/2009/11/query-processing-for-nosql-db.html)，还有 [NoSQL Design Patterns](http://horicky.blogspot.com/2009/11/nosql-patterns.html)（《程序员》杂志有译文）。
