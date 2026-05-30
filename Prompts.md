# AI Assistance Transparency Report

## Overview

This project was primarily designed, implemented, integrated, and tested by me.

Approximately:

* 60% of the work was completed independently.
* 40% of the work involved assistance from AI tools for debugging, troubleshooting, learning unfamiliar APIs, improving code structure, and validating implementation approaches.

AI was used as a development assistant rather than a code generator for the complete project.

---

# Areas Completed Independently

## Backend Development

* Project structure creation
* MongoDB schema design
* User authentication flow
* JWT integration
* Role-Based Access Control implementation
* Admin and Client authorization logic
* Invoice CRUD operations
* IDOR protection logic
* API testing using Postman

## Frontend Development

* React project setup
* Route configuration
* Dashboard development
* Login and Signup pages
* Client and Admin workflows
* Invoice listing and detail pages
* API integration

## Testing & Debugging

* Manual testing
* Database verification
* Route protection testing
* Role validation testing

---

# Areas Where AI Assistance Was Used

## Stripe Integration

Prompt Example:

"Help me integrate Stripe Checkout Session creation in Express.js and securely store the Stripe Session ID."

Purpose:

* Understanding Stripe Checkout API.
* Session creation workflow.

---

## Stripe Webhook Debugging

Prompt Example:

"Help me verify Stripe webhook signatures and troubleshoot why invoice status is not updating after successful payment."

Purpose:

* Webhook troubleshooting.
* Event verification.
* Signature validation.

---

## PDF Receipt Generation

Prompt Example:

"Show an example of generating a professional PDF receipt using PDFKit in Node.js."

Purpose:

* PDF formatting.
* PDF generation workflow.

---

## Email Delivery

Prompt Example:

"Help configure Nodemailer with Gmail App Passwords and send PDF attachments after successful payment."

Purpose:

* Email service setup.
* Attachment handling.

---

## Security Validation

Prompt Example:

"Review my invoice APIs and verify whether IDOR vulnerabilities exist."

Purpose:

* Security review.
* Access control validation.

---

## Frontend Route Guards

Prompt Example:

"How can I implement protected routes for Admin and Client users in React Router?"

Purpose:

* RBAC implementation.
* Route protection.

---

# Development Responsibility

All architectural decisions, database design choices, API integrations, testing procedures, debugging steps, and final implementation decisions were performed by me.

AI assistance was used as a learning and productivity tool to:

* Understand documentation.
* Troubleshoot errors.
* Validate approaches.
* Improve development efficiency.

The final application was assembled, tested, and verified manually by me.

---

Author: Nayan Kar

Project: VaultPay Financial Core

Institution: IIT Patna
