# FinControlPro v6 (Tamil + Email OTP + Custom Gmail Password Reset + Mobile + Admin Panel)

## What's Included
- **`frontend/index.html` & `frontend/App.jsx`**: Complete bilingual (English / தமிழ்) React app with Email OTP login, in-screen Password Reset OTP, Mobile Number management, Admin Panel (view & delete users/transactions), and CSV export.
- **`supabase/schema.sql`**: Safe, re-runnable schema with `mobile` column, `public.is_admin()` helper (fixes RLS infinite recursion), and admin delete policies.
- **`supabase/make_admin.sql`**: Promotes your account to `admin` after signing up.
- **`backend/server.js`**: Express server using Nodemailer + Gmail App Password to send 6-digit password reset OTPs from your own Gmail ID.

## Quick Setup
1. **Supabase SQL**: Run `supabase/schema.sql` in **Supabase Dashboard -> SQL Editor**.
2. **Frontend Key**: Open `frontend/App.jsx` and replace `YOUR_PUBLISHABLE_OR_ANON_KEY` with your **Publishable / anon public** key (never use `sb_secret_...` in frontend code).
3. **Backend `.env`**: Copy `backend/.env.example` to `backend/.env` and fill in your Gmail ID, 16-character Gmail App Password, and Supabase secret key. (Never commit `.env` to GitHub—`.gitignore` is already included.)
4. **Run Backend Locally**: In `backend/`, run `npm install` then `npm start`.
5. **Upload to GitHub**: Push `frontend/`, `supabase/`, `backend/`, and `.gitignore` to `https://github.com/CyberwarriorBalaji/finance`. Vercel will auto-deploy `frontend/`.
6. **Live Backend URL**: Deploy `backend/` on Render/Railway and update `API_BASE` in `frontend/App.jsx` to your live backend URL so custom Gmail OTP reset works on the live Vercel site.
