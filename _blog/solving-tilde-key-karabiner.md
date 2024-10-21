---
path: '/karabiner-tile-key-fix'
date: '13/02/2019'
title: 'Tilde key fix for Karabiner'
something: 'something2'
posttype: 'project'
category: 'javascript'
description: 'Mobile app that reminds you about upcoming bank holidays'
tags:
  - 'javascript'
  - 'hoisting'
---

I recently upgraded MacOS to Sequoia, as well as updated my Karabiner version which resulted in my tilde key breaking.
Typing `§` and `shift + tilde` would result in the `±` character. I'm not sure if it was the MacOS update, or the Karabiner one that broke it.

I'm in the UK using a UK keyboard if this is relevant.

## Here's a fix if this ever happens to you.

Essentially, in 'Simple modifications', re-map the `grave_accent_and_tilde` to `non_us_backslash` for all devices.

![karabiner-tilde-key](/images/blog/karabiner-fix/karabiner-tilde-key.png)

I hope this saves you some time. It took me a few hours to find this fix.
