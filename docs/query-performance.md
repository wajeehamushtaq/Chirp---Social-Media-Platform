# Query Performance Audit

## Problem

The API had an N+1 query pattern.

For every post returned, the service executed:

- 1 query for like count
- 1 query for comment count
- 1 query for current user's like status

For 10 posts:

Before:

Feed:
- Load follows: 1
- Load posts: 1
- Like count queries: 10
- Comment count queries: 10
- Like status queries: 10

Total: 32 queries


After:

Feed:
- Load follows: 1
- Load posts: 1
- Batch post stats: 3

Total: 5 queries


## Fixed

Created reusable utility:

src/services/post-stats.service.ts

All services now use:

getPostStats(postIds, userId)

This prevents developers from adding per-post queries.