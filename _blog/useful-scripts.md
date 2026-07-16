---
path: "/useful-scripts"
date: "06/07/2026"
title: "A few useful scripts"
posttype: "blog"
category: "javascript"
description: ""
---

The following are some scripts / commands I've found useful over the years.

## Checking the last modified date for a file

```bash
stat -f "%Sm" data.json
```

Where `<data.json>` is the file of your choice.

By default, %Sm formats the date using your system's default locale (which gave us for eg: "Dec 21 17:53:05 2025").

You can also pass in a `-t` flag i.e. 

```bash
stat -t "%Y-%m-%d %H:%M:%S"
```

| Token | Represents | Example |
| :--- | :--- | :--- |
| **`%Y`** | 4-digit Year | `2025` |
| **`%m`** | 2-digit Month (01-12) | `12` |
| **`%d`** | 2-digit Day of the month (01-31) | `21` |
| **`%H`** | Hour in 24-hour format (00-23) | `17` |
| **`%M`** | Minute (00-59) | `53` |
| **`%S`** | Second (00-59) | `05` |

## Quitting applications without a pID using pkill

the `kill` command requires a process ID. If you're trying to quit Docker, but can't (or don't want to) look up the ports its running on first..

```bash
pkill docker
```

## Filter utun interfaces

This command displays a couple of lines for each utun entry.

```bash
ifconfig | grep -A 2 utun
```

## Hyperfine

Benchmarking CLI tool. [Hyperfine on github](https://github.com/sharkdp/hyperfine)

```bash
  hyperfine --runs 5 <your-command>
  hyperfine --warmup 3 'grep -R TODO *'
```
