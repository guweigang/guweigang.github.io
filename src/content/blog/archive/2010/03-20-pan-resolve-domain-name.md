---
title: "域名泛解析"
date: 2010-03-20
category: "历史归档"
tags: []
readTime: "1 分钟阅读"
description: "首先进入域名控制面板，增加一条A记录"
permalink: "blog/2010/03/20/pan-resolve-domain-name"
---
首先进入域名控制面板，增加一条A记录

```
*.xxx.com  => IP地址(xxx.xxx.xxx.xxx)
```

成功后，在CMD中随意ping一下，比如：

```
ping gwf.xxx.com
```

看看是否已指向xxx.xxx.xxx.xxx，如果成功说明域名已配置好
接着打开Apache的配置文件，做如下设置

```
ServerAdmin xxx@xxx.com
DocumentRoot /var/www/html/xxx
ServerAlias www.xxx.cn *.xxx.cn
ServerName xxx.cn
ErrorLog logs/dummy-xxx.cn-error_log
CustomLog logs/dummy-xxx.cn-access_log common
```

OK，已搞定
