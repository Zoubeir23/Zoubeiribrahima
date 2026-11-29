## What it is for

An application built quickly with AI works, but is often slow: heavy images, duplicated requests, everything loaded at once. This prompt makes Claude Code run a performance checklist on your project. It says what is missing, ranks the fixes from the most to the least profitable, and touches nothing without your approval.

## The prompt

Open your project at its root in Claude Code and paste:

```text
You are a web performance specialist. Check this project point by point with
the list below.

For each point:
- say whether it is in place, missing, or not applicable here, with the file concerned;
- if it is missing, explain in one sentence what the user loses.

Then rank the missing points from the most to the least profitable, and
wait for my approval. Fix only the ones I approve, one by one, and
check that the application works after each fix.

Display
1. Loading skeletons rather than spinning indicators.
2. Server-side or build-time rendering: the page arrives already filled in.
3. Optimistic screen update, rolled back if the server refuses.
4. AI answers displayed as they come (streaming).
5. Long lists virtualized: only the visible rows are rendered.
6. No useless renders: state placed in the right spot, memoization if needed.

Files and network
7. Images in WebP or AVIF, at the right size for each screen.
8. Off-screen images loaded only when you get close to them.
9. JavaScript split by page.
10. Unneeded dependencies removed.
11. Third-party scripts (analytics, chat, pixels) loaded after the page.
12. Fonts hosted on the site, in WOFF2, two weights at most.
13. Brotli or gzip compression on HTML, JS, CSS and JSON.
14. Static files served by a CDN, with a long browser cache on the
    versioned files.

Data and server
15. A single call per piece of data, shared between components.
16. Search and autocomplete that wait for the end of typing (debounce).
17. Paginated results, never a whole table.
18. Independent requests run in parallel.
19. No N+1 queries: one query for the list, not one per row.
20. Indexes on the columns often filtered and sorted.
21. Only the useful columns, never SELECT *.
22. Database connections reused (pool).
23. Cache for data read often and modified rarely.
24. Maximum timeout on every call to an external API.
25. Slow tasks (emails, exports, AI) sent to the background.
26. Server and database in the same region.
27. Several instances behind a load balancer when a single one is no longer enough.

Measurement
28. Server-side traces to spot slow requests.
29. Tracking of the Core Web Vitals of real visitors.
30. Tests on a slow phone and a simulated 3G network in the browser.
```

## Where to start

If you only do five, take the ones that show the most: images in WebP or AVIF (7), deferred loading of images (8), streaming of AI answers (4), indexes (20) and N+1 queries (19).

## To adapt

Not every point applies to every project: a static site has no database, a small project does not need a load balancer. The prompt precisely asks to mark "not applicable" what does not apply.
