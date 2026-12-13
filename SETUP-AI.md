# Turn on the free AI plant doctor (about 15 minutes)

The plant doctor already understands plain sentences using keywords. The AI doctor is an extra:
when someone asks something the keywords cannot match (for example "how often should I water mint?"),
an AI answers instead.

It runs on **Cloudflare Workers AI**, which has a **free daily allowance** and **needs no credit card**.
The AI runs on Cloudflare's side, so there is no secret key in your website.

## 1. Create a free Cloudflare account
Go to **dash.cloudflare.com** and sign up (email + password). No card is needed.

## 2. Create the Worker
1. In the left menu click **Compute (Workers)** → **Workers & Pages** → **Create** → **Create Worker** (start from "Hello World").
2. Name it `kyari-ai` and click **Deploy**.
3. Click **Edit code**. Delete everything in the editor, then paste the whole of **`ai-worker.js`**.
4. In the pasted code, near the top, change `https://YOUR-USERNAME.github.io` to your own GitHub Pages address
   (just `https://your-username.github.io`, without `/kyari`).
5. Click **Deploy**.

## 3. Connect the AI to the Worker
1. Go back to the Worker's page → **Settings** (or **Bindings**) → **Add binding** → **Workers AI**.
2. Set the variable name to exactly `AI` and save. Deploy again if it asks.

## 4. Copy the Worker's address into your site
1. On the Worker's page, copy its address, e.g. `https://kyari-ai.your-name.workers.dev`.
2. Open **`ai-config.js`** in your GitHub repository, click the ✏️ pencil, and replace `PASTE_YOUR_WORKER_URL`
   with that address (keep the quotes). Commit.
3. Wait a minute, refresh your site, and try a question like "how often should I water mint?" in the plant doctor.

## Limits and safety
- Free allowance: Workers AI includes a free amount of AI use every day (enough for a few hundred short answers).
  If it runs out, the site simply says the AI doctor is busy; the keyword doctor keeps working.
- The Worker only accepts questions from your own website address and limits each visitor to 12 questions per 10 minutes.
- The AI only answers plant questions. Its answers can be wrong, and the site says so under each answer.
