---
title: "solar- system-1.01-win-0.2发布"
date: 2010-05-13
category: "历史归档"
tags: ["solar", "solar win", "solarphp"]
readTime: "1 分钟阅读"
description: "本版的更新："
permalink: "blog/2010/05/13/solar-system-1_0_1-win-0_2-release"
---
本版的更新：

1. 添加solar.bat文件
2. 添加phpenv.ini文件

那 么，你就可以不设置系统环境变量了。只需要把php.exe和php.ini的位置按格式写在phpenv.ini中即可。
详见：

> ~~++~~ english instruction ~~++~~
> [How]
>
>
>
> 1. please modify phpenv.ini in this dir to config the php envirenment variables.
>
>
>
> where:
> PHP\_EXE represents the path of the php.exe;
> PHP\_CLI represents the path of the php.ini(the one apache use);
>
>
>
> 1. open cmd and swich to /script dir, as blow:
>
>
>
> C:\Users\ROY>d:
>
>
>
> D:\>cd wamp\www\solarwin1.01\script
>
>
>
> D:\wamp\www\solarwin1.01\script>dir
> phpenv.ini solar readme
> solar.bat
>
>
>
> D:\wamp\www\solarwin1.01\script>solar make-vendor Acme
>
>
>
> [Note]
> Don't open phpenv.ini with notepad, it may display all things in on line. Use wordpad or editplus instead.
>
>
>
> [Author]
> roy - [roy@solarphp.cn](mailto:roy@solarphp.cn) - [[http://roygu.com](http://roygu.com)](../)
>
>
>
> [Thanks]
> Mainly thanks to "大P([[http://1326.net](http://1326.net)](http://1326.net/))".
>
>
>
> [Copyright]
> 2010 - [[http://solarphp.cn](http://solarphp.cn)](http://solarphp.cn/) - [[http://solarphp.org.cn](http://solarphp.org.cn)](http://solarphp.org.cn/)
>
>
>
> [Date]
> 2010-5-13
>
>
>
> ~~++~~ 中文指南 ~~++~~
> [配置]
>
>
>
> 1. 请修改本目录下的phpenv.ini文件，配置PHP环境变量。其中，变量PHP\_EXE代表PHP执行文件的路径；PHP\_CLI代表php.ini 文件的路径（apache加载的那个）
> 2. 打开CMD，如下操作：
>
>
>
> C:\Users\ROY>d:
>
>
>
> D:\>cd wamp\www\solarwin1.01\script
>
>
>
> D:\wamp\www\solarwin1.01\script>dir
> phpenv.ini solar readme
> solar.bat
>
>
>
> D:\wamp\www\solarwin1.01\script>solar make-vendor Acme
> [注意]
> 不要使用windows记事本打开phpenv.ini，它可能会把文件里的所有内容显示为 一行。使用windows自带的wordpad或editplus打开。
> [作者]
> 校长 - [roy@solarphp.cn](mailto:roy@solarphp.cn) - [[http://roygu.com](http://roygu.com)](../)
> [致 谢]
> 感谢"大P([[http://1326.net](http://1326.net)](http://1326.net/))"。
> [版 权]
> 2010 - [[http://solarphp.cn](http://solarphp.cn)](http://solarphp.cn/) - [[http://solarphp.org.cn](http://solarphp.org.cn)](http://solarphp.org.cn/)
> [时 间]
> 2010-5-13

下载：
[[http://solarphp.cn/download/solar-system-1.01-win-latest.rar](http://solarphp.cn/download/solar-system-1.01-win-latest.rar)](http://solarphp.cn/download/solar-system-1.01-win-latest.rar)
