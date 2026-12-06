---
title: "数据结构C语言版：栈的应用之括号匹配"
date: 2010-04-22
category: "历史归档"
tags: []
readTime: "1 分钟阅读"
description: "上一篇我实现了一个栈，可以看出栈很简单，但是栈的应用却很广，而且学知识如果不知道它有什么用的话学起来是非常枯燥的，这也是为个么当你碰到一个问题时，会有惊人的学习速度。不多说了，上代码："
permalink: "blog/2010/04/22/data-structure-c-language-version---the-application-stack-of-matching-brackets"
---
[上一篇](http://roygu.com/?p=496)我实现了一个栈，可以看出栈很简单，但是栈的应用却很广，而且学知识如果不知道它有什么用的话学起来是非常枯燥的，这也是为个么当你碰到一个问题时，会有惊人的学习速度。不多说了，上代码：
match\_kuohao

```
int match_kuohao(char c[])
{
  int i = 0;
    sequence_stack st;
    init(&st);
    while(c[i] != '#')
    {
     switch(c[i])
      {
     case '{':
     case '[':
     case '(':
         push(&st, c[i]); break;
       case '}':
         if(!empty(st) && read(st) == '{')
         {
             pop(&st); break;
          }
         else 
             return 0;
     case ']':
         if(!empty(st) && read(st) == '[')
         {
             pop(&st); break;
          }
         else 
             return 0;
     case ')':
         if(!empty(st) && read(st) == '(')
         {
             pop(&st); break;
          }
         else 
             return 0;
     }
     ++i;
  }
 return (empty(st));
}
```

main.cpp

```
  char s[] = "today (my name] is roy{ok}#";
if(!match_kuohao(s)) printf("there is something wrong in you string!");
  else printf("Good job, guy!");
```
