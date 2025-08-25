import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { formatValue } from "@/lib/trading-utils";
import type { Fruit } from "@shared/schema";

interface FruitCardProps {
  fruit: Fruit;
  onClick?: () => void;
}

export default function FruitCard({ fruit, onClick }: FruitCardProps) {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "mythical": return "bg-gaming-gold";
      case "legendary": return "bg-gaming-purple";
      case "rare": return "bg-gaming-blue";
      case "uncommon": return "bg-gaming-success";
      default: return "bg-gray-500";
    }
  };

  const getRarityBorderClass = (rarity: string) => {
    switch (rarity) {
      case "mythical": return "rarity-mythical";
      case "legendary": return "rarity-legendary";
      case "rare": return "rarity-rare";
      case "uncommon": return "rarity-uncommon";
      default: return "rarity-common";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="trend-up" size={16} />;
      case "down": return <TrendingDown className="trend-down" size={16} />;
      default: return <Minus className="trend-stable" size={16} />;
    }
  };

  const getTrendText = (trend: string, percentage: string) => {
    const perc = parseFloat(percentage || "0");
    switch (trend) {
      case "up": return `↗ Rising (${perc > 0 ? '+' : ''}${perc.toFixed(1)}%)`;
      case "down": return `↘ Falling (${perc.toFixed(1)}%)`;
      default: return "→ Stable";
    }
  };

  return (
    <div
      className={`fruit-card glass-morphism rounded-xl p-6 ${getRarityBorderClass(fruit.rarity)} cursor-pointer hover:shadow-xl transition-all duration-300 ${
        onClick ? 'hover:scale-105' : ''
      }`}
      onClick={onClick}
      data-testid={`fruit-card-${fruit.name.toLowerCase()}`}
    >
      {/* Fruit Image Placeholder */}
      <div className="w-full h-32 bg-gaming-slate/50 rounded-lg mb-4 flex items-center justify-center" data-testid={`fruit-image-${fruit.name.toLowerCase()}`}>
        <div className={`w-20 h-20 ${getRarityColor(fruit.rarity)} rounded-full flex items-center justify-center`}>
          <span className="text-white text-2xl font-bold">{fruit.name.charAt(0)}</span>
        </div>
      </div>

      <div className="flex justify-between items-start mb-2">
        <h4 className="font-bold text-lg" data-testid={`fruit-name-${fruit.name.toLowerCase()}`}>{fruit.name}</h4>
        <span data-testid={`fruit-trend-${fruit.name.toLowerCase()}`}>{getTrendIcon(fruit.trend)}</span>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Trading Value:</span>
          <span className={`font-bold ${fruit.rarity === 'mythical' ? 'text-gaming-gold' : fruit.rarity === 'legendary' ? 'text-gaming-purple' : 'text-gaming-blue'}`} data-testid={`fruit-trading-value-${fruit.name.toLowerCase()}`}>
            {formatValue(parseFloat(fruit.tradingValue))}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Physical Value:</span>
          <span className="text-gray-300" data-testid={`fruit-physical-value-${fruit.name.toLowerCase()}`}>
            {formatValue(parseFloat(fruit.physicalValue))}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Rarity:</span>
          <Badge className={`${getRarityColor(fruit.rarity)} text-white`} data-testid={`fruit-rarity-${fruit.name.toLowerCase()}`}>
            {fruit.rarity}
          </Badge>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-400">Market Trend</span>
          <span className={`text-xs ${
            fruit.trend === 'up' ? 'trend-up' : fruit.trend === 'down' ? 'trend-down' : 'trend-stable'
          }`} data-testid={`fruit-trend-text-${fruit.name.toLowerCase()}`}>
            {getTrendText(fruit.trend, fruit.trendPercentage || "0")}
          </span>
        </div>
      </div>
    </div>
  );
}
