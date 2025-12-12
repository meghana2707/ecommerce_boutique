# E-Commerce Boutique — Full Stack Template

A simple full-stack e-commerce scaffold (frontend + Node.js/Express backend + MySQL schema).
Features:
- Product catalog (public)
- Cart (client-side)
- User authentication (JWT)
- Admin dashboard (simple HTML)
- Orders with basic checkout (no real payments; simulates)
- Email order notifications via Nodemailer (configure SMTP)

## Tech
- Frontend: HTML, CSS, JavaScript (Fetch API)
- Backend: Node.js, Express, mysql2, bcrypt, jsonwebtoken, nodemailer
- Database: MySQL (schema provided)

## Setup (local)
1. Install Node.js (v16+).
2. Create a MySQL database and user. Run `schema.sql` to create tables and seed sample data.
3. Copy `.env.example` to `.env` and set:
   - DB_HOST, DB_USER, DB_PASSWORD, DB_NAME
   - JWT_SECRET
   - SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FROM_EMAIL
4. Install dependencies:
   ```
   npm install
   ```
5. Start server:
   ```
   npm run dev
   ```
6. Open frontend at `http://localhost:3000/public/index.html`. Admin at `/public/admin.html`.

## Notes
- This is a scaffold for demonstration and learning. For production, add input validation, HTTPS, rate limiting, CSRF protection, and secure session handling.
