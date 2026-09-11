<p align="center">
  <img src="SWAYAM-TestPrep-Dev/public/screenshots/favicon.png" alt="SWAYAM TestPrep Dev" width="100" />
</p>

<h1 align="center">SWAYAM TestPrep Dev</h1>

<p align="center">
  A secure, modern web application for SWAYAM/NPTEL exam preparation — featuring timed assessments, instant grading, downloadable study materials, and TOTP-based access control.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Vercel-Deployed-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License" />
</p>

---

## Overview

SWAYAM TestPrep Dev is a purpose-built study companion for students enrolled in SWAYAM/NPTEL online courses. It transforms raw question banks into interactive, timed assessments with instant answer verification — replicating the real exam environment so students can practice with confidence.

The entire platform is protected behind a TOTP-based authentication layer, ensuring only authorized users can access the content.

---

## Screenshots

<p align="center">
  <img src="SWAYAM-TestPrep-Dev/public/screenshots/screenshot-1.png" alt="Lock Screen" width="720" />
</p>
<p align="center"><em>Fig 1. TOTP-secured lock screen with blurred content overlay — users must authenticate before accessing the platform.</em></p>

<br />

<p align="center">
  <img src="SWAYAM-TestPrep-Dev/public/screenshots/screenshot-2.png" alt="Assessment Mode Selection" width="720" />
</p>
<p align="center"><em>Fig 2. Assessment mode selection — choose between Assignment, Practice Questions, or Mock Exam for each subject.</em></p>

<br />

<p align="center">
  <img src="SWAYAM-TestPrep-Dev/public/screenshots/screenshot-3.png" alt="Begin Assessment" width="720" />
</p>
<p align="center"><em>Fig 3. Active selection state with the "Begin Assessment" button ready to launch the timed quiz.</em></p>

<br />

<p align="center">
  <img src="SWAYAM-TestPrep-Dev/public/screenshots/screenshot-4.png" alt="Question Interface" width="720" />
</p>
<p align="center"><em>Fig 4. Question interface with week-wise categorization, multiple-choice options, progress bar, and a live timer.</em></p>

<br />

<p align="center">
  <img src="SWAYAM-TestPrep-Dev/public/screenshots/screenshot-5.png" alt="Answer Feedback" width="720" />
</p>
<p align="center"><em>Fig 5. Instant answer feedback — correct answers highlighted in green, incorrect selections shown in red.</em></p>

<br />

<p align="center">
  <img src="SWAYAM-TestPrep-Dev/public/screenshots/screenshot-6.png" alt="Subject Navigation" width="720" />
</p>
<p align="center"><em>Fig 6. Sidebar navigation with subject switching (Retail Marketing Strategies, Sustainable Happiness) and data reset option.</em></p>

<br />

<p align="center">
  <img src="SWAYAM-TestPrep-Dev/public/screenshots/screenshot-7.png" alt="PDF Downloads" width="720" />
</p>
<p align="center"><em>Fig 7. PDF download hub — assignments, practice sets, mock papers, and full course notes available for offline study.</em></p>

---

## Features

| Feature | Description |
| :--- | :--- |
| **Timed Assessments** | Configurable timer for each assessment mode, simulating real NPTEL exam conditions. |
| **Instant Grading** | Immediate visual feedback after each answer — green for correct, red for incorrect. |
| **Week-wise Questions** | Questions are organized by week, matching the NPTEL course structure. |
| **Multiple Assessment Modes** | Assignment review, practice drills, and full-length mock exams. |
| **PDF Study Materials** | One-click downloads for assignments, practice sets, mock papers, and comprehensive notes. |
| **Multi-Subject Support** | Modular architecture — easily extensible to support additional NPTEL courses. |
| **TOTP Authentication** | Time-based one-time password security via a Vercel serverless backend. |
| **Responsive Design** | Fully optimized for desktop and mobile browsers. |

---

## Supported Subjects

| Subject | Assessment Types | PDF Materials |
| :--- | :--- | :--- |
| Retail Marketing Strategies | Assignment, Practice, Mock | 4 downloadable files |
| Sustainable Happiness | Assignment, Practice, Mock | 4 downloadable files |

---

## Security

Access to the platform is restricted using a two-tier authentication system:

- **Standard Access** — Users enter a 6-digit TOTP code (generated via Google Authenticator or Authy) for a 4-hour session.
- **Admin Access** — A static 6-digit password grants a 12-hour session.
- **Serverless Verification** — All code validation happens on the backend via a Vercel serverless function (`/api/verify-totp`). The secret never touches the client.
- **Failed Attempt Handling** — After 3 unsuccessful attempts, users are prompted to contact the developer.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Frontend | React 18, Vite 5 |
| Routing | React Router v6 |
| Styling | Vanilla CSS with CSS custom properties |
| Backend | Vercel Serverless Functions (Node.js) |
| Authentication | `otpauth` (TOTP/HOTP) |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites

- Node.js v16+
- npm or yarn

### Installation

```bash
git clone https://github.com/lotus-outlook-6/SWAYAM-TestPrep-Dev.git
cd SWAYAM-TestPrep-Dev
npm install
npm run dev
```

> **Note:** On localhost, enter `862026` to bypass the lock screen for testing purposes. This code is disabled in production.

### Production Deployment

1. Connect the repository to [Vercel](https://vercel.com).
2. Add the following environment variables in the Vercel dashboard:

   | Variable | Description |
   | :--- | :--- |
   | `TOTP_SECRET` | Base32-encoded secret for TOTP generation |
   | `ADMIN_PASSWORD` | Static 6-digit admin password |

3. Deploy. Vercel handles the frontend build and serverless function routing automatically.

---

## Project Structure

```
SWAYAM-TestPrep-Dev/
├── api/
│   └── verify-totp.js          # Serverless TOTP verification endpoint
├── public/
│   ├── pdfs/                   # Downloadable study materials
│   └── screenshots/            # README assets
├── src/
│   ├── components/
│   │   └── LockScreen.jsx      # Authentication overlay
│   ├── data/
│   │   ├── dataRegistry.js     # Subject configuration and routing
│   │   └── *.json              # Question banks (per subject/mode)
│   ├── screens/
│   │   ├── PracticeScreen.jsx  # Assessment interface with timer
│   │   └── PdfScreen.jsx       # PDF download hub
│   ├── App.jsx                 # Root layout, routing, and auth state
│   └── index.css               # Design system and global styles
└── package.json
```

---

## License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">
  <sub>Developed by <strong>LotusOutlook</strong></sub>
</p>
