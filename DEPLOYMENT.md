# 🚀 Deployment Guide

## Deployment Architecture

```
┌─────────────────────────────────────────────┐
│  Frontend (React + Vite)                    │
│  ↓ Deploy to: Vercel                        │
│  URL: https://your-app.vercel.app           │
└─────────────────────────────────────────────┘
              ↓ API Calls
┌─────────────────────────────────────────────┐
│  Backend (Express API)                      │
│  ↓ Deploy to: Railway / Render / Fly.io     │
│  URL: https://your-api.railway.app          │
└─────────────────────────────────────────────┘
              ↓ Database
┌─────────────────────────────────────────────┐
│  Database (MySQL)                           │
│  ↓ Host on: PlanetScale / Railway          │
│  Connection String                          │
└─────────────────────────────────────────────┘
```

---

## Option 1: Frontend on Vercel + Backend on Railway (Recommended)

### ✅ Why This Approach?
- **Vercel**: Perfect for static frontend (React/Vite)
- **Railway**: Supports Express + MySQL out of the box
- **Easy setup**: Both have free tiers
- **Professional**: Production-ready setup

### 📦 Step 1: Deploy Backend to Railway

#### 1.1 Create Railway Account
- Go to: https://railway.app
- Sign up with GitHub

#### 1.2 Create New Project
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize in backend directory
cd apps/backend
railway init
```

#### 1.3 Add MySQL Database
In Railway dashboard:
- Click "New" → "Database" → "MySQL"
- Copy the DATABASE_URL

#### 1.4 Set Environment Variables
In Railway dashboard → Variables:
```env
NODE_ENV=production
PORT=3000
DATABASE_URL=mysql://user:pass@host:3306/dbname
JWT_ACCESS_SECRET=your-secret-here
JWT_REFRESH_SECRET=your-refresh-secret-here
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
JWT_ISSUER=multi-tenant-saas-api
JWT_AUDIENCE=multi-tenant-saas-client
SUPER_ADMIN_EMAIL=superadmin@example.com
SUPER_ADMIN_PASSWORD=change-this
CORS_ORIGIN=https://your-frontend.vercel.app
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=5
LOG_LEVEL=info
```

#### 1.5 Add Railway Config
Create `apps/backend/railway.json`:
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm run start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

Add start script to `apps/backend/package.json`:
```json
{
  "scripts": {
    "start": "node dist/server.js",
    "build": "tsc",
    "dev": "tsx watch src/server.ts",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate deploy",
    "postinstall": "prisma generate"
  }
}
```

#### 1.6 Deploy
```bash
railway up
```

Your backend will be live at: `https://your-app.railway.app`

---

### 🎨 Step 2: Deploy Frontend to Vercel

#### 2.1 Create Vercel Account
- Go to: https://vercel.com
- Sign up with GitHub

#### 2.2 Prepare Frontend
Update `apps/frontend/.env.production`:
```env
VITE_API_BASE_URL=https://your-backend.railway.app
```

#### 2.3 Create `vercel.json`
Create `apps/frontend/vercel.json`:
```json
{
  "buildCommand": "cd ../.. && pnpm install && pnpm build:frontend",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

#### 2.4 Deploy via CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy from frontend directory
cd apps/frontend
vercel --prod
```

#### 2.5 Or Deploy via GitHub
1. Push code to GitHub
2. Import repository in Vercel
3. Set Root Directory: `apps/frontend`
4. Framework: Vite
5. Build Command: `cd ../.. && pnpm install && pnpm build:frontend`
6. Output Directory: `dist`
7. Environment Variables:
   - `VITE_API_BASE_URL` = Your Railway backend URL

---

## Option 2: Everything on Railway

### Pros:
- Single platform
- MySQL included
- Simple deployment

### Steps:

#### 1. Create Railway Project
```bash
railway init
```

#### 2. Add MySQL
In dashboard: New → Database → MySQL

#### 3. Deploy Backend
```bash
cd apps/backend
railway up
```

#### 4. Deploy Frontend
```bash
cd apps/frontend
railway up
```

#### 5. Set Environment Variables
Both apps need proper env vars (see above)

---

## Option 3: Everything on Render

### Pros:
- Free tier available
- Simple setup
- Good for monorepos

### Steps:

#### 1. Create `render.yaml`
```yaml
services:
  # Backend
  - type: web
    name: backend
    env: node
    buildCommand: cd apps/backend && npm install && npm run build
    startCommand: cd apps/backend && npm start
    envVars:
      - key: NODE_ENV
        value: production
      - key: DATABASE_URL
        fromDatabase:
          name: multi-tenant-db
          property: connectionString

  # Frontend
  - type: web
    name: frontend
    env: static
    buildCommand: cd apps/frontend && npm install && npm run build
    staticPublishPath: apps/frontend/dist
    routes:
      - type: rewrite
        source: /*
        destination: /index.html

databases:
  - name: multi-tenant-db
    plan: starter
```

#### 2. Push to GitHub and Connect

---

## Option 4: Vercel Serverless (Advanced)

If you really want everything on Vercel:

### Create `vercel.json` in root:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "apps/backend/src/server.ts",
      "use": "@vercel/node"
    },
    {
      "src": "apps/frontend/package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "apps/backend/src/server.ts"
    },
    {
      "src": "/(.*)",
      "dest": "apps/frontend/dist/$1"
    }
  ]
}
```

**⚠️ Challenges:**
- Express needs adaptation for serverless
- Cold starts
- Stateless (no long-running connections)
- Database must be external (PlanetScale recommended)

---

## Database Options

### 1. PlanetScale (MySQL - Recommended)
```bash
# Install CLI
brew install planetscale/tap/pscale

# Create database
pscale database create multi-tenant-saas

# Get connection string
pscale connect multi-tenant-saas main
```
**Free Tier:** Yes (5GB storage)

### 2. Railway MySQL
- Built-in with Railway
- Automatic backups
- Easy setup
**Free Tier:** $5 credit/month

### 3. Vercel Postgres
```bash
# Install
npm install @vercel/postgres

# Update Prisma
# Change provider to postgresql
```
**Free Tier:** 256MB

### 4. Supabase (PostgreSQL)
- Free tier: 500MB
- Good dashboard
- Need to change Prisma schema to PostgreSQL

---

## Recommended Setup (Best for This Project)

```
Frontend:  Vercel           (Free)
Backend:   Railway          (Free $5/month credit)
Database:  Railway MySQL    (Included)
```

### Why?
✅ Easiest setup
✅ No code changes needed
✅ MySQL support (no migration)
✅ Both have free tiers
✅ Professional deployment
✅ Auto-scaling

---

## Environment Variables Checklist

### Backend (.env)
```
✓ NODE_ENV
✓ PORT
✓ DATABASE_URL
✓ JWT_ACCESS_SECRET
✓ JWT_REFRESH_SECRET
✓ JWT_ACCESS_EXPIRES_IN
✓ JWT_REFRESH_EXPIRES_IN
✓ JWT_ISSUER
✓ JWT_AUDIENCE
✓ SUPER_ADMIN_EMAIL
✓ SUPER_ADMIN_PASSWORD
✓ CORS_ORIGIN (frontend URL!)
✓ RATE_LIMIT_WINDOW_MS
✓ RATE_LIMIT_MAX_REQUESTS
✓ LOG_LEVEL
```

### Frontend (.env)
```
✓ VITE_API_BASE_URL (backend URL!)
```

---

## Post-Deployment Steps

### 1. Run Migrations
```bash
# Railway
railway run npx prisma migrate deploy

# Or via Railway CLI
railway connect
npx prisma migrate deploy
```

### 2. Seed Database
```bash
railway run npx prisma db seed
```

### 3. Test API
```bash
curl https://your-backend.railway.app/health
```

### 4. Test Frontend
```
https://your-frontend.vercel.app
```

---

## Monitoring & Logs

### Railway
```bash
# View logs
railway logs

# Connect to database
railway connect
```

### Vercel
- Dashboard → Logs
- Real-time function logs
- Analytics

---

## Cost Estimation

### Free Tier (Both Platforms)
```
Vercel:   ✓ Unlimited sites
          ✓ 100GB bandwidth/month
          ✓ Automatic SSL

Railway:  ✓ $5 credit/month
          ✓ Enough for small projects
          ✓ MySQL included
```

### Paid (if needed)
```
Vercel Pro:    $20/month
Railway Pro:   $10/month + usage
PlanetScale:   $29/month (after free tier)
```

---

## Security Checklist

Before deploying:

- [ ] Change all JWT secrets
- [ ] Update SUPER_ADMIN_PASSWORD
- [ ] Set proper CORS_ORIGIN
- [ ] Enable SSL (automatic on both platforms)
- [ ] Set strong database password
- [ ] Review rate limiting settings
- [ ] Enable logging
- [ ] Set up monitoring
- [ ] Backup database regularly

---

## Troubleshooting

### Backend not starting
- Check logs: `railway logs`
- Verify DATABASE_URL format
- Check Node version (should be 18+)

### Frontend not connecting to Backend
- Verify VITE_API_BASE_URL in frontend
- Check CORS_ORIGIN in backend
- Test backend health endpoint

### Database connection failed
- Check DATABASE_URL format
- Verify database is running
- Check IP whitelist (if applicable)

### Prisma errors
- Run: `npx prisma generate`
- Check Prisma version compatibility

---

## Alternative: Docker Deployment

If you prefer Docker (DigitalOcean, AWS, etc.):

```dockerfile
# See DOCKER.md for complete setup
```

---

## Questions?

- Railway Docs: https://docs.railway.app
- Vercel Docs: https://vercel.com/docs
- PlanetScale Docs: https://planetscale.com/docs

---

**Last Updated:** 2026-11-27
