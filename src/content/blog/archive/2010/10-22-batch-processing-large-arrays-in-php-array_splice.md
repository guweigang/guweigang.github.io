---
title: "PHP中大数组分批处理array_splice"
date: 2010-10-22
category: "历史归档"
tags: []
readTime: "1 分钟阅读"
description: "上次碰到一个大数组分批处理问题，一直想要一个完美的解决方案。看代码吧："
permalink: "blog/2010/10/22/batch-processing-large-arrays-in-php-array_splice"
---
上次碰到一个大数组分批处理问题，一直想要一个完美的解决方案。看代码吧：

```
    $sms = array('a', 'b', '...'); //假设有921个值
while(!empty($sms))
{
    $_sub = array_splice($sms, 0, 100); //每次取出$sms中100个
    $send = implode(',',  $_sub); //处理
}
```
