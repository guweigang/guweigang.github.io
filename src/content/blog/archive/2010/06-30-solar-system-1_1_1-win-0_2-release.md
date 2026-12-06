---
title: "solar- system-1.1.1-win-0.2发布"
date: 2010-06-30
category: "历史归档"
tags: []
readTime: "1 分钟阅读"
description: "在@libear的测试、帮助下，发现了 solar-system-1.1.1-win-0.1的三个Bug，描述如下："
permalink: "blog/2010/06/30/solar-system-1_1_1-win-0_2-release"
---
在[@libear](http://libears.com/)的测试、帮助下，发现了 solar-system-1.1.1-win-0.1的三个Bug，描述如下：
1.创建Public Symlink时，即使创建成功也会提示failed消息
2.如果进入script目录使用solar命令，那么将无法找到相应的Public目录
3.unlink目录提示无权限删除相应符号链接

Here, we are pleased to release the second version of solar-system-1.1.1-win. The three bugs mentioned above have been fixed. More information, Please read README2.

You can download it from here: [http://solarphp.cn/download/solar-system-1.1.1-win-0.2.rar](http://solarphp.cn/download/solar-system-1.1.1-win-0.2.rar)
You can always download the latest version for solar-system-1.1.1-win here: [http://solarphp.cn/download/solar-system-1.1.1-win-latest.rar](http://solarphp.cn/download/solar-system-1.1.1-win-latest.rar)

Enjoy~

<sup>[1](#fn.1)</sup> link public
@ /source/solar/Solar/Cli/LinkPublic.php [update]

you should alway use absolute path information here

- 
- add $system before relative path

---

#line 101
wrong message tips,if exec("mklink tgt src") success, it returns
"symbolic link created for foo.php bar.php"

- 
- change it to "complete".

<sup>[2](#fn.2)</sup> unlink vendor
@ /source/solar/Solar/Cli/UnlinkVendor.php [update]

on windows platform, you can only use unlink for files, not for directories.

- 
- make a conditon to judge resource type befor processing

## Footnotes:

1

DEFINITION NOT FOUND.

2

DEFINITION NOT FOUND.
