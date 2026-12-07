# Gyan Field Control (dashboard)

Static page + one serverless function (`api/zap.js`) that forwards PIN-checked
requests to the Zapier "Dashboard API" workflow.

## Vercel setup
1. Vercel > Add New > Project > import this repo.
2. **Root Directory**: `dashboard`.
3. Environment Variables:
   - `DASH_PIN` = your PIN
   - `ZAPIER_URL` = the workflow trigger URL (secret; never commit it)
4. Deploy.

Actions: `stats`, `comments`, `reply` (Instagram + YouTube).
