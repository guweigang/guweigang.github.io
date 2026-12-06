---
title: "如何隐藏Virtualbox的任务栏？"
date: 2013-06-27
category: "历史归档"
tags: ["virtualbox", "statusbar"]
readTime: "1 分钟阅读"
description: "本文介绍如何隐藏Virtualbox的任务栏和状态栏"
permalink: "blog/2013/06/27/vbox-hide-statusbar"
---
Run the following command in your terminal (or command prompt):

VBoxManage setextradata global GUI/Customizations noMenuBar,noStatusBar

Start your VM. The Menu bar and the Status bar should be gone now.

To retrieve back your menu bar and status bar, run the command:

VBoxManage setextradata global GUI/Customizations MenuBar,StatusBar
While the menu bar is gone, you might want to learn some Virtualbox keyboard shortcuts to quickly access the menu options.

Bring up the menu options – Host + HOME
