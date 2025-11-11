# Deployment Guide - VacationHub

## Recent Upgrades (2025)

This application has been fully upgraded to the latest technologies:

### Major Version Upgrades
- **Next.js**: 14.1.1 → 16.0.1 (Latest)
- **React**: 18 → 19.2.0 (Latest)
- **Prisma**: 5.8.0 → 6.19.0 (Latest)
- **TanStack Query**: 4.x → 5.90.7 (Latest)
- **Tailwind CSS**: 3.3.0 → 4.1.17 (Latest with CSS-based config)
- **Framer Motion**: 10.x → 12.23.24 (Latest)
- **TypeScript**: 5.3.3 → 5.9.3 (Latest)
- **Zod**: 3.x → 4.1.12 (Latest)

### Production Optimizations
- React Strict Mode enabled
- Production build optimizations
- Removed X-Powered-By header for security
- Compression enabled
- Modern font system with fallbacks

## Prerequisites

- Node.js 20+ (LTS recommended)
- MongoDB database (Atlas or self-hosted)
- npm or yarn package manager

## Environment Setup

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Fill in your environment variables in `.env`:
   - `DATABASE_URL`: MongoDB connection string
   - `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL`: Your deployment URL (or http://localhost:3000 for local)
   - OAuth credentials (GitHub, Google)
   - EdgeStore credentials for image uploads

## Local Development

```bash
# Install dependencies
npm install

# Generate Prisma client
npm run postinstall

# Run development server
npm run dev
```

Visit http://localhost:3000

## Production Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms (Railway, Render, etc.)

1. Ensure Node.js 20+ is available
2. Set all environment variables
3. Build command: `npm run build`
4. Start command: `npm start`
5. Ensure MongoDB is accessible

## Database Setup

```bash
# Push schema to database
npx prisma db push

# Open Prisma Studio (optional)
npx prisma studio
```

## Environment Variables Required

| Variable | Description | Required |
|----------|-------------|----------|
| DATABASE_URL | MongoDB connection string | Yes |
| NEXTAUTH_SECRET | Authentication secret | Yes |
| NEXTAUTH_URL | App URL | Yes |
| GITHUB_CLIENT_ID | GitHub OAuth | Yes |
| GITHUB_CLIENT_SECRET | GitHub OAuth | Yes |
| GOOGLE_CLIENT_ID | Google OAuth | Yes |
| GOOGLE_CLIENT_SECRET | Google OAuth | Yes |
| EDGE_STORE_ACCESS_KEY | Image storage | Yes |
| EDGE_STORE_SECRET_KEY | Image storage | Yes |

## OAuth Setup

### GitHub OAuth
1. Go to GitHub Settings → Developer settings → OAuth Apps
2. Create new OAuth App
3. Set callback URL: `https://yourdomain.com/api/auth/callback/github`
4. Add credentials to `.env`

### Google OAuth
1. Go to Google Cloud Console
2. Create new project and enable OAuth
3. Set callback URL: `https://yourdomain.com/api/auth/callback/google`
4. Add credentials to `.env`

## EdgeStore Setup

1. Sign up at https://edgestore.dev
2. Create new project
3. Copy API keys to `.env`

## Post-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database connection working
- [ ] OAuth providers configured
- [ ] Image upload working
- [ ] Test user registration/login
- [ ] Test property listing creation
- [ ] Test booking functionality
- [ ] Monitor for errors

## Troubleshooting

### Build Errors
- Ensure all dependencies are installed: `npm install`
- Clear Next.js cache: `rm -rf .next`
- Verify Node.js version: `node -v` (should be 20+)

### Database Errors
- Verify MongoDB connection string
- Check network access in MongoDB Atlas
- Ensure database user has proper permissions

### OAuth Errors
- Verify callback URLs match exactly
- Check OAuth credentials are correct
- Ensure NEXTAUTH_URL is set correctly

## Performance Tips

1. Enable Redis caching (optional)
2. Use CDN for static assets
3. Enable image optimization with Next.js Image component
4. Monitor with Vercel Analytics or similar

## Security Notes

- Never commit `.env` file to version control
- Use strong `NEXTAUTH_SECRET`
- Keep dependencies updated regularly
- Enable HTTPS in production
- Use environment-specific credentials

## Support

For issues or questions:
- Check the [Next.js documentation](https://nextjs.org/docs)
- Review the [Prisma documentation](https://www.prisma.io/docs)
- Open an issue on GitHub

---

Last Updated: November 2025
Version: 2.0 (Fully Upgraded)
