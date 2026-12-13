# Making Kyari live with accounts

This takes about 20–30 minutes, once. Everything here is free.

**What you'll end up with**
- Kyari online at `https://YOUR-USERNAME.github.io/kyari/`
- "Sign in" with Google, or with email and password (with "Forgot password")
- Each person's garden saved to their account, so it's still there after closing the tab, on any device
- A dashboard where you see everyone who signed up

---

## Part 1 — Create your Firebase project

1. Go to **https://console.firebase.google.com** and sign in with your Google account.
2. Click **Create a project** (or **Add project**). Name it `kyari`. You can turn **off** Google Analytics. Click **Create project**.

### Turn on sign-in
3. In the left menu: **Build → Authentication → Get started**.
4. On the **Sign-in method** tab:
   - Click **Email/Password**, switch on the first toggle (**Email/Password**), **Save**.
   - Click **Add new provider → Google**, switch it on, pick your email as the **support email**, **Save**.
5. Still in Authentication, open the **Settings** tab → **Authorized domains** → **Add domain** → type `YOUR-USERNAME.github.io` → **Add**.
   (Without this, sign-in shows "This website address is not on Firebase's list of authorized domains yet".)

### Create the database
6. Left menu: **Build → Firestore Database → Create database**.
7. Pick a location close to Pakistan, for example **asia-south1 (Mumbai)**. Choose **Start in production mode**. Click **Create**.
8. Open the **Rules** tab. Delete everything there, paste the whole contents of the file **`firestore.rules`**, and click **Publish**.

### Connect the website
9. Click the **gear icon → Project settings**. Under **Your apps**, click the **`</>`** (Web) icon.
10. App nickname: `kyari-web`. Leave "Firebase Hosting" unticked. Click **Register app**.
11. You'll see a block called `firebaseConfig`. Open **`firebase-config.js`** in a text editor (Notepad is fine) and copy each value into the matching line, replacing the `PASTE_...` text. Save the file.

> These values are not secret. Google designs them to be public in website code; the security rules from step 8 are what protect people's data.

---

## Part 2 — Put the website on GitHub Pages

1. On **github.com**, open your `kyari` repository (or create a new **Public** one called `kyari`).
2. Click **Add file → Upload files** and drag in **everything** from this folder:
   `index.html`, `firebase-config.js`, `privacy.html`, `robots.txt`, `sitemap.xml`, `README.md` and the whole `photos` folder.
   (You don't need to upload `firestore.rules` or `SETUP.md`, but it's fine if you do.)
3. Click **Commit changes**.
4. Go to **Settings → Pages**. Under **Branch** choose **main** and **/(root)**, click **Save**.
5. After 1–2 minutes your site is live at `https://YOUR-USERNAME.github.io/kyari/`.

**Test it:** open the site, click **Sign in → Create an account**, make a test account, add a plant, close the tab, open the site again. The plant should still be there.

---

## Part 3 — See who signed up

- **Firebase console → Authentication → Users**: every account with email, sign-in method (Google or password), the date they joined and their last sign-in.
- **Firebase console → Firestore Database → `users`**: one entry per person with **name, email, city, joined date, last login**, and inside it their **garden**.
- To download a list: in **Authentication → Users** you can search and copy, or ask me later to add an export.

---

## Part 4 — Get Kyari onto Google search

1. Open `robots.txt`, `sitemap.xml` and `privacy.html` and replace `YOUR-USERNAME` with your GitHub username, and `YOUR-EMAIL@example.com` with the email people can contact you on. Upload them again.
2. Go to **https://search.google.com/search-console**, click **Add property → URL prefix**, and enter `https://YOUR-USERNAME.github.io/kyari/`.
3. Verify with the **HTML tag** method: Google gives you a line like `<meta name="google-site-verification" content="...">`. Send it to me and I'll put it in `index.html` (or paste it yourself right under the `<title>` line), upload, then click **Verify**.
4. In Search Console open **Sitemaps**, enter `sitemap.xml`, and click **Submit**.
5. Google usually shows a new site in results within a few days to a couple of weeks. Searching `site:YOUR-USERNAME.github.io/kyari` shows when it's indexed.

---

## Free plan limits (Firebase "Spark")

Plenty for a student project: up to 50,000 reads and 20,000 writes **per day**, 1 GB of stored data, and unlimited email/Google sign-ins. No credit card needed.

## If something goes wrong

| Message on the site | Fix |
|---|---|
| "This website address is not on Firebase's list of authorized domains yet" | Part 1, step 5 |
| "This sign-in method is not turned on in Firebase yet" | Part 1, step 4 |
| No "Sign in" button at all | `firebase-config.js` still has `PASTE_...` values, or wasn't uploaded |
| Garden doesn't save after signing in | Part 1, step 8 (rules not published) |
| Sign-in doesn't work when opening `index.html` from your computer | Normal: sign-in only works on the live website (or `localhost`) |
