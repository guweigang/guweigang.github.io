---
title: "solarphp自动包含的类"
date: 2010-01-01
category: "历史归档"
tags: []
readTime: "1 分钟阅读"
description: "$system/include/Solar.php"
permalink: "blog/2010/01/01/solarphp-automatically-included-in-class"
---
$system/include/Solar.php

```
// make sure these classes are loaded
        $list = array(
            'Base',
            'Class',
            'Config',
            'File',
        );
```

当找不到类时，就通过

```
// register autoloader
        spl_autoload_register(array('Solar_Class', 'autoload'));
```

进行查找。
