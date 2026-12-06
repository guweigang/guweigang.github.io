---
title: "urlSep2WordCase"
date: 2010-02-03
category: "历史归档"
tags: []
readTime: "1 分钟阅读"
description: "/"
permalink: "blog/2010/02/03/urlsep2wordcase"
---
```
/**
 * 把以某字符/符号分隔开的字符串，根据需要完成大小写转变
 * @param $search_sep 查找分隔符
 * @param $replace_sep 替换分隔符
 * @param $function 用以处理分隔后各个子串的函数
 * @param $str 操作字符串
 * @param $return 操作后字符串值
 * @return array 返回操作完成后的数组
 */
public static function urlSep2WordCase($search_sep, $replace_sep, $function, $str, &$return){
      $str_arr = explode($search_sep, $str);
      array_walk($str_arr, create_function('&$value, $key, $function', '$value = $function($value);'), $function);
      $return = implode($replace_sep, $str_arr);
      return $str_arr;
}
```
