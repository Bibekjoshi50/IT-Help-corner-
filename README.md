# IT Help Corner

IT Help Corner keeps its existing public website design and runs on React + Vite. The project includes a Supabase-powered support inbox and a protected admin workspace.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Add your Supabase project URL and public anon/publishable key to `.env`. Never add a Supabase service-role key to frontend code.

## Database setup

1. Create a Supabase project.
2. Open **SQL Editor** in the Supabase dashboard.
3. Run the complete script in `supabase/schema.sql`.
4. Copy the Project URL and public anon/publishable key into `.env`.
5. In Supabase Authentication, create your first admin account (email/password).
6. Open **Authentication → Users**, copy that user's UUID.
7. In SQL Editor, run:

```sql
update public.profiles
set role = 'admin'
where id = 'YOUR_AUTH_USER_UUID';
```

New accounts are created with the `user` role. Only an account explicitly promoted in the database can open the admin workspace.

## Admin workspace

Open `/admin.html` on the deployed site, or `http://localhost:5173/admin.html` locally.

- Secure email/password sign-in through Supabase Auth.
- Role check against `profiles.role`; non-admin accounts are rejected.
- Overview cards for incoming requests, new tickets, guides and messages.
- Support inbox with ticket status and priority updates.
- Knowledge guide creation, publishing and deletion.
- Contact message inbox.
- Row Level Security policies protect admin data.

## Database tables

- `profiles`: account profile and role.
- `support_requests`: public support form submissions and ticket tracking.
- `guides`: editable knowledge-base content.
- `services`: service catalogue data.
- `contact_messages`: contact form messages.

## Build

```bash
npm run build
npm run preview
```

For GitHub Pages, configure repository Actions secrets named `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, then expose them to the build step in the deployment workflow. The public anon key is intended for browser use with RLS enabled; never use the service-role key.

## Security notes

- The schema enables Row Level Security on every application table.
- Public visitors can insert support/contact requests and read only published guides/active services.
- Admin operations require an authenticated user whose profile role is `admin`.
- Do not store passwords in the application database; Supabase Auth handles credentials.
