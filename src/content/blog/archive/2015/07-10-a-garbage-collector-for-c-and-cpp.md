---
title: "一个C/CPP垃圾回收器"
date: 2015-07-10
category: "历史归档"
tags: ["c", "garbage"]
readTime: "1 分钟阅读"
description: "C/CPP自动垃圾回收器"
permalink: "blog/2015/07/10/a-garbage-collector-for-c-and-cpp"
---
## 简介

保守的垃圾加收器可以规代C语言的```malloc```和C++的```new```。它让你像
往常一样申请内存，但是不需要手动释放它。当回收器检测到某些内存不需要被
访问时，会自动回收它们。
