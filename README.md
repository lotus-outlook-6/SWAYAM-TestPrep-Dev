# SWAYAM TestPrep Dev

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)

A modern, responsive, and secure Web Application designed to help students prepare for their SWAYAM/NPTEL examinations. This platform provides easy access to assignments, practice questions, mock exams, and full course notes for multiple subjects.

## ✨ Features

- **Modern UI/UX:** Clean, intuitive, and highly responsive interface using standard CSS.
- **Dynamic Routing:** Fast page transitions powered by React Router DOM.
- **Secure Access (TOTP):** Built-in Two-Factor Authentication lock screen. Access is restricted using a secure serverless backend.
- **Responsive PDF Viewer:** Direct access to download study materials, optimized for both desktop and mobile users.
- **Material Symbols:** Integrated with Google Material Symbols for a professional look.

## 📚 Supported Subjects

Currently, the platform supports the following subjects:
1. **Retail Marketing Strategies (RMS)**
2. **Sustainable Happiness (SH)**

Each subject module contains:
- Weekly Assignments
- Practice Questions
- Mock Exams
- Full Semester Notes

## 🔒 Security & Authentication

This application uses a sophisticated **Time-Based One-Time Password (TOTP)** locking mechanism to prevent unauthorized access.
- **Standard Users:** Must enter a dynamic 6-digit code (generated via Google Authenticator) for 4-hour access.
- **Administrators:** Can use a static Admin Password to gain 12-hour access.
- The verification happens securely on the backend using Vercel Serverless Functions (`/api/verify-totp.js`).

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/lotus-outlook-6/SWAYAM-TestPrep-Dev.git
   ```

2. Navigate to the project directory:
   ```bash
   cd SWAYAM-TestPrep-Dev
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   *Note: To bypass the security lock during local development, enter the code `862026`.*

### Deployment

This project is optimized for deployment on **Vercel**. 
1. Connect your GitHub repository to Vercel.
2. In the Vercel dashboard, configure the following **Environment Variables**:
   - `TOTP_SECRET`: Your generated TOTP secret key.
   - `ADMIN_PASSWORD`: Your chosen 6-digit static admin password.
3. Deploy!

## 🛠 Tech Stack

- **Frontend:** React, Vite
- **Routing:** React Router v6
- **Styling:** Vanilla CSS, CSS Modules
- **Backend/API:** Vercel Serverless Functions (Node.js)
- **Security:** `otpauth` package for TOTP verification

---
*Developed with focus on accessibility, speed, and clean design aesthetics.*
