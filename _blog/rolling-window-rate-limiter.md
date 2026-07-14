---
path: "/rolling-window-rate-limiter"
date: "03/06/2021"
title: "Email service rate limiter"
posttype: "blog"
category: "javascript"
description: ""
---

![Sliding window rate limiter](/images/blog/sliding-window/sliding-window.png)

We're building a backend service that integrates with an external API on behalf of multiple users. The external API has strict per-user quotas that must be respected to avoid service disruptions.

For this example, lets say the external API is Gmail.

## Gmail API Rate Limits (Actual)

According to Google's Gmail API documentation:

- **Per-user quota**: 250 quota units per user per second
- **Quota unit costs** vary by operation:
  - `messages.get`: 5 units
  - `messages.list`: 5 units
  - `messages.send`: 100 units
  - `messages.modify`: 5 units
  - `messages.delete`: 10 units

For this problem, we'll simplify to:

- **Rate limit**: Maximum of **1,000 requests per user per hour** (rolling window)

## Problem Statement

Design and implement a **Rate Limiting Service** that:

1. **Prevents quota violations**: Ensures no user exceeds 1,000 Gmail API requests in any 60-minute rolling window
2. **Handles concurrent requests**: Multiple application servers may attempt to make requests for the same user simultaneously
3. **Provides immediate feedback**: Callers should know instantly whether their request can proceed or must be rejected/delayed
4. **Supports multiple users**: The service manages rate limits independently for thousands of users

## Requirements

### Functional Requirements

1. **Rate limit enforcement**: Block or queue requests that would exceed the limit
2. **Rolling window**: The limit applies to any 60-minute period, not just hourly buckets (e.g., not just "10 AM - 11 AM")
3. **Per-user tracking**: Each user has an independent quota
4. **Request accounting**: Track when requests are made to enforce the rolling window correctly

### Non-Functional Requirements

1. **Low latency**: Rate limit checks should add minimal overhead (<50ms p99)
2. **High availability**: Service should be resilient to individual node failures
3. **Scalability**: Support 10,000+ active users with 100+ requests/second total throughput
4. **Accuracy**: No more than 1-2% over-limit requests should slip through under concurrent load

### API Contract

Our service should expose an interface like:

```python
class RateLimiterService:
    def check_and_record(self, user_id: str) -> RateLimitResult:
        """
        Check if request is allowed and record it if so.

        Returns:
            RateLimitResult with:
            - allowed: bool
            - requests_remaining: int
            - reset_time: datetime (when quota will refresh)
        """
        pass
```

## Implementation

The different options we have in this instance are:

- Fixed window counter
- Token bucket
- Sliding window counter

Lets discuss what each one of these approaches offers, and the pros and cons of each.

### Fixed window counter

The Fixed Window Counter divides time into discrete, non-overlapping windows and counts requests within each window independently.

![Fixed window rate limiter](/images/blog/sliding-window/fixed-window.png)

Fixed window is not the approach we want, but the upside is that it is easy to understand, and to implement.

```python
import time
import redis

class FixedWindowRateLimiter:
    def __init__(self, redis_client: redis.Redis):
        self.redis = redis_client
        self.max_requests = 1000
        self.window_size = 3600  # 1 hour in seconds

    def check_and_record(self, user_id: str) -> bool:
        now = time.time()

        # Calculate which window we're in
        # All times in same hour map to same window
        window = int(now / self.window_size)

        # Key: rate_limit:user123:12345
        key = f"rate_limit:{user_id}:{window}"

        # Get current count for this window
        current_count = self.redis.get(key)
        current_count = int(current_count) if current_count else 0

        # Check if under limit
        if current_count >= self.max_requests:
            return False  # Deny

        # Increment counter
        pipe = self.redis.pipeline()
        pipe.incr(key)
        pipe.expire(key, self.window_size * 2)  # Auto-cleanup
        pipe.execute()

        return True  # Allow
```

## Follow-up Discussion Topics

1. **Algorithm choice**: Fixed window vs sliding window vs token bucket - tradeoffs?
2. **Storage layer**: In-memory vs Redis vs database - what are the implications?
3. **Distributed scenarios**: How do you handle this across multiple application servers?
4. **Race conditions**: How do you prevent double-counting or allowing requests that should be blocked?
5. **Retry logic**: Should rejected requests be queued? Return a 429 status? What should the client do?
6. **Monitoring**: What metrics would you track? How would you alert on issues?
7. **Testing**: How would you test this under concurrent load?
8. **Graceful degradation**: What happens if the rate limiter itself becomes unavailable?

## Bonus Considerations

- How would you extend this to support different rate limits per operation type (like Gmail's actual quota units)?
- How would you handle "burst" allowances (e.g., allow brief spikes above the limit)?
- How would you implement a "fair queuing" system if you wanted to queue rather than reject?

