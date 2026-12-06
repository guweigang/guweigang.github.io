---
title: "[转]无密码卸载Symantec Endpoint Protection 11"
date: 2011-10-31
category: "历史归档"
tags: []
readTime: "1 分钟阅读"
description: "不需要密码卸载Symantec Endpoint Protection 11的步骤:"
permalink: "blog/2011/10/31/no-password-uninstall-symantec-endpoint-protection-11"
---
不需要密码卸载Symantec Endpoint Protection 11的步骤:

1. 点击“开始”按钮 -> 运行 (或直接： Window徽标键 + R)
2. 输入 smc -stop. 如果要密码，则打开注册表(Window徽标键 + R; 输入 regedit; 敲回车) ，然后找到 HKEY\_LOCAL\_MACHINE\SOFTWARE\Symantec\Symantec Endpoint Protection\SMC，在右边删除类似于 smc\_exit\_test 的键，然后再在运行里输入 smc -stop 。
3. 现在继续到 HKEY\_LOCAL\_MACHINE\SOFTWARE\Symantec\Symantec Endpoint Protection\SMC.，在右边删除类似于 smcinstdata 的键。
4. 现在你可以到 添加删除程序 里无需密码就可以卸载 SEP 11。
