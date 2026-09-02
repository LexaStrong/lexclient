# Lextech Client Discovery Portal (`lexclient`)

[![Next.js](https://img.shields.io/badge/Next.js-16.2.7-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0.0-61dafb?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3ecf8e?style=flat&logo=supabase)](https://supabase.com/)
[![Resend](https://img.shields.io/badge/Resend-Email_API-000000?style=flat&logo=resend)](https://resend.com/)

**LexClient** is an enterprise-grade client intake and project discovery portal engineered for **[Lextech Solutions](https://lextechgh.vercel.app/)** | a B2B technology partner serving businesses in Ghana and West Africa.

The platform transforms raw client inquiries into structured, actionable engineering briefs with dynamic PDF generation, real-time database tracking, automated email dispatch, and a password-gated admin management dashboard.

---

## 🚀 Key Features

### 1. 🧙 Guided 6-Step Discovery Wizard
- **Step 1: Business Profile**: Captures organization model, target audience, and customer acquisition channels.
- **Step 2: Core Goal Selection**: Dynamic path branching for **Web Presence / Brochure**, **E-commerce Store**, **SaaS / Web App**, or **Internal Operations Tool**.
- **Step 3: Goal-Specific Deep Dive (3A - 3D)**: Tailored technical scoping for product types, catalog size, mobile money payments (MTN, Telecel), delivery logistics, user roles, integrations, and manual bottlenecks.
- **Step 4: Branding & Aesthetic Studio**: Visual style tiles selection, custom color hex inputs, reference URL bookmarks, and drag-and-drop logo asset upload with live preview.
- **Step 5: Practical Constraints**: Budget range selections in Ghana Cedis (`GH₵`), milestone deadlines, and flexibility toggles.
- **Step 6: Contact & Verification**: Contact person details, business location, WhatsApp number, and communication preferences.
- **Step 7: Instant Summary & Action Screen**: One-click reference number copy, immediate PDF brief generation, and pre-filled WhatsApp direct chat.

---

### 2. 📄 Instant PDF Brief Generator (`lib/pdf.ts`)
- Client-side vector PDF generation powered by `jspdf`.
- Formatted with official Lextech brand colors (Slate & Blue), official contact details, date, and reference tracking number (e.g. `LEX-2026-9995909B`).
- Generates a complete 2-page project brief with client details, business context, technical requirements, brand preferences, attached assets, and a 3-step next steps roadmap.

---

### 3. 🛡️ Team Admin Portal (`/admin`)
- Access-protected with a team secret token (`TEAM_API_SECRET`).
- Real-time inquiries feed connected to Supabase PostgreSQL.
- Search and filter by client name, business, reference ID, or project goal.
- Quick actions:
  - 📥 **Download PDF Brief** for any client on demand.
  - 🖼️ **Download Client Logo Asset** if uploaded.
  - 💬 **One-Click WhatsApp Chat** pre-filled with client contact.
  - ✉️ **One-Click Email** with pre-configured subject lines.
  - 🔍 **Full Inspection Modal** showing raw JSON responses.

---

### 4. ✉️ Dual Transactional Email Engine (`/api/submissions` & `/api/send-email`)
- **Team Alert Email**: Sent to `lextechgh@gmail.com` with complete client parameters and direct link to `/admin`.
- **Client Confirmation Email**: Sent to `data.email` confirming receipt, displaying their tracking ID, and outlining the next steps.
- **Dedicated General Email API Route (`/api/send-email`)**: Handles general transactional emails with plain-text and responsive branded HTML formats.

---

### 5. 🗄️ Resilient Backend Pipeline (Supabase + Local Fallback)
- Writes directly to the `submissions` table in Supabase PostgreSQL (`jsonb` format).
- Includes an automatic **Offline / Demo Mode**: if Supabase credentials are not yet configured, the wizard operates smoothly without throwing runtime errors.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js 16 (App Router + Turbopack)](https://nextjs.org/) |
| **UI & Logic** | [React 19](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/), [Lucide Icons](https://lucide.dev/) |
| **Form Management** | [React Hook Form](https://react-hook-form.com/) + [Zod Validation](https://zod.dev/) |
| **Notifications** | [Sonner Toasts](https://sonner.emilkowal.ski/) |
| **PDF Generation** | [jsPDF](https://github.com/parallax/jsPDF) |
| **Database** | [Supabase PostgreSQL](https://supabase.com/) |
| **Email Service** | [Resend SDK](https://resend.com/) |

---

## 📁 Project Structure

```text
lexclient/
├── app/
│   ├── (wizard)/
│   │   ├── layout.tsx         # Header navigation, footer, WhatsApp quick-action
│   │   ├── page.tsx           # Wizard controller, progress bar, step transitions
│   │   └── steps/
│   │       ├── Step1Business.tsx     # Business overview
│   │       ├── Step2Goal.tsx         # Project classification
│   │       ├── Step3A.tsx            # Brochure website requirements
│   │       ├── Step3B.tsx            # E-commerce store requirements
│   │       ├── Step3C.tsx            # SaaS / Web application requirements
│   │       ├── Step3D.tsx            # Internal business automation
│   │       ├── Step4Branding.tsx     # Style tiles, colors, logo upload
│   │       ├── Step5Constraints.tsx  # Budget & timeline
│   │       ├── Step6Contact.tsx      # Contact details
│   │       └── Step7Summary.tsx      # Review, PDF download, WhatsApp CTA
│   ├── admin/
│   │   └── page.tsx           # Password-gated team management dashboard
│   ├── api/
│   │   ├── send-email/
│   │   │   └── route.ts       # Dedicated transactional email endpoint
│   │   ├── email/
│   │   │   └── route.ts       # Route alias for send-email
│   │   └── submissions/
│   │       └── route.ts       # Supabase database & Resend dispatch handler
│   ├── favicon.ico
│   ├── globals.css            # Theme design tokens & Tailwind utilities
│   └── layout.tsx             # Root layout, fonts (Outfit & Inter), Toaster
├── components/
│   ├── ui/                    # Reusable UI primitives (Button, Card, Input, etc.)
│   └── wizard/
│       ├── OptionCard.tsx     # Interactive selectable cards
│       └── WizardContext.tsx  # Centralized React Context with localStorage sync
├── lib/
│   ├── pdf.ts                 # Vector PDF brief rendering engine
│   ├── supabase.ts            # Public and Admin Supabase client initialization
│   └── utils.ts               # Tailwind class merging (clsx + tailwind-merge)
├── public/
│   ├── brand-mark.png         # Official Lextech brand icon / star glyph
│   ├── logo.png               # Official Lextech horizontal brand logo
│   ├── favicon.png            # Browser tab favicon
│   └── style-tiles/           # Visual style inspiration previews
├── types/
│   └── submission.ts          # Comprehensive TypeScript types & initial states
├── .env.example               # Environment variables template
├── .env.local                 # Local environment configuration (git-ignored)
├── supabase_schema.sql        # PostgreSQL database schema & migration script
└── README.md                  # Project documentation
```

---

## ⚙️ Getting Started

### 1. Prerequisites
- Node.js 18.18+ or 20+
- npm, yarn, or pnpm

### 2. Installation
```bash
git clone https://github.com/LexaStrong/lexclient.git
cd lexclient
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the project root:

```env
# Supabase (Database & Storage)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-secret-key

# Resend (Email Notifications)
RESEND_API_KEY=re_your_api_key_here

# Admin / Team Access Secret (Token to unlock /admin portal)
TEAM_API_SECRET=your_admin_secret_token

# WhatsApp Contact (International format without '+' or spaces)
NEXT_PUBLIC_WHATSAPP_NUMBER=233535548343
```

### 4. Database Setup (Supabase)
Run the SQL script from [supabase_schema.sql](file:///c:/Users/demiurge/Desktop/workspace/lexclient/supabase_schema.sql) in your [Supabase SQL Editor](https://supabase.com/dashboard/project/_/sql):

```sql
-- Create table
CREATE TABLE public.submissions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  reference_number text,
  status text DEFAULT 'New' NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  business_name text,
  primary_goal text NOT NULL,
  budget_band text,
  target_date text,
  raw_data jsonb NOT NULL
);

-- Speed indexes
CREATE INDEX idx_submissions_created_at ON public.submissions (created_at DESC);
CREATE INDEX idx_submissions_ref ON public.submissions (reference_number);

-- Row Level Security (RLS)
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;

-- Allow public anonymous inserts
CREATE POLICY "Allow public inserts" ON public.submissions
  FOR INSERT WITH CHECK (true);

-- Allow service role full access for Admin dashboard
CREATE POLICY "Allow service role full access" ON public.submissions
  FOR ALL TO service_role USING (true) WITH CHECK (true);
```

### 5. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📡 API Reference

### `POST /api/submissions`
Records a client discovery questionnaire response, creates a database row in Supabase, and triggers notification emails.

**Sample Request Body:**
```json
{
  "fullName": "Kofi Mensah",
  "email": "kofi@example.com",
  "phone": "+233535548343",
  "businessName": "Accra Handcrafted Goods",
  "location": "Accra, Ghana",
  "preferredContact": "WhatsApp",
  "primaryGoal": "ecommerce",
  "budgetBand": "GH₵5,000 - GH₵10,000",
  "targetDate": "2026-10-31",
  "dateFlexible": false,
  "stylePreference": "Clean and Minimal"
}
```

**Success Response (`200 OK`):**
```json
{
  "success": true,
  "id": "33449182-c12f-4d84-bd4d-a6a209161fb5",
  "referenceNumber": "LEX-2026-9995909B",
  "createdAt": "2026-09-02T17:49:42.223Z"
}
```

---

### `GET /api/submissions?secret=YOUR_TEAM_SECRET`
Fetches all recorded submissions for the Admin Portal. Protected by `TEAM_API_SECRET`.

---

### `POST /api/send-email`
General-purpose transactional email sending endpoint using Resend.

**Sample Request Body:**
```json
{
  "to": "client@example.com",
  "name": "Kofi Mensah",
  "subject": "Lextech Project Proposal Update",
  "message": "We have finalized your project architecture blueprint. Let us know when you are available for a call."
}
```

---

## 🚀 Deployment to Vercel

1. Push your latest code to GitHub:
   ```bash
   git add .
   git commit -m "Deploy update"
   git push origin main
   ```
2. In your [Vercel Dashboard](https://vercel.com/), select your `lexclient` project.
3. Go to **Settings** > **Environment Variables** and add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`
   - `TEAM_API_SECRET`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`
4. Trigger a deployment.

---

## 📄 License & Ownership

© 2026 **Lextech Solutions**. All rights reserved.  
Technology that works. Partners you can trust.  
Accra, Ghana | [lextechgh.vercel.app](https://lextechgh.vercel.app/)
