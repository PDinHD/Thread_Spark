# ThreadSpark

A gamified Threads growth platform built with Next.js 14, Framer Motion, Tailwind CSS, and Supabase.

## Features

- ✨ Animated landing page with Framer Motion
- 🎮 Gamified metrics (XP, Streaks, Reply Velocity)
- 📧 Waitlist with Supabase backend
- 🎨 Modern UI with Tailwind CSS and shadcn/ui
- 📱 Fully responsive design

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account
- (Optional) A Beehiiv account for email marketing

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/PDinHD/Thread_Spark.git
   cd Thread_Spark
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   
   a. Create a new project at [supabase.com](https://supabase.com)
   
   b. Run the SQL in `supabase-setup.sql` in your Supabase SQL Editor
   
   c. Get your project URL and service role key from Project Settings → API

4. **Configure environment variables**
   
   Edit `.env.local` and add your credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
   
   # Optional: Beehiiv Integration
   BEEHIIV_API_KEY=your_beehiiv_api_key_here
   BEEHIIV_PUBLICATION_ID=your_publication_id_here
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
Thread_Spark/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Landing page with animations
│   └── api/
│       └── waitlist/
│           └── route.ts    # Waitlist API endpoint
├── components/
│   └── ui/
│       ├── button.tsx      # shadcn/ui Button component
│       └── card.tsx        # shadcn/ui Card component
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
├── styles/
│   └── globals.css         # Global styles with Tailwind
├── __tests__/
│   └── landing.test.tsx    # Landing page tests
├── .env.local              # Environment variables (not in git)
├── supabase-setup.sql      # Database schema
└── package.json
```

## Features Breakdown

### Landing Page
- Animated hero section with scroll-triggered header
- Feature cards with hover effects
- App shell preview
- Responsive waitlist form

### Waitlist System
- Server-side API route for security
- Supabase integration for data storage
- Optional Beehiiv newsletter integration
- Form validation and error handling

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Supabase
- **UI Components**: shadcn/ui
- **Testing**: Jest + React Testing Library
- **Language**: TypeScript

## Supabase Schema

The waitlist table includes:
- `id` (UUID, primary key)
- `email` (TEXT, unique)
- `source` (TEXT, default 'landing')
- `created_at` (TIMESTAMP)

Row Level Security (RLS) is enabled for data protection.

## Optional Beehiiv Integration

To enable email marketing integration:

1. Get your Beehiiv API key and Publication ID
2. Add them to `.env.local`
3. The waitlist API will automatically sync new signups

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

See [LICENSE](LICENSE) file for details.

## Support

For issues or questions, please open an issue on GitHub.
