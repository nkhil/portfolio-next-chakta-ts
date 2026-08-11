---
path: "/how-to-block-ai-overviews"
date: "14/02/2019"
title: "How to block AI overviews"
posttype: "blog"
category: "javascript"
description: ""
---

This post details how to block AI overviews when using [Firefox](https://www.firefox.com) on both desktop and mobile.

NOTE: I'm not sure how Firefox on iOS works, since every browser is [forced to use Webkit in Apple's walled garden](https://www.theverge.com/news/706569/apple-ios-iphone-alternative-browser-webkit-owa).

## Step 1

You will need to install [uBlock Origin](https://addons.mozilla.org/en-GB/firefox/addon/ublock-origin/) as a Firefox addon. You may see an option to pin this in your toolbar, you don't strictly need this.

## Step 2

This is the step where we use [Stevo's AI blocklist](https://github.com/Stevoisiak/Stevos-AI-Blocklist) as a custom filter in uBlock origin.

Instructions are provided [on their Github page](https://github.com/Stevoisiak/Stevos-AI-Blocklist#installation) but here it is again:

Visit your addons page (or paste this into your address bar: `about:addons`), click on the three dots and click 'Preferences'.

Click on the 'Filter lists' tab, which should look something like so:

![uBlock origin settings](/images/blog/ublock-origin/01.png)

Scroll down and click on 'Import'

![uBlock origin settings](/images/blog/ublock-origin/02.png)

Paste the URL from Stevo's AI Blocklist here. At the time of writing, this is:

`https://raw.githubusercontent.com/Stevoisiak/Stevos-AI-Blocklist/refs/heads/main/GenAI-Blocklist.txt`

You should now see a 'Apply changes' button above

![uBlock origin settings](/images/blog/ublock-origin/03.png)

That's it. You should now stop seeing AI overviews on web. The steps are pretty similar for mobile.