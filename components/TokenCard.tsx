import { TokenScore } from "@/lib/types";
import { ExternalLink, Twitter, MessageCircle, Globe, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";

interface TokenCardProps {
  scoredToken: TokenScore;
  rank: number;
}

export default function TokenCard({ scoredToken, rank }: TokenCardProps) {
  const { token, totalScore, narrativeScore, communityScore, metricsScore, distributionScore, viralityScore, reasoning, redFlags } = scoredToken;

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(0)}K`;
    return `$${num.toFixed(2)}`;
  };

  const formatPercent = (num: number) => {
    return `${num >= 0 ? '+' : ''}${num.toFixed(2)}%`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-400";
    if (score >= 60) return "text-yellow-400";
    if (score >= 40) return "text-orange-400";
    return "text-red-400";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-green-400/20";
    if (score >= 60) return "bg-yellow-400/20";
    if (score >= 40) return "bg-orange-400/20";
    return "bg-red-400/20";
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all">
      {/* Header */}
      <div className="p-4 border-b border-slate-800">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
              {token.symbol.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-white font-bold text-lg">{token.symbol}</h3>
                <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full">#{rank}</span>
              </div>
              <p className="text-gray-400 text-sm">{token.name}</p>
            </div>
          </div>
          <div className={`text-right`}>
            <div className={`text-2xl font-bold ${getScoreColor(totalScore)}`}>{totalScore}</div>
            <div className="text-xs text-gray-500">Total Score</div>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-white font-semibold">{formatNumber(token.price)}</span>
            <span className={`ml-2 text-sm ${token.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {formatPercent(token.priceChange24h)}
            </span>
          </div>
          <a
            href={`https://dexscreener.com/solana/${token.pairAddress}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-purple-400 hover:text-purple-300 text-sm"
          >
            <ExternalLink className="w-4 h-4" />
            DexScreener
          </a>
        </div>
      </div>

      {/* Metrics */}
      <div className="p-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <div className="text-gray-500">Market Cap</div>
          <div className="text-white font-semibold">{formatNumber(token.marketCap)}</div>
        </div>
        <div>
          <div className="text-gray-500">Liquidity</div>
          <div className="text-white font-semibold">{formatNumber(token.liquidity)}</div>
        </div>
        <div>
          <div className="text-gray-500">24h Volume</div>
          <div className="text-white font-semibold">{formatNumber(token.volume24h)}</div>
        </div>
        <div>
          <div className="text-gray-500">24h Txns</div>
          <div className="text-white font-semibold">{token.txns24h.toLocaleString()}</div>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="px-4 pb-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Narrative</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500" style={{ width: `${narrativeScore}%` }}></div>
            </div>
            <span className={`font-semibold ${getScoreColor(narrativeScore)}`}>{narrativeScore}</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Community</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500" style={{ width: `${communityScore}%` }}></div>
            </div>
            <span className={`font-semibold ${getScoreColor(communityScore)}`}>{communityScore}</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Metrics</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-green-500" style={{ width: `${metricsScore}%` }}></div>
            </div>
            <span className={`font-semibold ${getScoreColor(metricsScore)}`}>{metricsScore}</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Distribution</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-500" style={{ width: `${distributionScore}%` }}></div>
            </div>
            <span className={`font-semibold ${getScoreColor(distributionScore)}`}>{distributionScore}</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Virality</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-pink-500" style={{ width: `${viralityScore}%` }}></div>
            </div>
            <span className={`font-semibold ${getScoreColor(viralityScore)}`}>{viralityScore}</span>
          </div>
        </div>
      </div>

      {/* Reasoning */}
      {reasoning.length > 0 && (
        <div className="px-4 pb-3">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="text-gray-400 text-sm font-semibold">Strengths</span>
          </div>
          <ul className="space-y-1">
            {reasoning.slice(0, 3).map((reason, idx) => (
              <li key={idx} className="text-gray-300 text-xs pl-6">• {reason}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Red Flags */}
      {redFlags.length > 0 && (
        <div className="px-4 pb-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-gray-400 text-sm font-semibold">Red Flags</span>
          </div>
          <ul className="space-y-1">
            {redFlags.slice(0, 2).map((flag, idx) => (
              <li key={idx} className="text-red-300 text-xs pl-6">• {flag}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Social Links */}
      {token.socials && (token.socials.twitter || token.socials.telegram || token.socials.website) && (
        <div className="px-4 py-3 border-t border-slate-800 flex gap-3">
          {token.socials.twitter && (
            <a
              href={token.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
          )}
          {token.socials.telegram && (
            <a
              href={token.socials.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          )}
          {token.socials.website && (
            <a
              href={token.socials.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-colors"
            >
              <Globe className="w-5 h-5" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}
