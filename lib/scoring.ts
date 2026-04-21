import { Token, TokenScore } from "./types";

export function scoreToken(token: Token): TokenScore {
  const reasoning: string[] = [];
  const redFlags: string[] = [];
  
  // 1. Narrative & Theme Fit (30% weight) - This is the most important
  let narrativeScore = 0;
  
  // Check for meme potential in name/symbol
  const memeKeywords = [
    'dog', 'cat', 'pepe', 'wojak', 'chad', 'based', 'moon', 'safe', 'bonk',
    'wif', 'doge', 'shib', 'cum', 'based', 'gigachad', 'wojak', 'pepe',
    'turbo', 'brett', 'mog', 'popcat', 'neiro', 'michi', 'boden', 'trump',
    'biden', 'musk', 'elon', 'ai', 'gpt', 'brain', 'rot', 'based', 'degens',
    'gamble', 'casino', 'slot', 'spin', 'bet', 'win', 'lucky', 'fortune'
  ];
  
  const hasMemeKeyword = memeKeywords.some(keyword => 
    token.name.toLowerCase().includes(keyword) || 
    token.symbol.toLowerCase().includes(keyword)
  );
  
  if (hasMemeKeyword) {
    narrativeScore += 40;
    reasoning.push(`Has meme-friendly keyword in name/symbol`);
  }
  
  // Check for social presence (indicates narrative)
  if (token.socials?.twitter || token.socials?.telegram) {
    narrativeScore += 30;
    reasoning.push(`Has social media presence`);
  }
  
  // Check for image/visual meme potential
  if (token.image) {
    narrativeScore += 20;
    reasoning.push(`Has visual content (meme potential)`);
  }
  
  // Check name length (shorter = more meme-friendly)
  if (token.symbol.length <= 4) {
    narrativeScore += 10;
    reasoning.push(`Short ticker (easy to remember)`);
  }
  
  narrativeScore = Math.min(narrativeScore, 100);
  
  // 2. Organic CT Vibe & Community Energy (25% weight)
  let communityScore = 0;
  
  // High transaction count indicates activity
  if (token.txns24h > 1000) {
    communityScore += 40;
    reasoning.push(`High 24h transaction count (${token.txns24h})`);
  } else if (token.txns24h > 500) {
    communityScore += 25;
    reasoning.push(`Moderate 24h transaction count (${token.txns24h})`);
  }
  
  // Recent price action with volume
  if (token.priceChange1h > 5 && token.volume24h > 50000) {
    communityScore += 30;
    reasoning.push(`Recent momentum with volume`);
  }
  
  // Social presence
  if (token.socials?.twitter && token.socials?.telegram) {
    communityScore += 30;
    reasoning.push(`Active on multiple social platforms`);
  }
  
  communityScore = Math.min(communityScore, 100);
  
  // 3. Metrics & Technical Health (25% weight)
  let metricsScore = 0;
  
  // Market cap in ideal range ($30K - $600K)
  const mcInThousands = token.marketCap / 1000;
  if (mcInThousands >= 30 && mcInThousands <= 600) {
    metricsScore += 35;
    reasoning.push(`Market cap in ideal range ($${mcInThousands.toFixed(0)}K)`);
  } else if (mcInThousands > 600 && mcInThousands <= 2000) {
    metricsScore += 20;
    reasoning.push(`Market cap acceptable ($${mcInThousands.toFixed(0)}K)`);
  } else if (mcInThousands < 30) {
    redFlags.push(`Very low market cap (high risk)`);
  }
  
  // Volume relative to MC (5x+ turnover is ideal)
  const volumeToMCRatio = token.marketCap > 0 ? token.volume24h / token.marketCap : 0;
  if (volumeToMCRatio >= 5) {
    metricsScore += 30;
    reasoning.push(`High volume turnover (${volumeToMCRatio.toFixed(1)}x)`);
  } else if (volumeToMCRatio >= 2) {
    metricsScore += 15;
    reasoning.push(`Moderate volume turnover (${volumeToMCRatio.toFixed(1)}x)`);
  }
  
  // Liquidity ($15K+ preferred)
  const liquidityInThousands = token.liquidity / 1000;
  if (liquidityInThousands >= 15) {
    metricsScore += 25;
    reasoning.push(`Healthy liquidity ($${liquidityInThousands.toFixed(0)}K)`);
  } else if (liquidityInThousands < 5) {
    redFlags.push(`Low liquidity (high slippage risk)`);
  }
  
  // Price action
  if (token.priceChange24h > 0) {
    metricsScore += 10;
    reasoning.push(`Positive 24h price action`);
  }
  
  metricsScore = Math.min(metricsScore, 100);
  
  // 4. Fair-ish Launch & Distribution (15% weight)
  let distributionScore = 0;
  
  // Check if graduated from Pump.fun (this would need API integration)
  if (token.pumpFun) {
    distributionScore += 30;
    reasoning.push(`Graduated from Pump.fun`);
  }
  
  // LP burned or locked
  if (token.lpBurned) {
    distributionScore += 40;
    reasoning.push(`LP burned/locked`);
  }
  
  // Check holder count (if available)
  if (token.holders > 0) {
    if (token.holders >= 500) {
      distributionScore += 30;
      reasoning.push(`Good holder distribution (${token.holders})`);
    } else if (token.holders < 200) {
      redFlags.push(`Low holder count (possible insider concentration)`);
    }
  }
  
  distributionScore = Math.min(distributionScore, 100);
  
  // 5. Virality & Spam Potential (5% weight)
  let viralityScore = 0;
  
  // Visual meme fuel
  if (token.image) {
    viralityScore += 40;
    reasoning.push(`Has visual content for memes`);
  }
  
  // Short, memorable name
  if (token.symbol.length <= 4 && token.name.length <= 10) {
    viralityScore += 30;
    reasoning.push(`Short, memorable name`);
  }
  
  // Social platforms enable spam
  if (token.socials?.twitter) {
    viralityScore += 30;
    reasoning.push(`Twitter enables easy spam/raids`);
  }
  
  viralityScore = Math.min(viralityScore, 100);
  
  // Calculate weighted total score
  const totalScore = (
    narrativeScore * 0.30 +
    communityScore * 0.25 +
    metricsScore * 0.25 +
    distributionScore * 0.15 +
    viralityScore * 0.05
  );
  
  // Additional red flags
  if (token.liquidity < 10000) {
    redFlags.push(`Extremely low liquidity`);
  }
  
  if (token.marketCap < 10000) {
    redFlags.push(`Extremely low market cap`);
  }
  
  if (token.priceChange24h < -50) {
    redFlags.push(`Severe recent dump (-${Math.abs(token.priceChange24h)}%)`);
  }
  
  return {
    token,
    totalScore: Math.round(totalScore),
    narrativeScore,
    communityScore,
    metricsScore,
    distributionScore,
    viralityScore,
    reasoning,
    redFlags,
  };
}

export function filterAndSortTokens(
  scoredTokens: TokenScore[],
  minScore: number = 50,
  maxMC: number = 1000000,
  minLiquidity: number = 10000
): TokenScore[] {
  return scoredTokens
    .filter(t => 
      t.totalScore >= minScore &&
      t.token.marketCap <= maxMC &&
      t.token.liquidity >= minLiquidity
    )
    .sort((a, b) => b.totalScore - a.totalScore);
}
