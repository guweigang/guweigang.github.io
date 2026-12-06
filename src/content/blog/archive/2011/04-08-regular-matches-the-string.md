---
title: "正则匹配字符串“@xxx:”中的xxx"
date: 2011-04-08
category: "历史归档"
tags: []
readTime: "1 分钟阅读"
description: "正则匹配字符串“@xxx:”中的xxx，不含引号，可能是微博中的应用吧，反正今天老风问起了，我就试着写了下，xxx代表数字、字母、下划线或中文。"
permalink: "blog/2011/04/08/regular-matches-the-string-"
---
正则匹配字符串“@xxx:”中的xxx，不含引号，可能是微博中的应用吧，反正今天老风问起了，我就试着写了下，xxx代表数字、字母、下划线或中文。

```
@([_0-9a-zA-Z\x{4e00}-\x{9fa5}]+):
```

效果：
[[![2011-4-8-21-32-21.png](http://roygu.com/2011/04/regular/%e6%ad%a3%e5%88%99%e5%8c%b9%e9%85%8d%e5%ad%97%e7%ac%a6%e4%b8%b2%e2%80%9cxxx%e2%80%9d%e4%b8%ad%e7%9a%84xxx.html/attachment/2011-4-8-21-32-21][[[http://roygu.com/wp-content/uploads/2011/04/2011-4-8-21-32-21.png)]]]]
