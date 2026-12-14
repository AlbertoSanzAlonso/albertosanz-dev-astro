---
title: "How I Designed CustodiApp: A Single Source of Truth for Co‑Parenting"
description: "How I built CustodiApp with React 19, Serverless Node.js, and Neon PostgreSQL: rule‑based calendar, double‑approval in the database, scrypt auth, and offline sync."
pubDate: 2026-12-14
author: "Alberto Sanz"
authorRole: "Full-Stack Developer | Backend & AI"
tags: ["React, Node.js, PostgreSQL, Neon, Serverless, Arquitectura, Full-Stack"]
featured: true
image: "/solo asanzdev transparente.webp"
imageAlt: "How I Designed CustodiApp: A Single Source of Truth for Co‑Parenting"
---

When two separated or divorced parents manage custody, day swaps, school notes, and child support payments through scattered messages and spreadsheets, the room for ambiguity and friction is huge.

That's why I built **CustodiApp** ([custodiapp.online](https://custodiapp.online)): a digital co‑parenting and custody‑management platform designed to replace manual tracking with a shared, auditable record validated by both parties.

## What the product solves
- **Rule‑based custody calendar:** automated weekly distribution, alternating weekends anchored to a configurable reference date, national holidays in Spain (with optional bridge‑day rules), school days and alternating annual vacation periods (Summer, Easter, and Christmas).
- **Double‑approval governance:** any custody change request (with direct swap or day compensation) or family‑rule modification requires explicit approval from both parents (`me` and `mom`) before being applied to the calendar.
- **Support and expense ledger:** payment records with description, amount, status (Paid / Pending), receiver confirmation, annual filtering, and export to CSV/JSON.
- **Daily notes, photos, and reminders:** day‑by‑day annotations for pickups, medical appointments, and shared events, with email notifications.

## Technical decisions I enjoyed designing the most
1. **Mutual consent modeled directly in PostgreSQL:** In `db/schema.sql`, the bipartite state lives in the data layer itself (`approved_me` / `approved_mom` in `change_requests`, `pending_settings` as JSONB within `families`, and `confirmed_by_receiver` in `payments`). Thus, no parent can unilaterally alter agreements or the financial history.
2. **Strict family isolation and token‑based pairing:** Every query in `/api/data.js` and `/api/family.js` is filtered by the authenticated user's `family_id`. The second parent is linked via a one‑time UUID invitation token (`?invite=<token>`) that automatically assigns their role in the shared space.
3. **Self‑contained authentication and cryptography without dependencies:** In `api/_lib/auth.js` I implemented password hashing with `scrypt` and per‑user *salts*, constant‑time verification with `timingSafeEqual`, stateless JWTs signed with HMAC‑SHA256, and password‑reset tokens that expire after 1 hour and are sent via SMTP (`Nodemailer`).
4. **Two‑layer sync and offline resilience:** The client (`React 19` + `Vite`) keeps immediate state in `localStorage` —allowing 100 % offline operation with `VITE_OFFLINE_ONLY=true`— while reconciling `custody_days`, `change_requests`, `payments`, and `families.settings` against **Neon Serverless PostgreSQL** on mount, when the window regains focus, and via polling every 20 seconds in an active tab.
