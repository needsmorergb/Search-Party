import { DexscreenerResponse, Token } from "./types";

const DEXSCREENER_API = "https://api.dexscreener.com/latest";

export async function fetchSolanaTokens(limit: number = 100): Promise<Token[]> {
  try {
    const response = await fetch(
      `${DEXSCREENER_API}/dex/search/?q=Solana&limit=${limit}`
    );
    
    if (!response.ok) {
      throw new Error(`Dexscreener API error: ${response.statusText}`);
    }

    const data: DexscreenerResponse = await response.json();
    
    return data.pairs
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
        holders: 0, // Dexscreener doesn't provide this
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
  } catch (error) {
    console.error("Error fetching from Dexscreener:", error);
    return [];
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
