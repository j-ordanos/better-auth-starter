# Better Auth Starter

A modern, production-ready boilerplate for building web applications with **Next.js 15**, **Better Auth**, and **Drizzle ORM**.

## 🚀 Overview

This starter kit is designed to provide a solid foundation for your next project, focusing on developer experience, type safety, and seamless authentication.

### Key Technologies

- **Framework:** Next.js 15 (App Router)
- **Authentication:** Better Auth v1
- **ORM:** Drizzle ORM
- **Database:** Neon PostgreSQL
- **Styling:** Tailwind CSS 4 & Shadcn UI

---

## 📖 Documentation

Everything you need to know to get started, from installation to advanced authentication patterns, is available in our built-in documentation.

👉 **View full documentation at [/docs](http://localhost:3000/docs)**

- **[Installation](/docs/installation)** - Set up your environment and database.
- **[Quickstart](/docs/quickstart)** - Learn how to use authentication in your components.

---

## 🛠️ Getting Started

First, run the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 1. Configure Environment Variables

Create a `.env` file and add:
- `DATABASE_URL` (Neon PostgreSQL)
- `BETTER_AUTH_SECRET` (Secure random string)
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET` (For Google Sign-In)

### 2. Push Database Schema

```bash
npx drizzle-kit push
```

---

## 🚀 Deployment

This project is optimized for deployment on the [Vercel Platform](https://vercel.com/new).

### Manual Deployment Steps

1.  **Push to GitHub**: Ensure your latest changes are pushed.
2.  **Connect to Vercel**: Import your repository.
3.  **Environment Variables**: Add `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, and `GOOGLE_CLIENT_SECRET`.
4.  **Google Console**: Update your "Authorized redirect URIs" to include your Vercel URL: `https://your-app.vercel.app/api/auth/callback/google`.

---

## 📄 Learn More

To learn more about the core technologies:

- [Documentation Root](/docs)
- [Installation Guide](/docs/installation)
- [Better Auth Documentation](https://www.better-auth.com/docs)
- [Drizzle ORM Documentation](https://orm.drizzle.team/docs/overview)

---

## 🚀 Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fj-ordanos%2Fbetter-auth-starter&env=DATABASE_URL,BETTER_AUTH_SECRET,BETTER_AUTH_URL,NEXT_PUBLIC_BETTER_AUTH_URL,GOOGLE_CLIENT_ID,GOOGLE_CLIENT_SECRET)
