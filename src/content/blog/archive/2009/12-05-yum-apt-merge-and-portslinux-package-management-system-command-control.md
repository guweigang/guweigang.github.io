---
title: "Yum\\Apt\\Emerge和PortsLinux包管理系统的命令对照"
date: 2009-12-05
category: "历史归档"
tags: []
readTime: "1 分钟阅读"
description: "本文主要介绍Yum，Apt，Emerge和Ports等4种Linux/BSD包管理系统的命令对照"
permalink: "blog/2009/12/05/yum-apt-merge-and-portslinux-package-management-system-command-control"
---
本文主要介绍Yum，Apt，Emerge和Ports等4种Linux/BSD包管理系统的命令对照

Yum用于各种基于RPM的发行版，如RHEL，Fedora，红旗等。 
Apt用于各种基于DEB的发行版，如Debian，Ubuntu。 
Emerge用于Gentoo。 
Ports用于FreeBSD。

下面进行简单的比较：

1，更新软件列表（Package Tree）：

```
yum check-update 
apt-get update 
emerge --sync 
cvsup -g -L 2 ports-supfile && portsdb -Uu
```

2，安装一个包：

```
yum install  
apt-get install  
emerge  
portinstall
```

3，删除一个包：

```
yum remove  
apt-get remove  
emerge --unmerge  
pkg_delete
```

4，查询一个包的信息：

```
yum info  
apt-cache showpkg  
emerge -vp  
pkg_info
```

5，升级所有软件：

```
yum -y update 
apt-get upgrade 
emerge -u world 
portupgrade -a
```
