# Solana Runner Scanner

An AI-powered web application that scans the Solana market for meme coins with strong runner potential based on narrative, community, metrics, distribution, and virality factors.

## Features

- **Real-time Token Scanning**: Fetches Solana tokens from Dexscreener API
- **AI-Powered Scoring**: Evaluates tokens based on 5 key criteria:
  1. Narrative & Theme Fit (30% weight)
  2. Organic CT Vibe & Community Energy (25% weight)
  3. Metrics & Technical Health (25% weight)
  4. Fair-ish Launch & Distribution (15% weight)
  5. Virality & Spam Potential (5% weight)
- **Filtering**: Filter by minimum score, market cap, and liquidity
- **Detailed Analysis**: Each token shows score breakdown, strengths, and red flags
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Lucide React (icons)
- Dexscreener API

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment to Vercel

### Option 1: Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Vercel Dashboard

1. Push your code to GitHub/GitLab/Bitbucket
2. Import the project in Vercel dashboard
3. Vercel will automatically detect Next.js and deploy

### Environment Variables

No environment variables required for basic functionality. The app uses public Dexscreener API.

## Scoring Criteria

### 1. Narrative & Theme Fit (Most Important - 30%)
- Strong, instantly relatable or absurdly funny narrative
- Fits preferred themes (animals, absurd humor, degen lifestyle, satire)
- Has clear meme/spam potential
- Short, memorable ticker

### 2. Organic CT Vibe & Community Energy (25%)
- High transaction count indicates activity
- Recent price action with volume
- Social media presence (Twitter, Telegram)
- Active community engagement

### 3. Metrics & Technical Health (25%)
- Market cap in ideal range ($30K - $600K)
- High volume relative to MC (5x+ turnover ideal)
- Healthy liquidity ($15K+ preferred)
- Positive price action

### 4. Fair-ish Launch & Distribution (15%)
- Graduated from Pump.fun
- LP burned or locked
- Good holder distribution
- No massive dev wallet dumping

### 5. Virality & Spam Potential (5%)
- Visual meme fuel (images, clips)
- Short, memorable name
- Social platforms enable spam/raids

## API Integration

The app currently uses the Dexscreener public API. To integrate GMGN API for additional metrics, you would need to:

1. Sign up for GMGN API access
2. Add API key to environment variables
3. Update `lib/dexscreener.ts` or create `lib/gmgn.ts`
4. Modify the scoring algorithm to use additional GMGN data

## Project Structure

```
.
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── RunnerScanner.tsx
│   └── TokenCard.tsx
├── lib/
│   ├── dexscreener.ts
│   ├── scoring.ts
│   ├── types.ts
│   └── utils.ts
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── vercel.json
```

## License

MIT
