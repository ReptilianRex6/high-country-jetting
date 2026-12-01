# High Country Jetting

## Branch workflow

- Work on `staging`. Pushes run `.github/workflows/firebase-staging.yml` and update Firebase's `client-review` channel, renewing it for 30 days after each successful deployment.
- GitHub uses Workload Identity Federation and a short-lived access token (no stored service-account key), restricted to this repository's staging branch. The cloud IAM setup is configured.
- Merge approved staging changes into `main` at launch. The main workflow currently checks the production build only; live deployment is deliberately disabled. Enable a separately authorized main-branch identity/deploy step at launch. Merging today will not publish to Firebase live.
- The older GitHub Pages preview remains available; Firebase is the review target going forward.
- Drain/sewer and property services share `/services/`, with separate sections. `/other-services/` forwards to the property section.

## Firebase review hosting

Project: `high-country-jetting` (selected in `.firebaserc`). Review channel: `client-review`.
Preview: https://high-country-jetting--client-review-a2lzch5c.web.app

The review channel expires November 29, 2026 unless renewed. It is publicly accessible by URL, with preview noindex rules. The existing custom domain has not been changed.

Refresh the review deployment after building and checking in preview mode, with `BASE_PATH` unset:

```sh
firebase hosting:channel:deploy client-review --project high-country-jetting --expires 30d
```

`/admin/` signs in with Firebase Auth. Channel deploys warn `Unable to add channel domain to Firebase Auth` because the staging deploy account cannot edit Auth settings. Sign-in on the preview fails until that host is listed under Authentication → Settings → Authorized domains. For this channel, add `high-country-jetting--client-review-a2lzch5c.web.app`. Also enable Google under Authentication → Sign-in method.

Static multi-page redesign.

## Local preview

Requires Node.js 22 or later; no dependency installation needed.

```sh
npm run build
npm run check
npm run dev
```

Open http://127.0.0.1:4173. Rebuild after edits, then refresh. Stop with Ctrl+C.

Builds default to preview mode with a review banner and noindex metadata. No deployment has been made. Business content needs client confirmation. The supplied logo and six selected client photos are integrated. Originals stay in src/assets; the build excludes original JPEGs/PDFs and ships the optimized WebP photos and logo PNG.

Edit `src/content.mjs` for services, approved gallery entries, and `instagramFeedId`. Templates are in `scripts/build.mjs`; styling and navigation are in `src/assets/`.

## Instagram feed

Recent work renders a [Behold](https://behold.so) JSON feed with the site's own gallery markup. The feed id lives in `instagramFeedId` in `src/content.mjs`. It is public. Leave it as `""` until the feed exists; the page then shows a follow button instead of an empty widget. Do not commit a Behold API token.

1. Sign in at [behold.so](https://behold.so) and connect `instagram.com/highcountryjetting` with a basic source (one account).
2. Choose **Add feed**, then a user feed, then **JSON** (not Widget). Create the feed.
3. Open the feed and copy the id from `https://feeds.behold.so/<id>`.
4. Paste that id into `instagramFeedId` in `src/content.mjs`.
5. In the Behold feed settings, set how many posts to show. Leave the domain whitelist blank, or add `www.highcountryjetting.com`, `highcountryjetting.com`, and the Firebase preview host. Behold always allows `localhost`. This preview listens on `127.0.0.1`, so a whitelist that omits it keeps the follow button locally.
6. Run `npm run build` and `npm run check`, then deploy.

Hosting does not send a Content-Security-Policy, and App Check applies only to Firebase (the photo gallery and `/admin/`), so the feed request is not blocked. A future CSP needs `connect-src https://feeds.behold.so` and `img-src https://behold.pictures https://*.behold.pictures`.

Production build in PowerShell:

```powershell
$env:SITE_ENV = 'production'
npm run build
npm run check
Remove-Item Env:SITE_ENV
```

Production permits indexing and removes preview notices. Do not launch until content, integrations, and client review are complete. `firebase.json` prepares hosting; no Firebase project is selected. Use a client-owned project and provider billing. Preserve email DNS, inventory old URLs for redirects, and keep Squarespace running through migration validation.

## Photo workflow to set up

Use a client-owned Website Photos Drive folder and test uploads from the client's phone. Include service, town, caption, and publication permission. Review submissions, remove sensitive details/location metadata, optimize into `src/assets/work/`, and add approved entries to `work` in `src/content.mjs` with `slug`, `alt`, `caption`, `width`, and `height`; produce matching `<slug>-640.webp` and `<slug>-1280.webp` variants. Build, check, and deploy after review. Drive submissions do not automatically publish. Confirm future publishing responsibility and maintenance pricing at handoff.

## Photo manager (`/admin/`)

The client posts job photos from his phone at `/admin/`. He signs in with Google, picks a photo and a category, adds a caption, and optionally taps **✨ Write it for me**. The photo is resized in the browser to 1280px and 640px WebP (JPEG on older Safari). Re-encoding drops EXIF/GPS data. The files go to Cloud Storage `work/`, the entry goes to Firestore `photos`, and `/recent-work/` loads those entries in front of the built-in photos.

- Who can post: the email lists in `firestore.rules` and `storage.rules`. Keep both lists in sync.
- Rules deploy separately from hosting: `firebase deploy --only firestore:rules,storage`
- Firebase config comes from Hosting's `/__/firebase/init.json`, so the live gallery and admin only work on Firebase Hosting, not on `npm run dev`.
- AI captions use Firebase AI Logic with the Agent Platform Gemini API (formerly Vertex AI), model `gemini-3.8-flash` at location `global`, set in `src/assets/admin.js`. Usage bills on the project's Blaze plan. AI Studio prepayment is not used.

One-time console setup: Blaze plan with a budget alert, Authentication → Sign-in method → Google, Authentication → Settings → Authorized domains (include the preview host above), Firestore database, Storage bucket, AI Logic with the Agent Platform Gemini API (`aiplatform.googleapis.com` plus the existing Firebase AI Logic API), and App Check. reCAPTCHA Enterprise is already initialized in `src/assets/fb.js`; keep App Check enforced for AI Logic.
