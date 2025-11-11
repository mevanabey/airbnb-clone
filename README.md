# Otto Properties 🏠

**"The Tesla of Real Estate"**

Otto Properties is an AI-powered real estate platform that combines cutting-edge artificial intelligence, blockchain transparency, and comprehensive property services to revolutionize how people buy, sell, rent, and invest in real estate.

## 🚀 Project Overview

This MVP demonstrates the core vision of Otto Properties:
- **Reya**: Your personal AI real estate agent available 24/7
- **Blockchain-Ready**: Built with future blockchain integration in mind
- **Comprehensive Platform**: Buy, Sell, Rent, and Invest all in one place
- **Modern Stack**: Built with Next.js 16, TypeScript, MongoDB, and Prisma

Originally based on an Airbnb clone, this project has been transformed into a real estate platform MVP for the Otto Properties pitch deck and investor presentation.

## ✨ Features

### Current MVP Features
- 🤖 **Reya AI Chat Interface** - Interactive AI assistant (demo version with placeholder responses)
- 🏡 **Property Listings** - Browse real estate by category (Single Family, Condo, Townhouse, etc.)
- 🔐 **User Authentication** - Secure login via Google, GitHub, or email/password
- ❤️ **Favorites** - Save properties to your wishlist
- 🗺️ **Interactive Maps** - Leaflet-powered location visualization
- 📱 **Responsive Design** - Optimized for all devices
- 🎨 **Modern UI** - Gradient designs with sky blue and purple branding

### Data Model Enhancements
- **Real Estate Fields**: Square footage, lot size, year built, parking spaces, HOA fees, property tax
- **Transaction Types**: Buy, Sell, Rent, Invest
- **Investment Features**: Fractional ownership support (shares, price per share, expected returns)
- **Property Status**: Active, Pending, Sold, Rented
- **Enhanced Location**: Address, city, state, zip code, coordinates

### Upcoming Features (Phase 2)
- 🔗 Full blockchain integration for transparent transactions
- 💰 Fractional ownership investment platform
- 📊 Market analytics and property valuation tools
- 📝 Smart contracts for escrow and closing
- 🏦 Mortgage calculator and financing options
- 📧 Lead management and CRM features

## 🛠️ Tech Stack

**Frontend:**
- Next.js 16.0.1 (App Router)
- React 19.2.0
- TypeScript 5.9.3
- Tailwind CSS 4.1.17
- Framer Motion (animations)
- React Hook Form + Zod (forms & validation)

**Backend:**
- Next.js API Routes
- Prisma ORM 6.19.0
- MongoDB (Database)
- NextAuth.js 4.24.13 (Authentication)

**Additional:**
- Leaflet (Maps)
- EdgeStore (Image uploads)
- React Hot Toast (Notifications)
- TanStack React Query (State management)

## Prerequisites

Make sure you have the following software installed on your system:

- git If you want to clone the project from GitHub and work with it locally, you will need to have Git installed on your system. You can download and install Git from the official website (https://git-scm.com/).

- Node.js Application requires Node.js to be installed on your system in order to run. You can download and install the latest version of Node.js from the official website (https://nodejs.org/).

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd airbnb-clone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**

   Create a `.env` file in the root directory with the following variables:

   ```env
   # Database
   DATABASE_URL=<your-mongodb-uri>

   # NextAuth
   NEXTAUTH_SECRET=<your-nextauth-secret>
   NEXTAUTH_URL=http://localhost:3000

   # OAuth Providers
   GITHUB_CLIENT_ID=<your-github-client-id>
   GITHUB_CLIENT_SECRET=<your-github-client-secret>
   GOOGLE_CLIENT_ID=<your-google-client-id>
   GOOGLE_CLIENT_SECRET=<your-google-client-secret>

   # Image Upload
   EDGE_STORE_ACCESS_KEY=<your-edge-store-access-key>
   EDGE_STORE_SECRET_KEY=<your-edge-store-secret-key>
   ```

4. **Initialize the database:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

6. **Open your browser:**

   Navigate to `http://localhost:3000` to see Otto Properties in action!

## 🎯 Usage

### For Users:
- **Browse Properties**: Explore listings filtered by property type (Single Family, Condo, etc.)
- **Chat with Reya**: Click the chat bubble in the bottom-right to interact with the AI agent
- **Save Favorites**: Heart icon on properties to add to your favorites
- **View Details**: Click any property card to see full details, location, and amenities
- **Create Account**: Sign up to list properties or save favorites

### For Developers:
- **Property Categories**: Edit `/utils/constants.ts` to modify property types
- **Reya Responses**: Update `/components/ReyaChat.tsx` to customize AI responses
- **Branding Colors**: Modify `/app/globals.css` CSS variables for color scheme
- **Data Model**: Edit `/prisma/schema.prisma` and run `npx prisma db push` to update database

## 📁 Project Structure

```
otto-properties/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page with hero and listings
│   ├── layout.tsx         # Root layout with Reya chat
│   ├── investments/       # Fractional ownership page
│   ├── properties/        # User's listed properties
│   ├── favorites/         # User's saved properties
│   └── api/              # API routes (auth, uploads)
├── components/            # React components
│   ├── ReyaChat.tsx      # AI chat interface
│   ├── ListingCard.tsx   # Property card component
│   ├── navbar/           # Navigation components
│   └── modals/           # Modal dialogs
├── prisma/               # Database schema
│   └── schema.prisma     # Prisma models
├── services/             # Server-side business logic
├── utils/                # Utility functions & constants
└── public/               # Static assets
```

## 🎨 Design System

Otto Properties uses a modern, professional color palette:

- **Primary**: Sky Blue (`#0ea5e9`) - Trust, Innovation
- **Secondary**: Purple (`#8b5cf6`) - Premium, AI-Powered
- **Accent**: Emerald Green (`#10b981`) - Investment, Growth
- **Gradients**: Used extensively for modern, tech-forward feel

## 🚀 Deployment

This project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

For production, ensure you:
- Set up MongoDB Atlas for database
- Configure OAuth redirect URIs
- Add production domain to EdgeStore
- Set `NEXTAUTH_URL` to your production domain

## 🤝 Contributing

We welcome contributions to Otto Properties! Whether it's:

- 🐛 Bug fixes
- ✨ New features
- 📝 Documentation improvements
- 🎨 UI/UX enhancements

**How to contribute:**
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of the Otto Properties MVP and pitch deck demonstration.

## 🙏 Acknowledgments

- Originally inspired by an Airbnb clone architecture
- Built with modern web technologies and best practices
- Designed to showcase the vision of AI-powered real estate

## 📞 Contact

For questions about Otto Properties or investment opportunities:
- **Website**: [Coming Soon]
- **Email**: [Your Email]
- **Pitch Deck**: See investor presentation for detailed business plan

---

**Otto Properties** - *The Tesla of Real Estate*

*Transforming real estate through AI, blockchain, and innovation.* 🚀
