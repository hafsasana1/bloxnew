import { Button } from "@/components/ui/button";
import { Calculator, BarChart3, ThumbsUp, AlertTriangle, TrendingDown } from "lucide-react";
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
        Trade Analysis
      </h3>
      
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Trade Status */}
        <div className="text-center p-6 bg-gaming-slate/30 rounded-lg" data-testid="trade-status">
          <div className="w-16 h-16 bg-gradient-to-br from-gaming-success to-gaming-blue rounded-full flex items-center justify-center mx-auto mb-4">
            {getStatusIcon(tradeResult?.analysis?.status)}
          </div>
          <h4 className={`font-bold text-lg mb-2 ${getStatusColor(tradeResult?.analysis?.status)}`} data-testid="status-text">
            {tradeResult?.analysis?.status?.toUpperCase() || "PENDING"}
          </h4>
          <p className="text-sm text-gray-400">
            {tradeResult?.analysis?.isWithinRule ? "Within 40% difference rule" : "Outside 40% rule"}
          </p>
        </div>

        {/* Value Difference */}
        <div className="text-center p-6 bg-gaming-slate/30 rounded-lg" data-testid="value-difference">
          <div className="w-16 h-16 bg-gradient-to-br from-gaming-gold to-gaming-purple rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">%</span>
          </div>
          <h4 className="font-bold text-lg mb-2" data-testid="difference-percentage">
            {tradeResult?.analysis?.difference !== undefined 
              ? `${tradeResult.analysis.difference > 0 ? '+' : ''}${tradeResult.analysis.difference}%`
              : "0%"
            }
          </h4>
          <p className="text-sm text-gray-400">Value difference</p>
        </div>

        {/* Recommendation */}
        <div className="text-center p-6 bg-gaming-slate/30 rounded-lg" data-testid="recommendation">
          <div className="w-16 h-16 bg-gradient-to-br from-gaming-blue to-gaming-success rounded-full flex items-center justify-center mx-auto mb-4">
            {getRecommendationIcon(tradeResult?.analysis?.status)}
          </div>
          <h4 className="font-bold text-lg mb-2" data-testid="recommendation-text">
            {tradeResult?.analysis?.recommendation || "CALCULATE FIRST"}
          </h4>
          <p className="text-sm text-gray-400">Trade recommendation</p>
        </div>
      </div>

      {/* Detailed Breakdown */}
      {tradeResult && (
        <div className="grid md:grid-cols-2 gap-6 mb-8" data-testid="trade-breakdown">
          <div className="bg-gaming-slate/20 rounded-lg p-4">
            <h5 className="font-bold mb-2 text-gaming-blue">Your Offer Value</h5>
            <div className="text-2xl font-bold text-gaming-gold" data-testid="offer-value">
              {formatValue(tradeResult.analysis.offerValue)}
            </div>
          </div>
          <div className="bg-gaming-slate/20 rounded-lg p-4">
            <h5 className="font-bold mb-2 text-gaming-purple">Their Request Value</h5>
            <div className="text-2xl font-bold text-gaming-gold" data-testid="request-value">
              {formatValue(tradeResult.analysis.requestValue)}
            </div>
          </div>
        </div>
      )}

      {/* Calculate Button */}
      <div className="text-center">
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
    </div>
  );
}
