# Moment - Landing Page

This repo contains the landing page for Moment, an ultra-lightweight voice app for people with ADHD and time blindness.

## 🕒 Moment

**Moment** is an ultra-lightweight voice app for people with ADHD and time blindness.

**Core concept**: Tap once → speak for 2 seconds → done. Build a timeline of your day without friction or guilt.

This landing page showcases the app and collects waitlist signups.

---

## 🚀 Landing Page Overview

This repository contains the beautiful, responsive landing page for Moment. The landing page features:

- **Minimalist Design** - Clean, calming interface with animated gradients
- **Responsive Layout** - Optimized for both mobile and desktop
- **Waitlist Integration** - Connected to MailerLite for email collection
- **Modern Animations** - Smooth gradient movements and hover effects
- **Time Awareness Focus** - Showcasing the app's core philosophy

## 🛠 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) with App Router
- **Language**: TypeScript
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com)
- **Animations**: CSS keyframes with Tailwind utilities
- **Form Handling**: Server Actions with `useActionState`
- **Validation**: [Zod](https://zod.dev) for email validation
- **Email Service**: [MailerLite](https://mailerlite.com) API integration
- **Package Manager**: pnpm

## 🏃‍♂️ Running Locally

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd moment-landing
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   MAILERLITE_API_KEY=your_mailerlite_api_key_here
   MAILERLITE_WAITLIST_GROUP_ID=your_group_id_here
   ```

   Get your API key from: **MailerLite Dashboard → Integrations → API**

4. **Run the development server**
   ```bash
   pnpm dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Features

- **Hero Section** - Animated gradient backgrounds with responsive logo
- **Time Awareness** - Explanatory content about the app's philosophy  
- **Phone Mockup** - Interactive preview of the mobile app
- **Feature Cards** - Three key benefits with custom icons
- **Waitlist Form** - Email collection with real-time validation
- **Responsive Footer** - Clean navigation and branding

## 📂 Project Structure

```
src/
├── app/
│   ├── action/
│   │   └── waitlist.ts     # Server action for email signup
│   ├── globals.css         # Global styles and animations
│   ├── layout.tsx          # Root layout component
│   └── page.tsx            # Main landing page
├── package.json
└── README.md
```

## 🌐 Production Deployment

The app is deployed on **Vercel** at: [your-domain.vercel.app]

### Deploy to Vercel

1. **Connect your repository** to Vercel
2. **Add environment variables** in Vercel dashboard:
   - `MAILERLITE_API_KEY`
   - `MAILERLITE_WAITLIST_GROUP_ID`
3. **Deploy** - Automatic deployments on push to main

### Manual Deployment

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MAILERLITE_API_KEY` | MailerLite API token | Yes |
| `MAILERLITE_WAITLIST_GROUP_ID` | Target subscriber group ID | Yes |

### Styling

- **Colors**: Defined in `globals.css` as CSS custom properties
- **Animations**: Custom keyframes for gradient movement
- **Responsive**: Mobile-first approach with `md:` breakpoints

## 📱 Responsive Breakpoints

| Screen | Breakpoint | Features |
|--------|------------|----------|
| Mobile | < 768px | Single column, smaller text, compact phone mockup |
| Desktop | ≥ 768px | Multi-column layout, larger elements, full animations |

## 📄 License

This project is private and proprietary.
