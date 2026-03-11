# **App Name**: FlameLink

## Core Features:

- Real-Time Price Display: Display city-wise LPG prices on the homepage and a dedicated dashboard, updated in real-time from Firebase Realtime Database.
- Price Alert Subscriptions: Enable users to subscribe to SMS notifications via Twilio for LPG price changes in their selected city and cylinder type, managed in Firestore.
- Interactive Distributor Map: Locate and visualize nearby LPG distributors on an interactive Google Map with filtering by brand and stock availability, using Firestore data.
- OTP User Authentication: Secure user authentication through one-time passwords (OTP) sent to their phone number using Firebase Phone Auth, linked to a Firestore user profile.
- Multi-step Cylinder Booking: A streamlined multi-step form to book LPG cylinders, including delivery address confirmation via Google Places and online payment processing through Razorpay, with orders stored in Firestore.
- Real-time Order Tracking: Provide a dashboard for users to track the real-time status and estimated delivery time of their LPG cylinder orders via Firebase Realtime Database.
- AI-Powered WhatsApp Assistant: An AI-powered WhatsApp bot (tool) that can interpret natural language queries for LPG prices and initiate cylinder booking requests via Twilio, with order details stored in Firestore.

## Style Guidelines:

- Primary color: A vibrant orange ('#FF4D00') for highlighting interactive elements and call-to-actions, conveying energy and boldness.
- Secondary accent color: A slightly lighter flame orange ('#FF7A3D') for secondary highlights and gradients, complementing the primary.
- Background color: A deep indigo ('#1A1F36') to establish a strong, modern backdrop that provides contrast with foreground elements.
- Main text color: A light, cool gray ('#A8B2CF') to ensure high readability of primary text against the dark background.
- Secondary text color: A darker, cool gray ('#6B7A9F') for labels, less prominent information, and descriptive text.
- Success color: A bright emerald green ('#00C48C') for positive feedback, status indicators, and successful actions.
- Warning color: A warm amber yellow ('#FFB300') for cautionary messages and important alerts.
- Headlines and body text: 'Sora' (sans-serif) for a clean, modern, and versatile reading experience. Note: currently only Google Fonts are supported.
- Data, code, and prices: 'JetBrains Mono' (monospace sans-serif) for tabular data and code snippets, ensuring clear readability of numbers and technical information. Note: currently only Google Fonts are supported.
- Custom SVG map markers in brand-specific colors (orange for Indane, blue for HP Gas, green for Bharat Gas), ensuring visual distinction and clarity.
- Root layout features a sticky dark header with contrasting content sections, balancing readability and a modern aesthetic.
- Responsive grid layouts for displaying prices and distributors, adapting from 4 columns on desktop to a single column on mobile screens for optimal viewing.
- Energy-themed micro-animations powered by Framer Motion to enhance user interactions and provide dynamic visual feedback.
- Smooth, horizontally auto-scrolling price ticker on the homepage utilizing CSS @keyframes for real-time updates.