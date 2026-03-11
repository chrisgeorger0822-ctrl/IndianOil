IOCL LPG Services — Modern Firebase Redesign
A complete modernization of the IOCL LPG Services portal built with Next.js 15, Firebase, and Google Maps.
Problem
The original iocl.com/lpg-services was built on an outdated stack with no live prices, a plain HTML distributor table, a JS-gate blocking the page, an 8-level mobile-unusable menu, and booking redirecting to a separate portal entirely.
Solution
A unified, mobile-first web app that brings everything — prices, locator, booking, and tracking — into one seamless experience.
Features

Live Price Ticker — City-wise LPG prices across 500+ Indian cities, updated daily via Firebase Realtime Database
Gas Distributor Locator — Google Maps with GPS-based nearest-first results, stock badges, and operating hours
Cylinder Booking — OTP login, in-page booking, Razorpay UPI payment, and real-time delivery tracking
Price Alerts — SMS and push notifications via Twilio and Firebase Cloud Messaging when prices change
Public REST API — 6 documented endpoints for prices, distributors, and alert subscriptions with Swagger UI

Tech Stack
Next.js 15 · TypeScript · Firebase (Auth, Firestore, Realtime DB, Cloud Functions, Hosting) · Google Maps API · Razorpay · Twilio · Algolia · Tailwind CSS
API
Base URL: https://lpg.iocl.com/api
Docs: /api/docs (Swagger UI) · Free tier: 1,000 requests/day
