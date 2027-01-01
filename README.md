# SootheIQ

An AI companion for difficult emotional times, with mood tracking, journaling, guided exercises and multi-day programs around it.

**[Try it live → sootheiq.vercel.app](https://sootheiq.vercel.app/)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.webp">
  <img alt="SootheIQ home page, with the headline “Healing Hearts, One Conversation at a Time”" src="docs/images/home-light.webp">
</picture>

> [!IMPORTANT]
> SootheIQ is a support companion, not a replacement for professional mental health care. If you are in crisis, contact your local emergency services or [find a crisis line](https://www.iasp.info/resources/Crisis_Centres/). In the US, call or text 988.

## Features

- **Companion chat.** Talks like a supportive friend rather than a therapist. Conversations are saved so you can look back at them.
- **Mood check-ins.** Log how you feel, then see trends and insights over time.
- **Journal.** Write freely or from guided prompts.
- **Exercises.** Breathing, grounding and progressive muscle relaxation, with a history of what you have completed.
- **Programs.** 7-Day Anxiety Relief, 10-Day Sleep Recovery and 14-Day Gratitude Journey. You can pause and resume them.
- **Ambient sound.** Rain, ocean, forest, wind, singing bowl and lo-fi.
- **Account controls.** Export your profile, mood and journal data, or delete your account, from settings.
- **Light and dark themes.**

![SootheIQ feature overview: empathetic conversations, privacy, availability and crisis support resources](docs/images/features.webp)

### Safety in the chat

- Messages are checked for crisis keywords. A match opens a panel with crisis lines.
- The chat suggests a break after 30 minutes, and again after 45.
- AI replies are limited to 30 a minute per user.

Keyword matching is simple and will miss things. It is a prompt to seek help, not a clinical safeguard.

## Tech stack

| Layer | Tools |
| --- | --- |
| App | Next.js 16 (App Router, Server Actions), React 19, TypeScript |
| Interface | Tailwind CSS, Radix UI, Recharts, Lottie |
| State | Zustand |
| Auth and database | Supabase (Postgres with row-level security on every table) |
| AI | Llama 3.3 70B through Groq |
| Hosting | Vercel |

## Run it locally

You need Node.js 20.9 or later and a [Supabase](https://supabase.com) project. A [Groq](https://console.groq.com) API key is optional: without one, the companion gives mock replies.

1. Clone and install.

   ```bash
   git clone https://github.com/FadeHack/Sootheiq.git
   cd Sootheiq
   npm install
   cp .env.example .env.local
   ```

2. Fill in `.env.local`.

   | Variable | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Your publishable (anon) key |
   | `GROQ_API_KEY` | Optional. Enables real AI replies |

3. Create the database. In the Supabase SQL Editor, run the files in [`supabase/migrations`](supabase/migrations) in filename order, with one exception: run `20260120_create_programs_tables.sql` before the two `20260120_add_program_context_*` files, which depend on it. Then run [`supabase/seed-programs.sql`](supabase/seed-programs.sql) to add the programs.

4. Start the app at [localhost:3000](http://localhost:3000).

   ```bash
   npm run dev
   ```

## Project structure

```text
app/            Pages, and server actions in app/actions
components/     Interface, grouped by feature
lib/ai/         AI providers, prompts and the mock fallback
lib/companion/  Crisis keywords, crisis lines and session limits
lib/stores/     Zustand stores
supabase/       Migrations and seed data
```
