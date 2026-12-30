# Lexie Choi's portfolio

The source of [lexiechoi.com](https://lexiechoi.com), built with Next.js and
Tailwind CSS and hosted on Vercel.

## Run it locally

You need Node.js 24 and pnpm 11.

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Test it

Install the test browsers once:

```bash
pnpm exec playwright install --only-shell chromium webkit
```

| Command         | What it runs                                            |
| --------------- | ------------------------------------------------------- |
| `pnpm test`     | Component tests                                         |
| `pnpm test:e2e` | Browser tests against a local production build          |
| `pnpm test-all` | Format, lint, types, component tests, and browser tests |

To test a deployed site, set `BASE_URL`:

```bash
BASE_URL=https://lexiechoi.com pnpm test:e2e smoke
```

## Ship a change

1. Create a branch from `main` and open a pull request.
2. Wait for the **CI** workflow. Vercel also builds a preview, and the
   **Deploy check** workflow tests it.
3. Merge the pull request. Vercel deploys `main` to production, and
   **Deploy check** tests the live site.

## Roll back a bad deploy

1. In Vercel, open the project and go to **Deployments**.
2. Find the last production deployment that worked.
3. Open its menu and select **Instant Rollback**.
4. Revert the bad commit on `main` in a pull request.
5. After a rollback, Vercel stops sending new deploys to the live domain.
   Promote the deployment that has the fix to resume them.
