---
path: "/truelayer-incorrect-extend-consent-endpoint"
date: "03/06/2021"
title: "Incorrect Truelayer extend consent endpoint"
posttype: "blog"
category: "javascript"
description: ""
---

![Truelayer incorrect extend consent endpoint](/images/blog/truelayer-incorrect-extend-consent/truelayer-incorrect-extend-consent.png)

(Written on December 14, 2025)

I'm documenting this, since I spent a few days trying to resolve this. Truelayer's extend consent endpoint in their [API documentation](https://docs.truelayer.com/reference/extendconnection) is

```sh
https://api.truelayer.com/data/v1/connections/extend
```

However the correct endpoint is

```sh
https://api.truelayer.com/connections/extend
```

This is also documented incorrectly in [their swagger docs](https://docs.truelayer.com/openapi/683d6169ad5afd59ddfce040).

Also, from my initial testing, the `user` object is NOT required. I was able to call this endpoint without `user` without any validation errors.

I hope this helps someone.