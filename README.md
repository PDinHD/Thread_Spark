# Thread_Spark

A gamified Threads growth platform built with Next.js 14, Framer Motion, Tailwind CSS, and Supabase.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FPDinHD%2FThread_Spark&env=NEXT_PUBLIC_SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY&envDescription=Required%20environment%20variables%20for%20Thread_Spark&envLink=https%3A%2F%2Fgithub.com%2FPDinHD%2FThread_Spark%23deployment&project-name=thread-spark&repository-name=Thread_Spark)

## Features

- ✨ Animated landing page with Framer Motion
- 🎮 Gamified metrics (XP, Streaks, Reply Velocity)
- 📧 Waitlist with Supabase backend
- 🎨 Modern UI with Tailwind CSS and shadcn/ui
- 📱 Fully responsive design

## Quick Start

For detailed setup instructions, see [SETUP.md](SETUP.md).

1. **Clone and install**
   ```bash
   git clone https://github.com/PDinHD/Thread_Spark.git
   cd Thread_Spark
   npm install
   ```

2. **Configure environment variables**
   
   Copy `.env.local.example` to `.env.local` and add your credentials:
   ```bash
   cp .env.local.example .env.local
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Deployment

### Deploy to Vercel

The easiest way to deploy Thread_Spark is using [Vercel](https://vercel.com). The application is configured to deploy to `thread-spark.vercel.app`.

#### One-Click Deploy

Click the button above to deploy directly to Vercel. You'll be prompted to configure environment variables during setup.

#### Manual Deployment

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Configure Environment Variables in Vercel Dashboard**
   
   Required:
   - `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
   - `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key
   
   Optional:
   - `BEEHIIV_API_KEY` - For email marketing integration
   - `BEEHIIV_PUBLICATION_ID` - Your Beehiiv publication ID

#### Production Checklist

- [ ] Supabase project created and configured
- [ ] Database schema from `supabase-setup.sql` applied
- [ ] Environment variables set in Vercel
- [ ] Local build tested: `npm run build && npm run start`
- [ ] RLS policies enabled in Supabase

### Alternative Platforms

Thread_Spark can deploy to any platform supporting Next.js 14:
- **Netlify**: Connect via GitHub integration
- **Railway**: Use GitHub integration
- **DigitalOcean App Platform**: Configure build settings
- **Self-hosted**: `npm run build` + `npm run start`

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Supabase
- **UI Components**: shadcn/ui
- **Testing**: Jest + React Testing Library
- **Language**: TypeScript

## Documentation

- [SETUP.md](SETUP.md) - Detailed setup instructions
- [QUICKSTART.md](QUICKSTART.md) - Post-setup guide

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

See [LICENSE](LICENSE) file for details.

## Support

For issues or questions, please open an issue on GitHub.
