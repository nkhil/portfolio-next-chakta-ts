---
path: "/beginner-vim-commands"
date: "27/12/2026"
title: "Beginner vim commands"
posttype: "blog"
category: "javascript"
description: ""
---

I'm maybe the world's slowest vim learner. I always end up regressing, forgetting or never learning the easy way to do somethign in vim. Here, I'm attempting to document some easier vim commands for someone (you, the reader), or for me to reference.

So here are a few bindings from a bad vim user.

# Navigating

If you don't already know, vim uses `h`, `j`, `k`, `l` to navigate

```sh
# h => left
# j => down
# k => up
# l => right
```

here are a few other ways

## Go to the top of a page

`gg` takes you to the top of the page. Often, people use "gg" in gaming parlance to say "good game". I imagine someone wishing their opponent "good name" at the start

```sh
gg
```

## Go to the bottom of a page

An upper-case `G` takes you to the bottom, or end of a file

Now you're able to go to the very top, or the very bottom.

```sh
G
```

## Jump to a line

if you know the line number, you can use `:<line-number>` to jump to that specific line number.

```sh
:10 # for example
```

## Scrolling a file

`shift + ]` or `shift + [` can be used to simply scrollg through an open file. I'm not sure if this is the intended use for this shortcut. This is just what I use it for.

## Going to the end of a line, or beginning

`shift + a` takes you to the end of a line, and puts you into insert mode
`shift + i` takes you to the beginning of a line, and puts you into insert mode.

if you don't want to switch to insert mode:

`$` (i.e. `shift + 4`) takes you to the end of a line, in normal mode. `g_` also does the same thing.
`0` (or `zero`) takes you to the beginning of a line, in normal mode.

## Scroll through words in a sentence

`w` goes forwards through words, with the cursor landing on the first letter of words
`b` goes back through words, with the cursor landing on the first letter

## Delete a word

To delete a word, when in normal mode with the cursor on the word, type `diw`

`daw` will delete the word, and all white space around the word.

`cw` will delete the word and drop you into insert mode, so you can start typing the new word.

## Deleting a line

`dd` while in normal mode will delete that line

## To delete multiple lines

`shift + v` then use `j` or `k` to select up or down.
Once you've selected the lines you need, `d` will delete it.

## Enter an empty line below the line you're currently on

When in normal mode, you can use `o` (the letter `o` as in `oh!`) to insert a new line below where your cursor is, in insert mode.

## Jump into a definition

`gd` goes to the local declaration or definition
`gD` goes to the global definition
