# Journal

Decisions and why. Append-only, newest entries first. A decision gets a stable name after the ⚖️ sign and three fields: decided, rejected, owner's words. Thinking that is not a decision goes in as a plain entry with a date and the author.

## 2026-12-09 16:34 · Codex · ⚖️ start-admin-with-operations · Open the operations dashboard first

**Decided.** Start at /admin with a compact production dashboard and demo data. Put project records and the check result in the Documents tab.

**Rejected.** Connecting publishing and analytics accounts for the first screen. Revisit integration once the respective account and data source are available.

**Owner's words.** "приступай к коду, стартовый экран по адресу /admin"

## 2026-12-09 15:56 · Codex · ⚖️ wire-convex-without-login · Prepare Convex and leave activation to the owner

**Decided.** Installed Convex, added an empty schema and configured a client provider that lets the app run with an unset URL. The local environment example lists both Convex variables.

**Rejected.** Signing in, provisioning a cloud deployment or generating server types during this setup. The owner can run
px convex dev from the repository and sign in when the database is needed. Server functions can be added when there is a deployment.

**Owner's words.** "Do not run the Convex login: it creates a cloud deployment on the human's account, and that is an access decision."

## 2026-12-09 15:51 · Codex · ⚖️ adopt-spec-driven-company · The truth lives in docs, agents execute, status is visible

**Decided.** This project runs as a Spec-Driven Company. Rules live in `AGENTS.md`. The truth lives in `docs/`: this journal for decisions, `README.md` for the one-page summary, one file per zone for how things work. Agents work in branches, write the spec before the code, run the check before every commit, and stop at money, keys, personal data and anything published outside.

**Rejected.** Keeping the truth in chat history and in people's heads. It does not survive a new agent session or a new person.

**Owner's words.** "Answer in the language of this prompt."
