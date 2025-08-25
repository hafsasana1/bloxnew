import { Button } from "@/components/ui/button";
import { Calculator, BarChart3, ThumbsUp, AlertTriangle, TrendingDown, HandCoins, Handshake } from "lucide-react";
import { formatValue } from "@/lib/trading-utils";

interface TradeAnalysisProps {
  tradeResult: any;
  onCalculate: () => void;
  isCalculating: boolean;
}

export default function TradeAnalysis({ tradeResult, onCalculate, isCalculating }: TradeAnalysisProps) {
  const getStatusIcon = (status?: string) => {
    switch (status) {
      case "fair": return <BarChart3 className="text-gaming-success" size={24} />;
      case "win": return <ThumbsUp className="text-gaming-gold" size={24} />;
      case "lose": return <AlertTriangle className="text-gaming-danger" size={24} />;
      default: return <Calculator className="text-gaming-blue" size={24} />;
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "fair": return "text-gaming-success";
      case "win": return "text-gaming-gold";
      case "lose": return "text-gaming-danger";
      default: return "text-gray-400";
    }
  };

  const getRecommendationIcon = (status?: string) => {
    switch (status) {
      case "fair": return <ThumbsUp className="text-gaming-success" size={24} />;
      case "win": return <TrendingDown className="text-gaming-gold" size={24} />;
      case "lose": return <AlertTriangle className="text-gaming-danger" size={24} />;
      default: return <Calculator className="text-gaming-blue" size={24} />;
    }
  };

  return (
    <div className="glass-morphism rounded-xl p-6" data-testid="trade-analysis">
      <h3 className="text-2xl font-bold mb-6 flex items-center">
        <BarChart3 className="text-gaming-gold mr-3" />
        Trade Analysis & Results
      </h3>
      
      {!tradeResult ? (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gradient-to-br from-gaming-blue to-gaming-purple rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
            <Calculator size={32} className="text-white" />
          </div>
          <h4 className="text-xl font-bold mb-3">Ready to Calculate!</h4>
          <p className="text-gray-400 mb-8">Add fruits to both sides and calculate your trade fairness</p>
          <Button
            onClick={onCalculate}
            disabled={isCalculating}
            className="bg-gradient-to-r from-gaming-blue to-gaming-purple hover:from-gaming-purple hover:to-gaming-gold px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-gaming-blue/25"
            data-testid="calculate-trade-button"
          >
            {isCalculating ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Calculating...
              </>
            ) : (
              <>
                <Calculator className="mr-2" size={20} />
                Calculate Trade
              </>
            )}
          </Button>
        </div>
      ) : (
        <>
          {/* Result Header */}
          <div className={`rounded-xl p-6 mb-6 border-2 ${
            tradeResult.analysis.status === 'fair' ? 'bg-gradient-to-r from-gaming-success/20 to-gaming-blue/20 border-gaming-success/50' :
            tradeResult.analysis.status === 'win' ? 'bg-gradient-to-r from-gaming-gold/20 to-gaming-purple/20 border-gaming-gold/50' :
            'bg-gradient-to-r from-gaming-danger/20 to-gaming-purple/20 border-gaming-danger/50'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                  tradeResult.analysis.status === 'fair' ? 'bg-gaming-success' :
                  tradeResult.analysis.status === 'win' ? 'bg-gaming-gold' : 'bg-gaming-danger'
                }`}>
                  {getStatusIcon(tradeResult.analysis.status)}
                </div>
                <div>
                  <h4 className={`text-2xl font-bold ${getStatusColor(tradeResult.analysis.status)}`} data-testid="status-text">
                    {tradeResult.analysis.status?.toUpperCase()}
                  </h4>
                  <p className="text-gray-300 font-medium" data-testid="recommendation-text">
                    {tradeResult.analysis.recommendation}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-3xl font-bold ${
                  tradeResult.analysis.difference > 0 ? 'text-gaming-success' : 
                  tradeResult.analysis.difference < 0 ? 'text-gaming-danger' : 'text-gaming-gold'
                }`} data-testid="difference-percentage">
                  {tradeResult.analysis.difference > 0 ? '+' : ''}{tradeResult.analysis.difference}%
                </div>
                <p className="text-sm text-gray-400">Value Difference</p>
              </div>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="grid md:grid-cols-2 gap-6 mb-6" data-testid="trade-breakdown">
            <div className="bg-gradient-to-br from-gaming-blue/30 to-gaming-slate/30 rounded-lg p-6 border border-gaming-blue/30">
              <div className="flex items-center space-x-3 mb-3">
                <HandCoins className="text-gaming-blue" size={20} />
                <h5 className="font-bold text-gaming-blue">Your Offer Value</h5>
              </div>
              <div className="text-3xl font-bold text-gaming-gold mb-2" data-testid="offer-value">
                {formatValue(tradeResult.analysis.offerValue)}
              </div>
              <div className="text-sm text-gray-400">
                {tradeResult.trade.offerFruits.length} item{tradeResult.trade.offerFruits.length !== 1 ? 's' : ''}
              </div>
            </div>
            <div className="bg-gradient-to-br from-gaming-purple/30 to-gaming-slate/30 rounded-lg p-6 border border-gaming-purple/30">
              <div className="flex items-center space-x-3 mb-3">
                <Handshake className="text-gaming-purple" size={20} />
                <h5 className="font-bold text-gaming-purple">Their Request Value</h5>
              </div>
              <div className="text-3xl font-bold text-gaming-gold mb-2" data-testid="request-value">
                {formatValue(tradeResult.analysis.requestValue)}
              </div>
              <div className="text-sm text-gray-400">
                {tradeResult.trade.requestFruits.length} item{tradeResult.trade.requestFruits.length !== 1 ? 's' : ''}
              </div>
            </div>
          </div>

          {/* Rule Status */}
          <div className="bg-gaming-slate/20 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${tradeResult.analysis.isWithinRule ? 'bg-gaming-success' : 'bg-gaming-danger'}`}></div>
                <span className="font-medium">40% Trading Rule</span>
              </div>
              <span className={`font-bold ${tradeResult.analysis.isWithinRule ? 'text-gaming-success' : 'text-gaming-danger'}`}>
                {tradeResult.analysis.isWithinRule ? 'WITHIN LIMITS' : 'OUTSIDE LIMITS'}
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              {tradeResult.analysis.isWithinRule 
                ? 'This trade follows the 40% difference rule and can be completed.'
                : 'This trade exceeds the 40% value difference limit and may be rejected.'
              }
            </p>
          </div>

          {/* New Calculation Button */}
          <div className="text-center">
            <Button
              onClick={onCalculate}
              disabled={isCalculating}
              variant="outline"
              className="bg-gaming-slate/30 hover:bg-gaming-slate/50 border-gaming-blue/30 hover:border-gaming-blue text-white"
              data-testid="recalculate-button"
            >
              <Calculator className="mr-2" size={16} />
              Recalculate Trade
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
