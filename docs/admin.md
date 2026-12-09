# Admin

`/admin` reads the project overview and journal from disk on each request. It renders both as HTML and extracts the decision dates and names from headings marked ⚖️. The check command writes its result and completion time to the ignored `.check-result.json` in the repository root. Until the first run, the page displays that no result is available.

The request check uses `ADMIN_PASSWORD` from the environment. With no password configured it displays `closed: set ADMIN_PASSWORD`. Otherwise unauthenticated GET requests go to `/login` with the original admin path. Other unauthenticated methods receive HTTP 401. Scripts may authenticate with Basic authentication using the shared password.

The login form sets a 90-day HMAC-SHA256 signed expiry cookie scoped to `/` with HttpOnly, SameSite=Lax and Secure outside localhost. A visit inside the final 30 days renews it for 90 days. Changing the password invalidates existing cookies. `/logout` clears the cookie. The cookie and the local environment hold the only authentication state.

A Node-based Vitest test checks the unauthenticated redirect and the decision list after successful Basic authentication.
