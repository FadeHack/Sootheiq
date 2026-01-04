# Supabase Database Setup

This directory contains database migrations for the Inner Bloom emotional support platform.

## Running the Migration

### Option 1: Using Supabase Dashboard (Recommended for remote projects)

1. Go to your Supabase project dashboard: https://app.supabase.com/project/YOUR_PROJECT_ID
2. Navigate to **SQL Editor**
3. Click **+ New Query**
4. Copy the contents of `migrations/20260104000000_create_sessions_and_messages.sql`
5. Paste into the SQL editor
6. Click **Run** to execute the migration

### Option 2: Using Supabase CLI (For local development)

1. Install Supabase CLI:
   ```bash
   npm install -g supabase
   ```

2. Link your project:
   ```bash
   supabase link --project-ref YOUR_PROJECT_REF
   ```

3. Apply the migration:
   ```bash
   supabase db push
   ```

## Database Schema

### Tables Created

#### `sessions`
Stores conversation sessions between users and the companion.

- `id` (UUID) - Primary key
- `user_id` (UUID) - References auth.users, cascade delete
- `session_type` (TEXT) - 'chat' or 'guided_exercise'
- `title` (TEXT) - Optional session title
- `emotional_state_before` (JSONB) - Emotional state at start
- `emotional_state_after` (JSONB) - Emotional state at end
- `started_at` (TIMESTAMPTZ) - When session began
- `ended_at` (TIMESTAMPTZ) - When session ended
- `message_count` (INTEGER) - Number of messages in session
- `created_at` (TIMESTAMPTZ) - Record creation time
- `updated_at` (TIMESTAMPTZ) - Record update time

**Indexes:**
- `idx_sessions_user_id` on (user_id, started_at DESC)

#### `messages`
Stores individual messages within conversation sessions.

- `id` (UUID) - Primary key
- `session_id` (UUID) - References sessions, cascade delete
- `sender_type` (TEXT) - 'user' or 'companion'
- `content` (TEXT) - Message text
- `metadata` (JSONB) - Additional data (emotions, AI model info)
- `sequence_number` (INTEGER) - Message order within session
- `created_at` (TIMESTAMPTZ) - Record creation time

**Indexes:**
- `idx_messages_session_id` on (session_id, sequence_number)

## Row-Level Security (RLS)

Both tables have RLS enabled with the following policies:

### Sessions
- Users can **view** their own sessions
- Users can **create** their own sessions
- Users can **update** their own sessions
- Users can **delete** their own sessions

### Messages
- Users can **view** messages from their own sessions
- Users can **insert** messages to their own sessions

All policies enforce that `auth.uid()` matches the `user_id` of the session owner.

## Verifying the Migration

After running the migration, verify the tables were created:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
AND table_name IN ('sessions', 'messages');
```

Check RLS is enabled:

```sql
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
AND tablename IN ('sessions', 'messages');
```

## Next Steps

After the migration is complete, the Next.js application will automatically:
- Create sessions when users start chatting
- Save messages to the database with optimistic updates
- Load previous session history on page load
- Enforce user data isolation via RLS
