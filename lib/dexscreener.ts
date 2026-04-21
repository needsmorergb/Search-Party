import { DexscreenerResponse, Token } from "./types";

const DEXSCREENER_API = "https://api.dexscreener.com/latest";

// Mock data for testing when API fails
const MOCK_TOKENS: Token[] = [
  {
    address: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
    symbol: "BONK",
    name: "Bonk",
    price: 0.00002456,
    marketCap: 1500000000,
    liquidity: 25000000,
    volume24h: 150000000,
    priceChange24h: 15.5,
    priceChange1h: 2.3,
    priceChange6h: 8.7,
    holders: 650000,
    txns24h: 45000,
    pairAddress: "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr",
    dex: "raydium",
    chainId: "solana",
    socials: {
      twitter: "https://twitter.com/Bonk1bot",
      telegram: "https://t.me/bonkcoin",
    },
  },
  {
    address: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm",
    symbol: "WIF",
    name: "dogwifhat",
    price: 2.45,
    marketCap: 2450000000,
    liquidity: 35000000,
    volume24h: 180000000,
    priceChange24h: 22.3,
    priceChange1h: 5.1,
    priceChange6h: 12.4,
    holders: 120000,
    txns24h: 32000,
    pairAddress: "H6ARHf6YXhGYeQfUzQNGk6rDNnLBQKrenN712K4AQJEG",
    dex: "raydium",
    chainId: "solana",
    socials: {
      twitter: "https://twitter.com/dogwifcoin",
    },
  },
  {
    address: "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM",
    symbol: "POPCAT",
    name: "Popcat",
    price: 0.85,
    marketCap: 850000000,
    liquidity: 12000000,
    volume24h: 95000000,
    priceChange24h: 18.7,
    priceChange1h: 4.2,
    priceChange6h: 10.5,
    holders: 45000,
    txns24h: 28000,
    pairAddress: "4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R",
    dex: "raydium",
    chainId: "solana",
  },
  {
    address: "EWAH5TAkPt3vkkXq9XqR5QvYX3YqYpHkL8yZKJqYqYq",
    symbol: "MYRO",
    name: "Myro",
    price: 0.23,
    marketCap: 230000000,
    liquidity: 8000000,
    volume24h: 45000000,
    priceChange24h: 12.4,
    priceChange1h: 3.1,
    priceChange6h: 7.8,
    holders: 35000,
    txns24h: 18000,
    pairAddress: "2jQ9nCtL66QZ1QZTqYqYpHkL8yZKJqYqYq",
    dex: "raydium",
    chainId: "solana",
    socials: {
      twitter: "https://twitter.com/MyroCoin",
    },
  },
  {
    address: "58LW8zX9FjqScChbZ4fZLjNXNq7bqWQfJhBpBQJBq3q",
    symbol: "RAY",
    name: "Raydium",
    price: 1.85,
    marketCap: 185000000,
    liquidity: 15000000,
    volume24h: 35000000,
    priceChange24h: 8.2,
    priceChange1h: 1.5,
    priceChange6h: 4.3,
    holders: 28000,
    txns24h: 12000,
    pairAddress: "RAY-USDC",
    dex: "raydium",
    chainId: "solana",
    socials: {
      twitter: "https://twitter.com/RaydiumProtocol",
      website: "https://raydium.io",
    },
  },
];

export async function fetchSolanaTokens(limit: number = 100): Promise<Token[]> {
  try {
    const allTokens: Token[] = [];
    
    // Try to fetch from Dexscreener API
    try {
      const response = await fetch(
        `${DEXSCREENER_API}/dex/tokens/DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263`
      );
      
      if (response.ok) {
        const data: DexscreenerResponse = await response.json();
        
        if (data.pairs && data.pairs.length > 0) {
          const solanaPairs = data.pairs
            .filter(pair => pair.chainId === "solana")
            .map(pair => ({
              address: pair.baseToken.address,
              symbol: pair.baseToken.symbol,
              name: pair.baseToken.name,
              price: parseFloat(pair.priceUsd) || 0,
              marketCap: pair.fdv || 0,
              liquidity: pair.liquidity.usd,
              volume24h: pair.volume.h24,
              priceChange24h: pair.priceChange.h24,
              priceChange1h: pair.priceChange.h1,
              priceChange6h: pair.priceChange.h6,
              holders: 0,
              txns24h: pair.txns.h24,
              pairAddress: pair.pairAddress,
              dex: pair.dexId,
              chainId: pair.chainId,
              image: pair.info?.imageUrl,
              socials: {
                website: pair.info?.websites?.[0]?.url,
                twitter: pair.info?.socials?.find(s => s.type === "twitter")?.url,
                telegram: pair.info?.socials?.find(s => s.type === "telegram")?.url,
              },
              createdAt: pair.pairCreatedAt ? new Date(pair.pairCreatedAt).toISOString() : undefined,
            }));
          
          allTokens.push(...solanaPairs);
        }
      }
    } catch (e) {
      console.error("Dexscreener API error, using mock data:", e);
    }
    
    // If API fails or returns no data, use mock data
    if (allTokens.length === 0) {
      console.log("Using mock data for demonstration");
      return MOCK_TOKENS.slice(0, limit);
    }
    
    // Remove duplicates
    const uniqueTokens = Array.from(
      new Map(allTokens.map(token => [token.address, token])).values()
    );
    
    console.log(`Found ${uniqueTokens.length} Solana tokens`);
    return uniqueTokens.slice(0, limit);
  } catch (error) {
    console.error("Error fetching from Dexscreener, using mock data:", error);
    return MOCK_TOKENS.slice(0, limit);
  }
}

export async function fetchTokenByPairAddress(pairAddress: string): Promise<Token | null> {
  try {
    const response = await fetch(
      `${DEXSCREENER_API}/dex/pairs/${pairAddress}`
    );
    
    if (!response.ok) {
      throw new Error(`Dexscreener API error: ${response.statusText}`);
    }

    const data: DexscreenerResponse = await response.json();
    const pair = data.pairs[0];
    
    if (!pair) return null;

    return {
      address: pair.baseToken.address,
      symbol: pair.baseToken.symbol,
      name: pair.baseToken.name,
      price: parseFloat(pair.priceUsd) || 0,
      marketCap: pair.fdv || 0,
      liquidity: pair.liquidity.usd,
      volume24h: pair.volume.h24,
      priceChange24h: pair.priceChange.h24,
      priceChange1h: pair.priceChange.h1,
      priceChange6h: pair.priceChange.h6,
      holders: 0,
      txns24h: pair.txns.h24,
      pairAddress: pair.pairAddress,
      dex: pair.dexId,
      chainId: pair.chainId,
      image: pair.info?.imageUrl,
      socials: {
        website: pair.info?.websites?.[0]?.url,
        twitter: pair.info?.socials?.find(s => s.type === "twitter")?.url,
        telegram: pair.info?.socials?.find(s => s.type === "telegram")?.url,
      },
      createdAt: pair.pairCreatedAt ? new Date(pair.pairCreatedAt).toISOString() : undefined,
    };
  } catch (error) {
    console.error("Error fetching token from Dexscreener:", error);
    return null;
  }
}
