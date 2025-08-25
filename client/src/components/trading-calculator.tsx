import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Plus, DollarSign, TrendingUp, X, Search } from "lucide-react";
import type { Fruit } from "@shared/schema";
import TradeAnalysis from "./trade-analysis";
import { formatValue } from "@/lib/trading-utils";

export default function TradingCalculator() {
  const [selectedOffer, setSelectedOffer] = useState<Fruit[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<Fruit[]>([]);
  const [tradeResult, setTradeResult] = useState<any>(null);
  const [showAddModal, setShowAddModal] = useState<'offer' | 'request' | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [rarityFilter, setRarityFilter] = useState("all");

  const { toast } = useToast();

  // Fetch all fruits
  const { data: fruits = [], isLoading } = useQuery<Fruit[]>({
    queryKey: ["/api/fruits"],
  });

  // Calculate trade mutation
  const calculateTradeMutation = useMutation({
    mutationFn: async (tradeData: any) => {
      const response = await apiRequest("POST", "/api/calculate-trade", tradeData);
      return response.json();
    },
    onSuccess: (data) => {
      setTradeResult(data);
      toast({
        title: "Trade Calculated",
        description: `Status: ${data.analysis.status.toUpperCase()} - ${data.analysis.recommendation}`,
      });
    },
    onError: () => {
      toast({
        title: "Calculation Failed",
        description: "Failed to calculate trade. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-500';
      case 'uncommon': return 'bg-green-500';
      case 'rare': return 'bg-blue-500';
      case 'epic': return 'bg-purple-500';
      case 'legendary': return 'bg-orange-500';
      case 'mythical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const addToOffer = (fruit: Fruit) => {
    if (selectedOffer.length >= 10) {
      toast({
        title: "Limit Reached",
        description: "Maximum 10 items per trade",
        variant: "destructive",
      });
      return;
    }
    if (!selectedOffer.find(f => f.id === fruit.id)) {
      setSelectedOffer([...selectedOffer, fruit]);
      setShowAddModal(null);
      setSearchTerm("");
    }
  };

  const addToRequest = (fruit: Fruit) => {
    if (selectedRequest.length >= 10) {
      toast({
        title: "Limit Reached",
        description: "Maximum 10 items per trade",
        variant: "destructive",
      });
      return;
    }
    if (!selectedRequest.find(f => f.id === fruit.id)) {
      setSelectedRequest([...selectedRequest, fruit]);
      setShowAddModal(null);
      setSearchTerm("");
    }
  };

  const removeFromOffer = (fruitId: string) => {
    setSelectedOffer(selectedOffer.filter(f => f.id !== fruitId));
  };

  const removeFromRequest = (fruitId: string) => {
    setSelectedRequest(selectedRequest.filter(f => f.id !== fruitId));
  };

  const calculateTrade = () => {
    if (selectedOffer.length === 0 || selectedRequest.length === 0) {
      toast({
        title: "Missing Items",
        description: "Please select items for both offer and request",
        variant: "destructive",
      });
      return;
    }

    const tradeData = {
      offerFruits: selectedOffer.map(fruit => ({
        id: fruit.id,
        name: fruit.name,
        tradingValue: fruit.tradingValue,
      })),
      requestFruits: selectedRequest.map(fruit => ({
        id: fruit.id,
        name: fruit.name,
        tradingValue: fruit.tradingValue,
      })),
    };

    calculateTradeMutation.mutate(tradeData);
  };

  const getTotalValue = (fruits: Fruit[]) => {
    return fruits.reduce((sum, fruit) => sum + parseFloat(fruit.tradingValue), 0);
  };

  const filteredFruits = fruits.filter((fruit) => {
    const matchesSearch = fruit.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRarity = !rarityFilter || rarityFilter === 'all' || fruit.rarity === rarityFilter;
    return matchesSearch && matchesRarity;
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gaming-blue"></div>
      </div>
    );
  }

  const renderSlots = (items: Fruit[], isOffer: boolean) => {
    const slots = [];
    
    // Add Item button as first slot - matching the reference design exactly
    slots.push(
      <div
        key="add-button"
        onClick={() => setShowAddModal(isOffer ? 'offer' : 'request')}
        className="aspect-square border-2 border-dashed border-gaming-purple/60 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-gaming-purple hover:bg-gaming-purple/10 transition-all bg-transparent"
        data-testid={`add-${isOffer ? 'offer' : 'request'}-button`}
      >
        <Plus className="text-gaming-purple mb-1" size={24} />
        <span className="text-xs text-gaming-purple font-medium">Add Item</span>
      </div>
    );

    // Add selected items
    items.forEach((item, index) => {
      slots.push(
        <div
          key={item.id}
          onClick={() => isOffer ? removeFromOffer(item.id) : removeFromRequest(item.id)}
          className="aspect-square bg-gaming-slate/60 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-gaming-slate/80 transition-colors relative group p-2"
          data-testid={`${isOffer ? 'offer' : 'request'}-item-${item.name.toLowerCase()}`}
        >
          {item.image && (
            <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded" />
          )}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
            <X className="text-white" size={20} />
          </div>
        </div>
      );
    });

    // Fill remaining slots to make exactly 12 total - matching the 4x3 grid in reference
    while (slots.length < 12) {
      slots.push(
        <div
          key={`empty-${slots.length}`}
          className="aspect-square bg-gaming-slate/40 rounded-lg"
        />
      );
    }

    return slots;
  };

  return (
    <div className="space-y-8">
      {/* Calculator Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* You Section */}
        <div className="space-y-4">
          <Button className="w-full bg-gaming-purple hover:bg-gaming-purple/80 text-white font-bold py-3 rounded-lg">
            You
          </Button>
          
          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4 bg-gaming-slate/30 rounded-lg p-4">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <DollarSign className="text-gaming-purple" size={16} />
                <span className="text-sm font-medium text-gaming-purple">VALUE</span>
              </div>
              <div className="text-xl font-bold text-white" data-testid="offer-value-display">
                {Math.floor(getTotalValue(selectedOffer) / 1000000)}
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <DollarSign className="text-gaming-gold" size={16} />
                <span className="text-sm font-medium text-gaming-gold">PRICE</span>
              </div>
              <div className="text-xl font-bold text-white">
                {Math.floor(getTotalValue(selectedOffer) / 1000000)}
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <TrendingUp className="text-gaming-success" size={16} />
                <span className="text-sm font-medium text-gaming-success">DEMAND</span>
              </div>
              <div className="text-xl font-bold text-white">
                {selectedOffer.length}/10
              </div>
            </div>
          </div>

          {/* Item Slots Grid - 4x3 grid exactly like reference */}
          <div className="grid grid-cols-4 gap-2 p-4 bg-gaming-slate/20 rounded-lg">
            {renderSlots(selectedOffer, true)}
          </div>
        </div>

        {/* Them Section */}
        <div className="space-y-4">
          <Button className="w-full bg-gaming-purple hover:bg-gaming-purple/80 text-white font-bold py-3 rounded-lg">
            Them
          </Button>
          
          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4 bg-gaming-slate/30 rounded-lg p-4">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <DollarSign className="text-gaming-purple" size={16} />
                <span className="text-sm font-medium text-gaming-purple">VALUE</span>
              </div>
              <div className="text-xl font-bold text-white" data-testid="request-value-display">
                {Math.floor(getTotalValue(selectedRequest) / 1000000)}
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <DollarSign className="text-gaming-gold" size={16} />
                <span className="text-sm font-medium text-gaming-gold">PRICE</span>
              </div>
              <div className="text-xl font-bold text-white">
                {Math.floor(getTotalValue(selectedRequest) / 1000000)}
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <TrendingUp className="text-gaming-success" size={16} />
                <span className="text-sm font-medium text-gaming-success">DEMAND</span>
              </div>
              <div className="text-xl font-bold text-white">
                {selectedRequest.length}/10
              </div>
            </div>
          </div>

          {/* Item Slots Grid - 4x3 grid exactly like reference */}
          <div className="grid grid-cols-4 gap-2 p-4 bg-gaming-slate/20 rounded-lg">
            {renderSlots(selectedRequest, false)}
          </div>
        </div>
      </div>

      {/* Add Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gaming-dark border border-gaming-slate rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Add Item to {showAddModal === 'offer' ? 'Your Offer' : 'Their Request'}</h3>
              <Button
                onClick={() => setShowAddModal(null)}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
              >
                <X size={20} />
              </Button>
            </div>

            {/* Search and Filter */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <Input
                  placeholder="Search fruits..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gaming-slate/30 border-gaming-slate text-white"
                />
              </div>
              <Select value={rarityFilter} onValueChange={setRarityFilter}>
                <SelectTrigger className="bg-gaming-slate/30 border-gaming-slate text-white">
                  <SelectValue placeholder="All Rarities" />
                </SelectTrigger>
                <SelectContent className="bg-gaming-slate border-gaming-slate">
                  <SelectItem value="all">All Rarities</SelectItem>
                  <SelectItem value="common">Common</SelectItem>
                  <SelectItem value="uncommon">Uncommon</SelectItem>
                  <SelectItem value="rare">Rare</SelectItem>
                  <SelectItem value="epic">Epic</SelectItem>
                  <SelectItem value="legendary">Legendary</SelectItem>
                  <SelectItem value="mythical">Mythical</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Fruits List */}
            <div className="max-h-96 overflow-y-auto space-y-2">
              {filteredFruits.slice(0, 20).map((fruit) => (
                <div
                  key={fruit.id}
                  onClick={() => showAddModal === 'offer' ? addToOffer(fruit) : addToRequest(fruit)}
                  className="flex items-center space-x-3 p-3 bg-gaming-slate/30 rounded-lg cursor-pointer hover:bg-gaming-slate/50 transition-colors"
                  data-testid={`fruit-${fruit.name.toLowerCase()}`}
                >
                  {fruit.image && (
                    <img src={fruit.image} alt={fruit.name} className="w-12 h-12 rounded object-cover" />
                  )}
                  <div className="flex-1">
                    <div className="font-medium">{fruit.name}</div>
                    <div className="text-sm text-gray-400 flex items-center space-x-2">
                      <Badge className={`${getRarityColor(fruit.rarity)} text-white text-xs`}>
                        {fruit.rarity}
                      </Badge>
                      <span className="text-gaming-gold">{formatValue(parseFloat(fruit.tradingValue))}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results Section - matching reference design */}
      <div className="bg-gaming-slate/20 rounded-lg p-6 text-center">
        <div className="text-2xl font-bold mb-4">
          {!tradeResult ? (
            <span className="text-gray-400">Neutral</span>
          ) : (
            <span className={
              tradeResult.analysis.status === 'fair' ? 'text-gaming-success' :
              tradeResult.analysis.status === 'win' ? 'text-gaming-gold' : 'text-gaming-danger'
            }>
              {tradeResult.analysis.status === 'fair' ? 'Fair Trade' :
               tradeResult.analysis.status === 'win' ? 'Big Win' : 'Loss'}
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4 items-center mb-6">
          {/* Your Offer Summary */}
          <div className="bg-gaming-slate/30 rounded-lg p-4">
            <div className="text-sm text-gray-400 mb-1">Your Offer</div>
            <div className="text-xl font-bold text-white">{Math.floor(getTotalValue(selectedOffer) / 1000000)}</div>
            <div className="text-xs text-gray-400">Demand: {selectedOffer.length}/10</div>
            <div className="text-xs text-gray-400">Price: {Math.floor(getTotalValue(selectedOffer) / 1000000)}</div>
          </div>

          {/* VS */}
          <div className="text-2xl font-bold text-gaming-purple">vs</div>

          {/* Their Offer Summary */}
          <div className="bg-gaming-slate/30 rounded-lg p-4">
            <div className="text-sm text-gray-400 mb-1">Their Offer</div>
            <div className="text-xl font-bold text-white">{Math.floor(getTotalValue(selectedRequest) / 1000000)}</div>
            <div className="text-xs text-gray-400">Demand: {selectedRequest.length}/10</div>
            <div className="text-xs text-gray-400">Price: {Math.floor(getTotalValue(selectedRequest) / 1000000)}</div>
          </div>
        </div>

        {/* Calculate Button */}
        <Button
          onClick={calculateTrade}
          disabled={calculateTradeMutation.isPending || selectedOffer.length === 0 || selectedRequest.length === 0}
          className="bg-gradient-to-r from-gaming-blue to-gaming-purple hover:from-gaming-purple hover:to-gaming-gold px-8 py-3 rounded-lg font-bold text-lg transition-all duration-300 hover:scale-105 mb-4"
          data-testid="calculate-trade-button"
        >
          {calculateTradeMutation.isPending ? "Calculating..." : "Calculate Trade"}
        </Button>

        {/* Additional Details */}
        {tradeResult && (
          <div className="text-sm text-gray-400 space-y-1">
            <p>Difference: {tradeResult.analysis.difference > 0 ? '+' : ''}{tradeResult.analysis.difference}%</p>
            <p className={tradeResult.analysis.isWithinRule ? 'text-gaming-success' : 'text-gaming-danger'}>
              {tradeResult.analysis.isWithinRule ? 'Within 40% rule' : 'Outside 40% rule'}
            </p>
          </div>
        )}

        {/* Reset Calculator */}
        <div className="mt-4">
          <Button
            onClick={() => {
              setSelectedOffer([]);
              setSelectedRequest([]);
              setTradeResult(null);
              toast({
                title: "Calculator Reset",
                description: "All selections cleared",
              });
            }}
            variant="outline"
            className="bg-gaming-slate/30 hover:bg-gaming-slate/50 border-gaming-slate text-gray-400 hover:text-white"
          >
            Reset Calculator
          </Button>
        </div>
      </div>
    </div>
  );
}