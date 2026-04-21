export interface Token {
  address: string;
  symbol: string;
  name: string;
  price: number;
  marketCap: number;
  liquidity: number;
  volume24h: number;
  priceChange24h: number;
  priceChange1h: number;
  priceChange6h: number;
  holders: number;
  txns24h: number;
  pairAddress: string;
  dex: string;
  chainId: string;
  image?: string;
  description?: string;
  socials?: {
    twitter?: string;
    telegram?: string;
    website?: string;
  };
  createdAt?: string;
  pumpFun?: boolean;
  lpBurned?: boolean;
  topHolderDistribution?: string;
}

export interface TokenScore {
  token: Token;
  totalScore: number;
  narrativeScore: number;
  communityScore: number;
  metricsScore: number;
  distributionScore: number;
  viralityScore: number;
  reasoning: string[];
  redFlags: string[];
}

export interface DexscreenerResponse {
  pairs: Array<{
    chainId: string;
    dexId: string;
    url: string;
    pairAddress: string;
    baseToken: {
      address: string;
      name: string;
      symbol: string;
    };
    quoteToken: {
      symbol: string;
    };
    priceNative: string;
    priceUsd: string;
    txns: {
      m5: number;
      h1: number;
      h6: number;
      h24: number;
    };
    volume: {
      h24: number;
      h6: number;
      h1: number;
      m5: number;
    };
    priceChange: {
      m5: number;
      h1: number;
      h6: number;
      h24: number;
    };
    liquidity: {
      usd: number;
      base: number;
      quote: number;
    };
    fdv: number;
    pairCreatedAt: number;
    info?: {
      imageUrl?: string;
      websites?: Array<{ label: string; url: string }>;
      socials?: Array<{ type: string; url: string }>;
    };
  }>;
}

export interface GMGNResponse {
  data: Array<{
    address: string;
    symbol: string;
    name: string;
    price: number;
    market_cap: number;
    liquidity: number;
    volume_24h: number;
    price_change_24h: number;
    holders: number;
    transactions_24h: number;
    created_at: string;
    pump_fun: boolean;
    lp_burned: boolean;
    top_holder_distribution: string;
    socials: {
      twitter?: string;
      telegram?: string;
      website?: string;
    };
  }>;
}
