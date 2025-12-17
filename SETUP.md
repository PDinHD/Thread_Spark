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

## Deployment

### Deploying to Vercel

Thread_Spark is optimized for deployment on Vercel and configured to use the domain `thread-spark.vercel.app`.

#### Option 1: One-Click Deploy

Use the "Deploy with Vercel" button in the [README.md](README.md) to deploy instantly.

#### Option 2: Vercel CLI

1. **Install Vercel CLI globally**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy from your project directory**
   ```bash
   cd Thread_Spark
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy: Yes
   - Which scope: Select your account/team
   - Link to existing project: No
   - Project name: thread-spark (or your preference)
   - Directory: ./ (default)
   - Override settings: No

5. **Add environment variables in Vercel Dashboard**
   - Go to your project in Vercel
   - Navigate to Settings → Environment Variables
   - Add all required variables from `.env.local.example`

#### Option 3: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure environment variables
6. Deploy

### Environment Variables for Production

In your Vercel project dashboard (Settings → Environment Variables), add:

```env
# Required
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Optional (for Beehiiv integration)
BEEHIIV_API_KEY=your_beehiiv_api_key_here
BEEHIIV_PUBLICATION_ID=your_publication_id_here
```

**Security Notes:**
- `NEXT_PUBLIC_*` variables are exposed to the browser
- `SUPABASE_SERVICE_ROLE_KEY` is server-side only and should never be exposed
- Always use environment variables for sensitive data
- The `vercel.json` file references these variables with `@` prefix

### Custom Domain Setup

To use a custom domain with your Vercel deployment:

1. Go to your Vercel project dashboard
2. Click on "Settings" → "Domains"
3. Add your custom domain (e.g., `thread-spark.vercel.app` or your own domain)
4. Follow Vercel's DNS configuration instructions
5. Wait for DNS propagation (usually a few minutes)

### Continuous Deployment

Once connected to Vercel:
- **Production**: Every push to `main` branch deploys to production
- **Preview**: Pull requests create automatic preview deployments
- **Rollback**: Easily rollback to previous deployments in Vercel dashboard

### Deployment Verification

After deploying, verify your deployment:

1. **Check the deployment URL** (e.g., `https://thread-spark.vercel.app`)
2. **Test the landing page** loads correctly
3. **Test the waitlist form** with a test email
4. **Verify Supabase connection** - check if submissions appear in your database
5. **Check browser console** for any errors
6. **Test on mobile devices** for responsive design

### Troubleshooting Deployment

**Build fails:**
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Test build locally: `npm run build`

**Environment variables not working:**
- Verify variable names match exactly (case-sensitive)
- Redeploy after adding/changing variables
- Check variable scope (Production/Preview/Development)

**Supabase connection issues:**
- Verify `NEXT_PUBLIC_SUPABASE_URL` is correct
- Ensure `SUPABASE_SERVICE_ROLE_KEY` is set
- Check Supabase project status
- Verify RLS policies allow operations

### Alternative Deployment Platforms

While optimized for Vercel, Thread_Spark works on any platform supporting Next.js 14:

**Netlify:**
```bash
npm run build
# Deploy the .next folder
```

**Railway:**
- Connect GitHub repository
- Set environment variables
- Railway auto-detects Next.js

**Self-Hosted:**
```bash
npm run build
npm run start
# Runs on port 3000 by default
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

See [LICENSE](LICENSE) file for details.

## Support

For issues or questions, please open an issue on GitHub.
