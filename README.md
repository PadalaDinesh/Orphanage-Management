# HopeBridge

HopeBridge is a donation platform built with the existing React, Express/Node, MongoDB, and Razorpay stack. Donors can browse one chronological feed of approved organization needs and child-support profiles, while orphanages and administrators manage the review workflow.

## Local setup

Requirements: Node.js 18 or newer, npm, MongoDB, a Gmail account with an app password, Razorpay keys, and Twilio credentials if mobile OTP is enabled.

1. Copy `backend/.env.example` to `backend/.env` and replace every placeholder.
2. Copy `frontend/.env.example` to `frontend/.env` for local development.
3. Install and start the API:

```powershell
cd backend
npm install
npm start
```

4. In a second terminal, install and start React:

```powershell
cd frontend
npm install
npm start
```

Open `http://localhost:3000`. The administrator login is `http://localhost:3000/admin`.

## OTP sign-in

- Entering an email address looks up that exact normalized email and sends the six-digit OTP by email.
- Entering a 10-digit mobile number looks up that exact stored number and sends the OTP by SMS.
- OTPs expire after five minutes, can be resent after 30 seconds, and allow five verification attempts.
- Mobile numbers are stored as 10 digits. `SMS_COUNTRY_CODE` defaults to `+91` when sending.

For Gmail, use a Google app password rather than the normal account password. For Twilio, configure `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and an SMS-capable `TWILIO_PHONE_NUMBER`. Trial Twilio accounts may send only to recipients allowed by that account.

## Administrator account

Set `ADMIN_NAME`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD` in `backend/.env`, then run:

```powershell
cd backend
npm run seed:admin
```

The seed command never contains or prints a hard-coded password.

## Payment flow

1. The server validates the donor, donation target, amount, and remaining requirement.
2. The server creates and stores a Razorpay order.
3. The browser opens Razorpay Standard Checkout.
4. The server verifies the signature and payment details with Razorpay.
5. Only a captured and verified payment updates totals and history.

Use a matching Razorpay key ID and secret. Use Test Mode while developing and switch both values together for production.

## Production build

The Express server can serve the React production build, keeping the same project stack:

```powershell
cd frontend
npm ci
npm run build

cd ..\backend
npm ci
$env:NODE_ENV="production"
npm start
```

In production, set `CLIENT_URL` to the public site origin. Multiple allowed origins can be comma-separated. Set `REACT_APP_API_URL` only when the frontend and backend are hosted separately; rebuild React after changing it.

The API health endpoint is `/api/health`. Uploaded child images require persistent storage when deployed. Organization needs intentionally do not upload or display images.

## Verification

```powershell
cd frontend
npm run build

cd ..\backend
npm test
```

The frontend automatically clears `node_modules/.cache` before start and build, which prevents stale or locked `.eslintcache` errors.
