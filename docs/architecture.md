# Architecture Overview

This lab uses a polyglot data architecture to match each database to the workload it handles best.

- MongoDB stores product documents because the product catalog has flexible fields and changing attributes.
- Redis provides fast in-memory access for cache entries, leaderboard counters, and real-time notifications.
- PostgreSQL with pgvector supports semantic similarity search for finding related products.

This approach reflects common production patterns where different databases solve different problems within one application.
