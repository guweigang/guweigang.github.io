---
title: "solarphp自动注册的类"
date: 2010-01-01
category: "历史归档"
tags: []
readTime: "1 分钟阅读"
description: "1. $system/include/Solar.php"
permalink: "blog/2010/01/01/solarphp-automatically-registered-class"
---
1. $system/include/Solar.php

```
array(
'inflect'  =>  'Solar_Inflect',
'locale'   =>  'Solar_Locale',
'request'  =>  'Solar_Request',
'response' =>  'Solar_Http_Response',
)
```

1. $system/source/solar/config/default.php

```
$config['Solar']['registry_set'] = array(
    'sql'              => 'Solar_Sql',
    'user'             => 'Solar_User',
    'model_catalog'    => 'Solar_Sql_Model_Catalog',
    'mail_transport'   => 'Solar_Mail_Transport',
    'controller_front' => 'Solar_Controller_Front',
);
```

要实例化这些类，直接使用

```
Solar_Registry::get('controller_front');
```
