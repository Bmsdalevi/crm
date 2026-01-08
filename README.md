# CRM System

A modern CRM system built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

## Features

- 🏢 **Customer Management**: View and manage customers in a clean, modern table interface
- 🎨 **Modern UI**: Built with Tailwind CSS and Lucide React icons
- 🚀 **Server-side Rendering**: Fast, SEO-friendly pages with Next.js App Router
- 🗄️ **Database**: Powered by Supabase for real-time data management
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase project set up with a `customers` table

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd crm
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your environment variables:
   - Copy `.env.local.example` to `.env.local`
   - Fill in your Supabase credentials:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
     ```

4. Create the `customers` table in your Supabase database:
   ```sql
   CREATE TABLE customers (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     name TEXT NOT NULL,
     email TEXT NOT NULL,
     phone TEXT,
     company TEXT,
     status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'pending')),
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
crm/
├── app/
│   ├── customers/
│   │   └── page.tsx          # Customers listing page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── lib/
│   └── supabase.ts           # Supabase client configuration
├── types/
│   └── customer.ts           # TypeScript types
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Database Schema

The `customers` table includes the following fields:

- `id`: Unique identifier (UUID)
- `name`: Customer name (required)
- `email`: Customer email (required)
- `phone`: Customer phone number (optional)
- `company`: Customer company (optional)
- `status`: Customer status ('active', 'inactive', 'pending')
- `created_at`: Timestamp when record was created
- `updated_at`: Timestamp when record was last updated

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library
- **Supabase**: Backend-as-a-Service with PostgreSQL

## License

MIT License
