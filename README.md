# BandarInsight - Frontend Refactoring

## Project Structure

```
bandar-insight/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Landing page
│   │   ├── globals.css         # Global styles
│   │   ├── dashboard/
│   │   │   └── page.tsx        # Dashboard view
│   │   ├── stock/
│   │   │   └── [code]/
│   │   │       └── page.tsx    # Stock detail view
│   │   ├── watchlist/
│   │   │   └── page.tsx        # Watchlist view
│   │   └── chat/
│   │       └── page.tsx        # Chat with Pak Bandar
│   ├── components/
│   │   ├── ui/                 # Base UI components
│   │   │   ├── StockBadge.tsx
│   │   │   ├── QuickActionModal.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── features/           # Feature-specific components
│   │   │   └── landing/
│   │   │       └── LandingPage.tsx
│   │   └── layout/             # Layout components
│   │       ├── Sidebar.tsx
│   │       ├── HeaderMobile.tsx
│   │       └── NavBarMobile.tsx
│   └── lib/
│       ├── utils.ts            # Utility functions
│       └── mockData.ts         # Static mock data
├── public/                     # Static assets
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
├── postcss.config.js
├── .gitignore
├── .eslintrc.json
└── app.jsx.bak                 # Original file (backup)
```

## Installation

Due to disk I/O issues during development, you'll need to install dependencies:

```bash
cd /media/d88k/01D9C5CA3CB3C3E0/edo/bandar-insight
npm install
```

If you encounter errors, try:
- Free up disk space (currently 93% full)
- Use `npm install --force` or `npm install --legacy-peer-deps`
- Or use `yarn install` as an alternative

## Running the Project

```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

## Features Implemented

### ✅ Complete Pages
- **Landing Page** (`/`) - Hero section, features grid, pricing
- **Dashboard** (`/dashboard`) - Market mood, sector flow, unusual activity, watchlist preview
- **Stock Detail** (`/stock/[code]`) - Bandar battle visualization, AI insights, quick actions
- **Watchlist** (`/watchlist`) - All stocks in grid layout
- **Chat** (`/chat`) - AI chatbot with suggested questions

### ✅ Components Extracted
- **UI Components**: StockBadge, QuickActionModal, LoadingSpinner
- **Layout Components**: Sidebar, HeaderMobile, NavBarMobile
- **Feature Components**: LandingPage

### ✅ Enhanced Features (per PRD)
- Anti-FOMO loading delay (3 seconds with motivational message)
- Suggested questions in chat interface
- Quick action modals (Foreign Flow, Broker Check, Pattern Scan, Risk Check)
- Responsive design (mobile + desktop)

## Next Steps

1. **Install Dependencies** - Run `npm install` successfully
2. **Test All Routes** - Verify each page renders correctly
3. **Backend Integration** - Replace mock data with real Supabase queries
4. **AI Integration** - Connect chat to Vercel AI SDK + OpenRouter
5. **Deploy** - Push to Vercel for production deployment

## Notes

- All mock data preserved from original `app.jsx`
- TypeScript types added for type safety
- Tailwind CSS configured with custom animations
- Project follows Next.js 15 App Router conventions
