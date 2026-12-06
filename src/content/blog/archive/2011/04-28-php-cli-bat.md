---
title: "PHP CLI Bat"
date: 2011-04-28
category: "历史归档"
tags: []
readTime: "1 分钟阅读"
description: "恩，在Windows下用BAT调用PHP。"
permalink: "blog/2011/04/28/php-cli-bat"
---
恩，在Windows下用BAT调用PHP。

```
    TITLE PHP CLI BAT
COLOR B0
@echo off
cls
echo.
php -n test.php
echo.
pause
```

test.php内容：

```
<?php
echo "Hello, Wordl!\n";
echo "你好，世界！";
```

结果（当然，要显示中文，要用ASCII编码）：
[[![php_cli_cmd.jpg](http://roygu.com/2011/04/php/php-cli-bat.html/attachment/php_cli_cmd][[[http://roygu.com/wp-content/uploads/2011/04/php_cli_cmd.jpg)]]]]
