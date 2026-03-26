# Chinguisoft SMS OTP API - Landing Page

Welcome to the **Chinguisoft SMS OTP API** Landing Page project. 

This project provides a beautiful, responsive, and modern web interface to introduce developers and users to the Chinguisoft SMS OTP API. Built with **Next.js** and designed entirely with **Vanilla CSS** and **CSS Modules**—eschewing utility-based frameworks like Tailwind for maximum flexibility and custom aesthetics.

## 🚀 Features

- **Secure • Fast • Multilingual**: Highlighted value propositions for modern applications.
- **Micro-Animations & Glassmorphism**: Interactive hover states, beautiful glows, and transparent layered elements to create a state-of-the-art visual experience.
- **Multilingual Support (AR / FR)**: Dedicated localization copy emphasizing support for dynamic Arabic and French SMS messages.
- **REST API Showcase**: A beautiful mocked macOS terminal snippet displaying how to make requests to the API.
- **Fully Responsive**: Flawless display across mobile, tablet, and desktop viewports.
- **Functional Mock API (New!)**: A fully working simulated `/api/sms/validation/` endpoint returning real Chinguisoft HTTP codes.
- **In-Memory Store (New!)**: SMS generation and state persistence powered by a global in-memory database built directly into the Next.js server.
- **Virtual Mobile Phone Simulator (New!)**: A stunningly realistic `/phone-notification` page using **Tailwind CSS** that automatically polls the memory store to display received mock SMS messages in real-time, with perfect Arabic (RTL) and French (LTR) support.

## 🛠️ Tech Stack

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS (for the UI Simulator), Vanilla CSS (`globals.css`), CSS Modules (`page.module.css`)
- **Typography**: Next/Font (Geist Sans)

## 💻 Getting Started

First, make sure you have Node.js installed on your machine. Then follow these steps:

1. **Install dependencies** (if you haven't already):
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

3. **View the project**:
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the outcome.

## 📂 Project Structure

- `src/app/page.tsx`: Main React component holding the landing page structure and content.
- `src/app/page.module.css`: Component-scoped styles applying animations, glassmorphism, gradients, and layouts.
- `src/app/globals.css`: Global styles resetting default margins, declaring CSS variables, and painting the core app background gradient.
- `src/app/api/sms/validation/[validationKey]/route.ts`: Highly accurate API mock endpoint with validation rules and error mocking (401, 422, 503, etc).
- `src/app/api/messages/route.ts`: API endpoint allowing the phone UI to poll the memory store for incoming messages.
- `src/app/phone-notification/page.tsx`: Visual mobile phone client simulator leveraging Tailwind classes to render interactive SMS interfaces.
- `src/lib/smsStore.ts`: In-memory datastore holding simulated OTP sms entries.

## 📝 API Usage (Example)

As advertised on the landing page, using the API is as simple as a single POST request:

```http
POST /api/sms/validation/{validation_key}

Headers:
Validation-token: your_validation_token
Content-Type: application/json

{
  "phone": "44800028",
  "lang": "ar",
  "code": "234323"
}
```

## 📄 License

This project is proprietary and built for Chinguisoft SMS Validation.

---

## 🤖 AI Agent Generation (AGENT.md)

If you want an AI (like Antigravity, Claude, Grok, ChatGPT) to generate a fully automated, mock backend for this SMS Validation API, check out the `AGENT.md` file! 

`AGENT.md` contains the **perfect, ready-to-use structured prompt** instructing an AI to:
- Generate an in-memory database to persist OTP states.
- Recreate the exact backend routes to mirror real HTTP status codes (200, 422, etc.).
- Build a realistic **virtual mobile phone simulator UI** (`/phone-notification`) to watch incoming SMS in real-time (Ar/Fr support).
- Set up a testing dashboard using Tailwind CSS. 

*Simply copy the contents of `AGENT.md` and paste it into your favorite coding agent to have the complete simulation up and running in seconds!*
