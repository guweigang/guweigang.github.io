---
title: "分数化简算法"
date: 2010-02-05
category: "历史归档"
tags: []
readTime: "1 分钟阅读"
description: "// @param denominator 分母"
permalink: "blog/2010/02/05/score-simplification"
---
```
// @param denominator 分母
// @param numerator 分子
// 化分母为正数
if (denominator < 0)
{
    numerator = -numerator;
    denominator = - denominator;
}

int a = abs(numerator);
int b = abs(denominator);

while( b>0 )
{
    int t  = a % b;
    a = b;
    b = t;
}
numerator /= a;
denominator /= a;
```
