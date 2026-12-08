# Co Working Space Mukkam — Setup

## Firebase setup

1. In Firebase Console, open project `a1business-55e5a` and create a **Cloud Firestore** database.
2. Under **Authentication → Sign-in method**, enable **Google** for the owner dashboard and **Anonymous** for customer bookings.
3. Under **Authentication → Settings → Authorized domains**, add `localhost` for local use. Add the site's domain there after hosting it.
4. In **Firestore → Rules**, publish the contents of [`firestore.rules`](firestore.rules). The rules keep the admin dashboard restricted to the verified owner account and let customers see seat availability and create a booking only together with a valid seat reservation.

## Run locally

From this `outputs` folder, run `python -m http.server 8000`, then open either page over HTTP:

- `http://localhost:8000/seat-booking.html` — customer booking page
- `http://localhost:8000/workspace-manager.html` — owner dashboard

Google sign-in and Firebase modules do not work reliably from `file://` URLs.

Customer bookings are saved per date. Each date costs ₹100 and allows up to 8 seats. Confirmed seat bookings appear in the owner's selected-month income and in the **Seat bookings** list. The page records booking amounts; it does not collect online payment.

`localhost` is only for testing on this computer. For customers to book from their own phones, host `seat-booking.html` on a public website and add that website's domain to Firebase **Authorized domains**.

The Firebase web config is embedded in the HTML. Firebase web API keys identify the project; Firebase Authentication and Firestore Rules control access. Keep the rules enabled and do not replace them with public read/write rules.
