# Admin app (its own GitHub repo and Vercel project)
1. Run: npx web-push generate-vapid-keys
2. In app.js set SITE (customer site URL) and VAPID (public key).
3. Vercel environment variables: VAPID_PUBLIC, VAPID_PRIVATE, VAPID_EMAIL, CRON_SECRET (long random text),
   FIREBASE_SERVICE_ACCOUNT (Firebase > Project settings > Service accounts > new key, paste the whole JSON).
   Never commit the service account or private key to GitHub.
4. Publish firestore.rules (in the customer repo) in the Firebase console.
5. Cron (for example cron-job.org), every 5 minutes: GET https://YOUR-ADMIN.vercel.app/api/cron
   Header: Authorization: Bearer YOUR_CRON_SECRET
6. iPhone (iOS 16.4+): open in Safari > Share > Add to Home Screen > open from the icon > sign in > Turn on notifications.
