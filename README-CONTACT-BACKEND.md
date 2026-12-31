# Portfolio Contact Backend
Copy of ZiaEldeep137/Portifolio (original repo NOT modified). Contact form now sends to backend.

Flow: Visitor fills Contact form -> POST /api/contact -> Prisma saves in MongoDB Atlas -> nodemailer sends email to ziaeldeep84@gmail.com (replyTo = visitor email).

## 1) MongoDB Atlas (free)
1. Go to mongodb.com/atlas, create free cluster M0.
2. Database Access: create user + password.
3. Network Access: add IP (for testing 0.0.0.0/0, later restrict).
4. Connect -> Drivers -> copy connection string.
5. In backend/.env set DATABASE_URL="mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/portfolio?retryWrites=true&w=majority"

## 2) Gmail App Password
1. Google Account -> Security -> turn on 2-Step Verification.
2. Security -> App passwords -> create "Portfolio".
3. Copy 16-char password into backend/.env GMAIL_APP_PASSWORD (never commit .env).

## 3) Run backend
PowerShell:
cd backend
Copy-Item .env.example .env   # then edit .env
npm install
npx prisma generate
npx prisma db push
npm run dev
Health: http://localhost:4000/api/health

## 4) Run frontend
Open index.html with Live Server. Form posts to http://localhost:4000/api/contact by default.
For production, set window.CONTACT_API_URL before script.js to your deployed backend URL, and set FRONTEND_ORIGIN in backend .env to your site domain.

## Deploy note
GitHub Pages cannot run Node backend. Deploy backend separately (Render/Railway/VPS) and frontend can stay static.

## 5) Deploy backend on Vercel (prepared 2026-12-31)
Backend is Vercel-ready: `backend/api/index.ts` exports the Express app,
`backend/vercel.json` rewrites all routes to it, `postinstall` runs
`prisma generate`, and the app only calls `listen` outside Vercel.

1. Finish Atlas (step 1) and Gmail App Password (step 2) first.
2. In Vercel (account ziad-eldeeps-projects): Add New Project, import the
   copy of this repo (NOT the original Portifolio repo), set Root Directory
   to `backend`.
3. Add Environment Variables (names only here, values in Vercel dashboard):
   - `DATABASE_URL` (Atlas connection string)
   - `GMAIL_USER`
   - `GMAIL_APP_PASSWORD`
   - `CONTACT_TO_EMAIL`
   - `FRONTEND_ORIGIN` (the deployed frontend origin)
   - `PORT` is not needed on Vercel.
4. Deploy, then test `GET https://<backend>.vercel.app/api/health`
   and a real `POST /api/contact`; check the message landed in Atlas
   (`ContactMessage` collection) and the email arrived in Gmail.
5. In the frontend `index.html`, before `script.js`, set:
   `<script>window.CONTACT_API_URL = "https://<backend>.vercel.app/api/contact";</script>`
   then redeploy the frontend copy.

## Status 2026-12-31
- Code reviewed; `npm install` OK; TypeScript clean except `PrismaClient`
  export, which needs `prisma generate`. Generate fails on this VM with
  ECONNRESET while downloading Prisma engines (network), same as 2026-12-28;
  it runs in `postinstall` on Vercel build instead.
- Blocked on: MongoDB Atlas sign-in (Google 2-Step Verification approval on
  Ziad's phone) to create the free cluster + database user + connection
  string, and a Gmail App Password created with his approval.
- Original repo ZiaEldeep137/Portifolio untouched.
