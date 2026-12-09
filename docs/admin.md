# Admin

`/admin` opens the «Завод» operations dashboard. Its compact header contains search and section navigation. The metrics strip tracks the goal of sending traffic to vibecoding.tech from short videos. The production table and selected video sit side by side on desktop and stack on narrow screens. The formats table shows what to test next, and the attention queue leads directly to items that need a decision.

This first screen uses labeled demo data. Operators can search by name, ID, format or stage, filter and sort production, and inspect a video. Approval, revision, sound retry, choosing a hook and the queue pause update the demo in browser memory. Reloading resets it. Demo actions have no external effects. Instagram Reels is the first planned channel.

`/admin?view=documents` reads the project overview and journal from disk on each request. It renders both as HTML and extracts the decision dates and names from headings marked ⚖️. The check command writes its result and completion time to the ignored `.check-result.json` in the repository root. Until the first run, Documents displays that no result is available.

The request check uses `ADMIN_PASSWORD` from the environment. With no password configured it displays `closed: set ADMIN_PASSWORD`. Otherwise unauthenticated GET requests go to `/login` with the original admin path. Other unauthenticated methods receive HTTP 401. Scripts may authenticate with Basic authentication using the shared password.

The login form sets a 90-day HMAC-SHA256 signed expiry cookie scoped to `/` with HttpOnly, SameSite=Lax and Secure outside localhost. A visit inside the final 30 days renews it for 90 days. Changing the password invalidates existing cookies. `/logout` clears the cookie. The cookie and the local environment hold the only authentication state.

The Node-based Vitest test checks the unauthenticated redirect, the dashboard and the first decision on the authenticated documents screen. The dashboard is ready when the queue, selected video, metrics and attention list render at `/admin`, the local interactions work, and the existing authentication and documents remain available.
