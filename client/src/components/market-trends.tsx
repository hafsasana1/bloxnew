import { useQuery } from "@tanstack/react-query";
import { TrendingUp, TrendingDown, BarChart3, Users, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatValue } from "@/lib/trading-utils";
import type { Fruit } from "@shared/schema";

interface MarketTrendsData {
  gainers: Fruit[];
  losers: Fruit[];
  stats: {
    totalFruits: number;
    marketActivity: number;
    activeTraders: number;
    hottestFruit: string;
  };
}

export default function MarketTrends() {
  const { data: trendsData, isLoading } = useQuery<MarketTrendsData>({
    queryKey: ["/api/market-trends"],
  });

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "mythical": return "bg-gaming-gold";
      case "legendary": return "bg-gaming-purple";
      case "rare": return "bg-gaming-blue";
      case "uncommon": return "bg-gaming-success";
      default: return "bg-gray-500";
    }
  };

  const formatPercentage = (percentage: string) => {
    const num = parseFloat(percentage);
    return `${num > 0 ? '+' : ''}${num.toFixed(1)}%`;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12" data-testid="trends-loading">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gaming-blue"></div>
      </div>
    );
  }

  if (!trendsData) {
    return (
      <div className="text-center py-12" data-testid="trends-error">
        <BarChart3 className="mx-auto mb-4 text-gray-400" size={48} />
        <h4 className="text-xl font-bold mb-2">No Trends Data</h4>
        <p className="text-gray-400">Unable to load market trends at this time</p>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-8" data-testid="trends-header">
        <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-gaming-blue to-gaming-gold bg-clip-text text-transparent">
          Market Trends & Insights
        </h3>
        <p className="text-gray-400">Stay ahead of the trading market with real-time insights and predictions</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Top Gainers */}
        <div className="glass-morphism rounded-xl p-6" data-testid="top-gainers">
          <h4 className="text-xl font-bold mb-6 flex items-center">
            <TrendingUp className="text-gaming-success mr-3" />
            Top Gainers (24h)
          </h4>
          <div className="space-y-4">
            {trendsData.gainers.map((fruit, index) => (
              <div key={fruit.id} className="flex items-center justify-between p-3 bg-gaming-slate/30 rounded-lg" data-testid={`gainer-${index}`}>
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${getRarityColor(fruit.rarity)} rounded-lg flex items-center justify-center`}>
                    <span className="text-white text-xs font-bold">{fruit.name.charAt(0)}</span>
                  </div>
                  <div>
                    <div className="font-medium">{fruit.name}</div>
                    <Badge className={`${getRarityColor(fruit.rarity)} text-white`} data-testid={`gainer-rarity-${index}`}>
                      {fruit.rarity}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-gaming-success font-bold" data-testid={`gainer-percentage-${index}`}>
                    {formatPercentage(fruit.trendPercentage || "0")}
                  </div>
                  <div className="text-sm text-gray-400" data-testid={`gainer-value-${index}`}>
                    {formatValue(parseFloat(fruit.tradingValue))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Losers */}
        <div className="glass-morphism rounded-xl p-6" data-testid="top-losers">
          <h4 className="text-xl font-bold mb-6 flex items-center">
            <TrendingDown className="text-gaming-danger mr-3" />
            Top Losers (24h)
          </h4>
          <div className="space-y-4">
            {trendsData.losers.map((fruit, index) => (
              <div key={fruit.id} className="flex items-center justify-between p-3 bg-gaming-slate/30 rounded-lg" data-testid={`loser-${index}`}>
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${getRarityColor(fruit.rarity)} rounded-lg flex items-center justify-center`}>
                    <span className="text-white text-xs font-bold">{fruit.name.charAt(0)}</span>
                  </div>
                  <div>
                    <div className="font-medium">{fruit.name}</div>
                    <Badge className={`${getRarityColor(fruit.rarity)} text-white`} data-testid={`loser-rarity-${index}`}>
                      {fruit.rarity}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-gaming-danger font-bold" data-testid={`loser-percentage-${index}`}>
                    {formatPercentage(fruit.trendPercentage || "0")}
                  </div>
                  <div className="text-sm text-gray-400" data-testid={`loser-value-${index}`}>
                    {formatValue(parseFloat(fruit.tradingValue))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market Insights */}
      <div className="grid md:grid-cols-3 gap-6" data-testid="market-insights">
        <div className="glass-morphism rounded-xl p-6 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-gaming-blue to-gaming-purple rounded-full flex items-center justify-center mx-auto mb-4">
            <Activity size={24} />
          </div>
          <h5 className="font-bold text-lg mb-2">Market Activity</h5>
          <div className="text-2xl font-bold text-gaming-gold mb-2" data-testid="market-activity">
            {trendsData.stats.marketActivity}%
          </div>
          <p className="text-sm text-gray-400">Trading volume is up this week</p>
        </div>

        <div className="glass-morphism rounded-xl p-6 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-gaming-success to-gaming-blue rounded-full flex items-center justify-center mx-auto mb-4">
            <Users size={24} />
          </div>
          <h5 className="font-bold text-lg mb-2">Active Traders</h5>
          <div className="text-2xl font-bold text-gaming-gold mb-2" data-testid="active-traders">
            {(trendsData.stats.activeTraders / 1000).toFixed(1)}K
          </div>
          <p className="text-sm text-gray-400">Traders online right now</p>
        </div>

        <div className="glass-morphism rounded-xl p-6 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-gaming-gold to-gaming-purple rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp size={24} />
          </div>
          <h5 className="font-bold text-lg mb-2">Hottest Fruit</h5>
          <div className="text-lg font-bold text-gaming-gold mb-2" data-testid="hottest-fruit">
            {trendsData.stats.hottestFruit}
          </div>
          <p className="text-sm text-gray-400">Most traded this hour</p>
        </div>
      </div>
    </div>
  );
}
