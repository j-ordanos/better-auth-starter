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

## 📄 Learn More

To learn more about the core technologies used in this project:

- [Better Auth Documentation](https://www.better-auth.com/docs)
- [Drizzle ORM Documentation](https://orm.drizzle.team/docs/overview)
- [Next.js Documentation](https://nextjs.org/docs)

---

## 🚀 Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new). Make sure to add your environment variables to your Vercel project settings.
