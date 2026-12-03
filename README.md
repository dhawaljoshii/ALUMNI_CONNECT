# HPU Alumni Connect

Next.js 14 (App Router, TypeScript) alumni portal for Himachal Pradesh University and UIT Shimla.
Phase 1-2 foundation from the concept document, running on demo data.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy under the existing HPU site
Serve it as a sub-path (for example hpuniv.ac.in/alumni):
```bash
NEXT_PUBLIC_BASE_PATH=/alumni npm run build && NEXT_PUBLIC_BASE_PATH=/alumni npm start
```
Then reverse-proxy `/alumni` to the Node process (Nginx: `proxy_pass http://127.0.0.1:3000;`).
A sub-domain such as alumni.hpuniv.ac.in also works with no base path.

## Match the HPU theme
All colours are CSS variables at the top of `app/globals.css`. Replace them with the exact palette
from the live site; no other file needs changing.

## What exists
Home, alumni directory with filters, opportunities, departments, events, registration (alumni and
final-year student), login screen, admin panel (stats, verification queue, roles), `/api/register`
stub, and a Prisma schema in `prisma/schema.prisma`.

## Next steps
1. Database: PostgreSQL + Prisma; replace `lib/data.ts` with queries.
2. Auth: NextAuth.js (credentials or university email) and a role-based `middleware.ts` guarding `/dashboard`.
3. Bulk CSV onboarding for departments; automatic student-to-alumni transition after graduation.
4. Verification workflow, opportunity posting and approval, announcements, mentorship, feedback surveys.
