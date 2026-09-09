---
path: '/concurrent-and-parallel-processing'
date: '09/09/2026'
title: 'Concurrent Vs Parallel processing'
something: 'something2'
posttype: 'project'
category: 'javascript'
description: 'Mobile app that reminds you about upcoming bank holidays'
tags:
  - 'javascript'
  - 'hoisting'
---

This is a super simplified illustration of the difference between concurrent processing Vs parallel processing.

## Concurrent processing

Concurrency implies working on several tasks while using the same processing resource.

![concurrent processing illustration](/images/blog/concurrent-and-parallel-processing/concurrent.png)

A good example is to imagine a single cook working on [an english breakfast](https://en.wikipedia.org/wiki/Full_breakfast) switching between cooking the eggs, frying some mushrooms, rotating sausages, opening a can of baked beans. None of these tasks are being done together, but one after another. This means that our breakfast will be completed earlier than if we did one thing at a time (i.e. cook the eggs, then make the sausages etc) i.e. we increase the amount of work done in a given period of time.

![concurrent processing illustration](/images/blog/concurrent-and-parallel-processing/concurrent-cook.png)

## Parallel processing

Parallel processing implies using multiple resources to do multiple tasks

![parallel processing illustration](/images/blog/concurrent-and-parallel-processing/parallel.png)

Taking our example of a cook working on an english breakfast from earlier, we now have a cook per food i.e. a person cooking the eggs, someone tending to the mushrooms, another taking care of the sausages and yet another perfecting the beans. In this case, we can increase the throughout and speed of cooking our english breakfast meal.

![parallel processing cook illustration](/images/blog/concurrent-and-parallel-processing/parallel-cook.png)

### References:

- [geeksforgeeks.org/operating-systems/difference-between-concurrency-and-parallelism/](https://www.geeksforgeeks.org/operating-systems/difference-between-concurrency-and-parallelism/)
- [stevedafer.medium.com/in-a-nutshell-is-nodejs-single-threaded-parallelism-vs-concurrency-a8241312e837](https://stevedafer.medium.com/in-a-nutshell-is-nodejs-single-threaded-parallelism-vs-concurrency-a8241312e837)
- [r/programming/comments/nfzw29/concurrency_vs_parallelism](https://www.reddit.com/r/programming/comments/nfzw29/concurrency_vs_parallelism/)
