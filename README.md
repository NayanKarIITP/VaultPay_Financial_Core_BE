# VaultPay Financial Core

## Overview

VaultPay Financial Core is a secure invoice management and payment processing system built using React, Node.js, Express, MongoDB, Stripe, PDFKit, and Nodemailer.

The application supports role-based access control, secure invoice management, Stripe-powered payments, webhook processing, automatic PDF receipt generation, and email delivery.

---

## Features

### Authentication & Authorization

* JWT-based Authentication
* Role-Based Access Control (Admin & Client)
* Protected Routes
* IDOR Protection

### Admin Features

* Admin Dashboard
* Create Invoices
* View All Invoices
* Revenue Tracking
* Invoice Management

### Client Features

* View Personal Invoices
* Secure Invoice Details Page
* Stripe Payment Integration
* Download Payment Receipts

### Payment System

* Stripe Checkout Integration
* Webhook Verification
* Payment Status Tracking
* Duplicate Payment Prevention

### Receipt System

* Automatic PDF Receipt Generation
* Receipt Email Delivery
* Downloadable PDF Receipts

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* React Hot Toast

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* Stripe
* PDFKit
* Nodemailer

---

## Security Implementations

### Role-Based Access Control (RBAC)

* Admin routes accessible only by Admin users.
* Client routes accessible only by Client users.

### IDOR Protection

Users cannot access invoices belonging to other users even if they manually modify invoice IDs.

### JWT Authentication

All protected routes require a valid JWT token.

---

## Project Workflow

Admin Login
→ Create Invoice
→ Client Login
→ View Invoice
→ Stripe Checkout
→ Stripe Webhook
→ Invoice Status Updated
→ PDF Generated
→ Receipt Email Sent

---

## Environment Variables

Create a `.env` file:

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET

STRIPE_SECRET_KEY=YOUR_STRIPE_SECRET_KEY

STRIPE_WEBHOOK_SECRET=YOUR_WEBHOOK_SECRET

EMAIL=YOUR_EMAIL

EMAIL_PASSWORD=YOUR_APP_PASSWORD
```

---

## Installation

### Backend

```bash
npm install
npm run dev
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Stripe Test Card

```text
Card Number: 4242 4242 4242 4242

Expiry: Any future date

CVC: Any 3 digits

ZIP: Any 5 digits
```

---

## Author

Nayan Kar

B.Sc. Computer Science & Data Analytics

IIT Patna
