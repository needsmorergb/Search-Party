"use client";

import { useState, useEffect } from "react";
import { TokenScore } from "@/lib/types";
import { fetchSolanaTokens, fetchTokenByPairAddress } from "@/lib/dexscreener";
import { scoreToken, filterAndSortTokens } from "@/lib/scoring";
import { RefreshCw, TrendingUp, AlertTriangle, CheckCircle, Filter } from "lucide-react";
import TokenCard from "./TokenCard";

export default function RunnerScanner() {
  const [tokens, setTokens] = useState<TokenScore[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    minScore: 50,
    maxMC: 1000000,
    minLiquidity: 10000,
  });
  const [showFilters, setShowFilters] = useState(false);

  const scanTokens = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const rawTokens = await fetchSolanaTokens(100);
      
      if (rawTokens.length === 0) {
        setError("No tokens found from Dexscreener");
        setLoading(false);
        return;
      }

      const scoredTokens = rawTokens.map(token => scoreToken(token));
      const filteredTokens = filterAndSortTokens(
        scoredTokens,
        filters.minScore,
        filters.maxMC,
        filters.minLiquidity
      );
      
      setTokens(filteredTokens);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to scan tokens");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    scanTokens();
  }, []);

  const handleFilterChange = (key: keyof typeof filters, value: number) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    const filtered = filterAndSortTokens(
      tokens.map(t => ({ ...t, totalScore: t.totalScore })), // Re-score with new filters
      filters.minScore,
      filters.maxMC,
      filters.minLiquidity
    );
    setTokens(filtered);
    setShowFilters(false);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Solana Runner Scanner
          </h1>
          <p className="text-gray-400 text-lg">
            AI-powered meme coin detection based on narrative, community, and metrics
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-4 mb-6">
          <button
            onClick={scanTokens}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? "animate-spin" : ""}`} />
            {loading ? "Scanning..." : "Scan Tokens"}
          </button>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-lg font-semibold hover:bg-slate-700 transition-all"
          >
            <Filter className="w-5 h-5" />
            Filters
          </button>

          {tokens.length > 0 && (
            <div className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="font-semibold">{tokens.length} Runers Found</span>
            </div>
          )}
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mb-6 p-6 bg-slate-800/50 rounded-lg border border-slate-700">
            <h3 className="text-white font-semibold mb-4">Filter Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Minimum Score</label>
                <input
                  type="number"
                  value={filters.minScore}
                  onChange={(e) => handleFilterChange("minScore", parseInt(e.target.value))}
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-2">Max Market Cap ($)</label>
                <input
                  type="number"
                  value={filters.maxMC}
                  onChange={(e) => handleFilterChange("maxMC", parseInt(e.target.value))}
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-2">Min Liquidity ($)</label>
                <input
                  type="number"
                  value={filters.minLiquidity}
                  onChange={(e) => handleFilterChange("minLiquidity", parseInt(e.target.value))}
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
            <button
              onClick={applyFilters}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-all"
            >
              Apply Filters
            </button>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-700 rounded-lg flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
          </div>
        )}

        {/* Results */}
        {!loading && tokens.length === 0 && !error && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No runners found with current criteria</p>
            <p className="text-gray-500 text-sm mt-2">Try adjusting filters or scanning again</p>
          </div>
        )}

        {!loading && tokens.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tokens.map((scoredToken, index) => (
              <TokenCard key={scoredToken.token.address} scoredToken={scoredToken} rank={index + 1} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
