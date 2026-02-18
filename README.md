# Frontend Technical Task – Authentication & Users Module

This project is a frontend technical task implemented using **Next.js (App Router)** with a focus on clean architecture, proper authentication flow, and production-ready patterns.

The scope of the task was limited to **Phase 1 (Authentication)** and **Phase 2 (Users List)**, as agreed.

---

## 🧱 Tech Stack

- **Next.js (App Router)**
- **React + TypeScript**
- **Material UI (MUI)**
- **React Hook Form**
- **React Query (TanStack Query)**
- **Axios**
- **JWT-based Authentication**

---

## 📌 Implemented Features

### ✅ Phase 1 – Authentication

#### 1. Login

- Route: `/login`
- Username & password authentication
- Integrated with backend JWT authentication API
- Handles all specified error cases:
   - Invalid credentials (401)
   - Account locked (403)
   - Password expiration (401 with specific backend message)
- Stores `access_token` and `refresh_token` securely in `localStorage`
- Redirects authenticated users to `/users`

#### 2. Password Expiration & Change

- Route: `/change-password`
- Triggered automatically when backend indicates password expiration
- Form validation:
   - Current password (required)
   - New password (minimum 8 characters)
   - Confirm password (must match)
- Authenticated request using Bearer token
- Proper error handling for:
   - Incorrect current password
   - Weak password
   - Password mismatch
   - Expired or invalid token
- Redirects user back to `/users` after successful password change

---

### ✅ Phase 2 – Users List

#### Users Management Page

- Route: `/users`
- Protected using an authentication guard
- Fetches data from:
