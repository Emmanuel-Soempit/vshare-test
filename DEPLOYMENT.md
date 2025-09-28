# VMAP Deployment Guide

This guide will help you deploy the VMAP application to Vercel.

## 🚀 Quick Deploy to Vercel

### Option 1: Deploy with Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

### Option 2: Deploy via Vercel Dashboard

1. **Connect Repository**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure Environment Variables**:
   - Go to Project Settings → Environment Variables
   - Add the following variables:

   ```env
   DATABASE_URL=postgresql://username:password@host:port/database
   NEXTAUTH_URL=https://your-app.vercel.app
   NEXTAUTH_SECRET=your-secret-key-here
   SENDGRID_API_KEY=your-sendgrid-api-key
   SENDGRID_FROM_EMAIL=noreply@yourdomain.com
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ```

3. **Deploy**:
   - Click "Deploy"
   - Vercel will automatically build and deploy your app

## 🗄️ Database Setup

### Option 1: Vercel Postgres (Recommended)

1. **Add Vercel Postgres**:
   - Go to your Vercel project dashboard
   - Click "Storage" tab
   - Click "Create Database" → "Postgres"
   - Copy the connection string

2. **Update Environment Variables**:
   - Add `DATABASE_URL` with the connection string

3. **Run Migrations**:
   ```bash
   npx prisma migrate deploy
   ```

### Option 2: External Database

Popular options:
- **Supabase**: Free tier available
- **PlanetScale**: MySQL-compatible
- **Railway**: PostgreSQL hosting
- **Neon**: Serverless PostgreSQL

## 📧 Email Configuration

### SendGrid Setup

1. **Create SendGrid Account**:
   - Go to [sendgrid.com](https://sendgrid.com)
   - Sign up for free account

2. **Generate API Key**:
   - Go to Settings → API Keys
   - Create new API key with "Full Access"
   - Copy the key

3. **Domain Authentication** (Optional but recommended):
   - Go to Settings → Sender Authentication
   - Authenticate your domain
   - This improves email deliverability

4. **Update Environment Variables**:
   ```env
   SENDGRID_API_KEY=your-api-key-here
   SENDGRID_FROM_EMAIL=noreply@yourdomain.com
   ```

## 🔧 Post-Deployment Steps

### 1. Database Migration

After deployment, run database migrations:

```bash
# Using Vercel CLI
vercel env pull .env.local
npx prisma migrate deploy

# Or using Vercel Functions
# Create a new API route: /api/migrate
```

### 2. Test Email Functionality

1. **Create a test reminder**:
   - Go to your deployed app
   - Create a map with tasks
   - Set up email reminders

2. **Check SendGrid logs**:
   - Go to SendGrid dashboard
   - Check Activity → Email Activity
   - Verify emails are being sent

### 3. Set up Cron Jobs (Optional)

For automated email reminders, set up a cron job:

```bash
# Using Vercel Cron Jobs
# Add to vercel.json:
{
  "crons": [
    {
      "path": "/api/reminders",
      "schedule": "0 9 * * *"
    }
  ]
}
```

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Errors**:
   - Check `DATABASE_URL` format
   - Ensure database is accessible from Vercel
   - Run `npx prisma migrate deploy`

2. **Email Not Sending**:
   - Verify SendGrid API key
   - Check sender email is verified
   - Review SendGrid activity logs

3. **Build Failures**:
   - Check Node.js version (should be 18+)
   - Verify all dependencies are installed
   - Check for TypeScript errors

4. **Authentication Issues**:
   - Verify `NEXTAUTH_URL` matches your domain
   - Check `NEXTAUTH_SECRET` is set
   - Ensure email provider is configured

### Debug Commands

```bash
# Check build locally
npm run build

# Type check
npm run type-check

# Lint code
npm run lint

# Test database connection
npx prisma studio
```

## 📊 Monitoring

### Vercel Analytics

1. **Enable Analytics**:
   - Go to Project Settings → Analytics
   - Enable Web Analytics

2. **Monitor Performance**:
   - Check Core Web Vitals
   - Monitor API response times
   - Track user engagement

### Error Tracking

Consider adding error tracking:
- **Sentry**: Error monitoring
- **LogRocket**: Session replay
- **Vercel Analytics**: Built-in monitoring

## 🔒 Security Checklist

- [ ] Environment variables are secure
- [ ] Database credentials are protected
- [ ] API keys are not exposed
- [ ] HTTPS is enabled (automatic with Vercel)
- [ ] CORS is properly configured
- [ ] Rate limiting is implemented
- [ ] Input validation is in place

## 🚀 Performance Optimization

1. **Image Optimization**:
   - Use Next.js Image component
   - Optimize SVG exports

2. **Database Optimization**:
   - Add database indexes
   - Use connection pooling
   - Implement caching

3. **Bundle Optimization**:
   - Use dynamic imports
   - Optimize dependencies
   - Enable compression

## 📈 Scaling Considerations

- **Database**: Consider read replicas for high traffic
- **CDN**: Vercel provides global CDN
- **Caching**: Implement Redis for session storage
- **Monitoring**: Set up alerts for performance issues

---

Your VMAP application should now be successfully deployed! 🎉

