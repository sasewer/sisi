# Cloudflare Deployment Guide

This guide covers deploying the Public Holidays & Working Days API backend to Cloudflare Workers or Cloudflare Pages.

## Prerequisites

- Cloudflare account
- Wrangler CLI installed: `npm install -g wrangler`
- PostgreSQL database (Neon, Supabase, or similar)
- Node.js 20+ installed

## Deployment Options

### Option 1: Cloudflare Workers (Recommended for API-only)

Cloudflare Workers is ideal for deploying the backend API as a serverless function.

#### Step 1: Install Wrangler

```bash
npm install -g wrangler
wrangler login
```

#### Step 2: Create wrangler.toml

Create a `wrangler.toml` file in your project root:

```toml
name = "holidays-api"
main = "dist/index.js"
compatibility_date = "2024-10-01"
node_compat = true

[build]
command = "npm run build"

[env.production]
vars = { NODE_ENV = "production" }

# Add your environment variables as secrets
# DATABASE_URL, WEBHOOK_SECRET_KEY, etc.
```

#### Step 3: Set Environment Variables

```bash
# Set production secrets
wrangler secret put DATABASE_URL
# Paste your database URL when prompted

wrangler secret put WEBHOOK_SECRET_KEY
# Generate with: openssl rand -hex 32
# Paste the generated key when prompted

# Optional: Set allowed origins for CORS
wrangler secret put ALLOWED_ORIGINS
# Paste: https://yourdomain.com,https://api.yourdomain.com
```

#### Step 4: Update Build Configuration

Ensure your `package.json` has the correct build script:

```json
{
  "scripts": {
    "build": "esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist"
  }
}
```

#### Step 5: Deploy

```bash
npm run build
wrangler deploy
```

### Option 2: Cloudflare Pages (Full-stack with frontend)

If you want to deploy both frontend and backend together:

#### Step 1: Update Build Configuration

```bash
# Build frontend and backend
npm run build
```

#### Step 2: Create Pages Project

```bash
wrangler pages create holidays-api
```

#### Step 3: Configure Environment Variables

In Cloudflare dashboard:
1. Go to Workers & Pages > Your project > Settings > Environment variables
2. Add the following variables:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `WEBHOOK_SECRET_KEY`: Generate with `openssl rand -hex 32`
   - `NODE_ENV`: `production`
   - `ALLOWED_ORIGINS`: Comma-separated list of allowed origins
   - `PORT`: `5000` (or your preferred port)

#### Step 4: Deploy

```bash
wrangler pages deploy ./dist
```

## Required Environment Variables

### Critical Variables (Must be set)

```bash
# Database connection
DATABASE_URL=postgresql://user:password@host:port/database

# Webhook encryption key (at least 32 characters)
WEBHOOK_SECRET_KEY=$(openssl rand -hex 32)

# Environment
NODE_ENV=production
```

### Optional Variables

```bash
# CORS configuration
ALLOWED_ORIGINS=https://yourdomain.com,https://api.yourdomain.com

# Server port (default: 5000)
PORT=5000
```

## Database Setup

### Using Neon (Recommended)

1. Create a Neon account: https://neon.tech
2. Create a new project and database
3. Copy the connection string
4. Set as `DATABASE_URL` environment variable

### Using Supabase

1. Create a Supabase account: https://supabase.com
2. Create a new project
3. Get the connection string from Settings > Database
4. Set as `DATABASE_URL` environment variable

### Run Migrations

After setting up the database:

```bash
# Push schema to database
npm run db:push

# Populate with data
tsx server/scripts/quickPopulate.ts
tsx server/scripts/addTranslations.ts
tsx server/scripts/populateStockExchangeData.ts
tsx server/scripts/populateSchoolHolidayData.ts
```

## Security Considerations

### 1. Generate Secure Keys

```bash
# Generate WEBHOOK_SECRET_KEY
openssl rand -hex 32
```

### 2. Set CORS Properly

In production, set `ALLOWED_ORIGINS` to specific domains:

```bash
ALLOWED_ORIGINS=https://yourdomain.com,https://app.yourdomain.com
```

### 3. Enable Rate Limiting

The API has built-in rate limiting. Configure in `server/index.ts`:

```typescript
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // Limit each IP to 200 requests per window
});
```

### 4. API Key Authentication

All endpoints (except `/api/health` and `/api/sandbox/*`) require API key authentication via:
- Header: `X-API-Key: your-api-key`
- Or: `Authorization: Bearer your-api-key`

## Testing Deployment

### 1. Health Check

```bash
curl https://your-worker-url.workers.dev/api/health
# Expected: {"status":"ok","timestamp":"..."}
```

### 2. Sandbox Endpoint (No auth required)

```bash
curl https://your-worker-url.workers.dev/api/sandbox/holidays
# Expected: Sample holiday data
```

### 3. Create Test User and API Key

```bash
curl -X POST https://your-worker-url.workers.dev/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "securepassword123"
  }'
```

### 4. Test Authenticated Endpoint

```bash
curl https://your-worker-url.workers.dev/api/holidays?country=US&year=2024 \
  -H "X-API-Key: your-api-key"
```

## Monitoring & Logs

### View Logs

```bash
wrangler tail
```

### Metrics

Access metrics in Cloudflare dashboard:
- Workers & Pages > Your project > Metrics
- View requests, errors, CPU time, etc.

## Troubleshooting

### Database Connection Issues

1. Verify `DATABASE_URL` is set correctly
2. Check database is accessible from Cloudflare Workers
3. Ensure database accepts connections from Cloudflare IPs
4. For Neon, enable "Connection Pooling" in settings

### CORS Errors

1. Set `ALLOWED_ORIGINS` environment variable
2. Ensure it includes your frontend domain
3. Check CORS middleware in `server/index.ts`

### Rate Limiting Issues

1. Adjust rate limits in `server/index.ts`
2. Use API key authentication to get higher limits
3. Implement caching on client side

### Build Failures

1. Ensure Node.js 20+ is used
2. Run `npm install` to update dependencies
3. Check `esbuild` configuration in `package.json`
4. Verify all TypeScript files compile: `npm run check`

## Custom Domain

### Add Custom Domain to Cloudflare Workers

1. Go to Workers & Pages > Your project > Settings > Domains & Routes
2. Click "Add Custom Domain"
3. Enter your domain (e.g., `api.yourdomain.com`)
4. Add DNS record as instructed
5. Wait for SSL certificate to be issued

## Scaling Considerations

### Database Connection Pooling

For high traffic, enable connection pooling:

```typescript
// server/db.ts
export const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL,
  max: 10, // Maximum pool size
});
```

### Caching Strategy

Implement edge caching for static data:

```typescript
// In route handlers
res.set('Cache-Control', 'public, max-age=3600'); // Cache for 1 hour
```

### Rate Limit Tiers

Implement different rate limits based on subscription:

```typescript
// server/routes.ts
const getRateLimitForPlan = (plan: string) => {
  switch (plan) {
    case 'free': return 100;
    case 'pro': return 1000;
    case 'enterprise': return 10000;
    default: return 100;
  }
};
```

## Cost Optimization

### Cloudflare Workers Pricing

- Free tier: 100,000 requests/day
- Paid: $5/month for 10M requests
- Additional: $0.50 per million requests

### Database Costs

- **Neon Free**: 0.5 GB storage, 1 GB data transfer/month
- **Neon Pro**: $19/month for 10 GB storage, 50 GB transfer
- **Supabase Free**: 500 MB database, 1 GB bandwidth
- **Supabase Pro**: $25/month for 8 GB database, 50 GB bandwidth

## Support

For issues or questions:
- Documentation: `/DEVELOPER_GUIDE.md`
- API Reference: `/openapi.yaml`
- GitHub Issues: [Your repository]

## Important Notes

### Cloudflare Workers Compatibility

**Status**: Express.js + PostgreSQL compatibility with Cloudflare Workers `nodejs_compat` is not yet verified in this deployment. While the configuration is in place, we recommend:

1. **Test deployment first**: Deploy to a test Worker and verify all endpoints work
2. **Database compatibility**: Confirm @neondatabase/serverless works under Workers runtime
3. **Alternative**: Consider Cloudflare Pages with Workers if compatibility issues arise

### Year Range Maintenance

**⚠️ Important**: Current holiday data covers **2024-2025 only**. The system will:
- Log warnings (not crash) if queried for years outside this range
- Require data updates before January 2026 to serve current year data

**Action Required Before 2026**:
```bash
# Update supportedYears in server/index.ts to include 2026
# Then run population scripts:
tsx server/scripts/quickPopulate.ts
tsx server/scripts/addTranslations.ts
```

## Checklist

Before deploying to production:

- [ ] Database is provisioned and accessible
- [ ] `DATABASE_URL` is set as secret
- [ ] `WEBHOOK_SECRET_KEY` is generated and set (32+ characters)
- [ ] `NODE_ENV=production` is set
- [ ] `ALLOWED_ORIGINS` is configured for your domains
- [ ] Database schema is pushed: `npm run db:push`
- [ ] Holiday data is populated for required years
- [ ] Translations are added
- [ ] Stock exchange data is populated
- [ ] School holiday data is populated
- [ ] **Test Workers compatibility** - Deploy to test Worker first
- [ ] Health check endpoint returns OK
- [ ] API key authentication is working
- [ ] Rate limiting is configured
- [ ] CORS is properly configured
- [ ] Logs are accessible via `wrangler tail`
- [ ] Custom domain is configured (optional)
- [ ] Monitoring is set up in Cloudflare dashboard
- [ ] **Year range maintenance** - Plan for 2026+ data updates

## Next Steps

After successful deployment:

1. **API Documentation**: Share OpenAPI spec with users
2. **Client SDKs**: Generate client libraries for popular languages
3. **Monitoring**: Set up alerts for errors and downtime
4. **Caching**: Implement CDN caching for improved performance
5. **Backups**: Schedule regular database backups
6. **Updates**: Plan for rolling updates with zero downtime
