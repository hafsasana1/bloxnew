import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { HandCoins, Handshake, Calculator, X, RotateCcw, Trash2 } from "lucide-react";
import type { Fruit } from "@shared/schema";
import TradeAnalysis from "./trade-analysis";
import { formatValue } from "@/lib/trading-utils";

export default function TradingCalculator() {
  const [searchOffer, setSearchOffer] = useState("");
  const [searchRequest, setSearchRequest] = useState("");
  const [rarityFilterOffer, setRarityFilterOffer] = useState("all");
  const [rarityFilterRequest, setRarityFilterRequest] = useState("all");
  const [selectedOffer, setSelectedOffer] = useState<Fruit[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<Fruit[]>([]);
  const [tradeResult, setTradeResult] = useState<any>(null);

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

  // Filter fruits based on search and rarity
  const getFilteredFruits = (search: string, rarity: string) => {
    return fruits.filter((fruit) => {
      const matchesSearch = fruit.name.toLowerCase().includes(search.toLowerCase());
      const matchesRarity = !rarity || rarity === 'all' || fruit.rarity === rarity;
      return matchesSearch && matchesRarity;
    });
  };

  const filteredOfferFruits = getFilteredFruits(searchOffer, rarityFilterOffer);
  const filteredRequestFruits = getFilteredFruits(searchRequest, rarityFilterRequest);

  const addToOffer = (fruit: Fruit) => {
    if (selectedOffer.length >= 4) {
      toast({
        title: "Limit Reached",
        description: "Maximum 4 items per trade",
        variant: "destructive",
      });
      return;
    }
    if (!selectedOffer.find(f => f.id === fruit.id)) {
      setSelectedOffer([...selectedOffer, fruit]);
    }
  };

  const addToRequest = (fruit: Fruit) => {
    if (selectedRequest.length >= 4) {
      toast({
        title: "Limit Reached",
        description: "Maximum 4 items per trade",
        variant: "destructive",
      });
      return;
    }
    if (!selectedRequest.find(f => f.id === fruit.id)) {
      setSelectedRequest([...selectedRequest, fruit]);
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

  const clearAll = () => {
    setSelectedOffer([]);
    setSelectedRequest([]);
    setTradeResult(null);
    setSearchOffer("");
    setSearchRequest("");
    setRarityFilterOffer("all");
    setRarityFilterRequest("all");
    toast({
      title: "Calculator Reset",
      description: "All selections have been cleared",
    });
  };

  const getTotalValue = (fruits: Fruit[]) => {
    return fruits.reduce((sum, fruit) => sum + parseFloat(fruit.tradingValue), 0);
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "mythical": return "bg-gaming-gold";
      case "legendary": return "bg-gaming-purple";
      case "rare": return "bg-gaming-blue";
      case "uncommon": return "bg-gaming-success";
      default: return "bg-gray-500";
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12" data-testid="calculator-loading">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gaming-blue"></div>
      </div>
    );
  }

  return (
    <div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Your Offer */}
        <div className="glass-morphism rounded-xl p-6 hover:scale-[1.02] transition-transform duration-300" data-testid="offer-section">
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <HandCoins className="text-gaming-blue mr-3" />
            Your Offer
          </h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">Search Fruits</label>
                <Input
                  type="text"
                  placeholder="Type fruit name..."
                  value={searchOffer}
                  onChange={(e) => setSearchOffer(e.target.value)}
                  className="bg-gaming-slate/50 border-white/10 text-white placeholder-gray-400"
                  data-testid="search-offer"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">Filter by Rarity</label>
                <Select value={rarityFilterOffer} onValueChange={setRarityFilterOffer}>
                  <SelectTrigger className="bg-gaming-slate/50 border-white/10 text-white" data-testid="rarity-filter-offer">
                    <SelectValue placeholder="All Rarities" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Rarities</SelectItem>
                    <SelectItem value="mythical">Mythical</SelectItem>
                    <SelectItem value="legendary">Legendary</SelectItem>
                    <SelectItem value="rare">Rare</SelectItem>
                    <SelectItem value="uncommon">Uncommon</SelectItem>
                    <SelectItem value="common">Common</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Selected Fruits Display */}
            <div className="min-h-[120px] bg-gaming-slate/30 rounded-lg p-4 border-2 border-dashed border-white/10" data-testid="selected-offer">
              {selectedOffer.length === 0 ? (
                <div className="text-center text-gray-400 py-8">
                  <HandCoins className="mx-auto mb-2" size={32} />
                  <p>Click fruits below to add them to your offer</p>
                  <p className="text-xs">Up to 4 items per trade</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  {selectedOffer.map((fruit) => (
                    <div key={fruit.id} className="flex items-center justify-between bg-gaming-slate/50 rounded-lg p-2" data-testid={`selected-offer-${fruit.name.toLowerCase()}`}>
                      <div className="flex items-center space-x-2">
                        {fruit.image && (
                          <img src={fruit.image} alt={fruit.name} className="w-8 h-8 rounded object-cover" />
                        )}
                        <div>
                          <div className="font-medium text-sm">{fruit.name}</div>
                          <div className="text-xs text-gray-400">{formatValue(parseFloat(fruit.tradingValue))}</div>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeFromOffer(fruit.id)}
                        className="h-6 w-6 p-0 text-gaming-danger hover:bg-gaming-danger/20"
                        data-testid={`remove-offer-${fruit.name.toLowerCase()}`}
                      >
                        <X size={12} />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Available Fruits */}
            {searchOffer && (
              <div className="max-h-48 overflow-y-auto space-y-2" data-testid="available-offer-fruits">
                {filteredOfferFruits.slice(0, 6).map((fruit) => (
                  <div
                    key={fruit.id}
                    onClick={() => addToOffer(fruit)}
                    className="flex items-center justify-between p-2 bg-gaming-slate/30 rounded-lg cursor-pointer hover:bg-gaming-slate/50 transition-colors"
                    data-testid={`fruit-offer-${fruit.name.toLowerCase()}`}
                  >
                    <div className="flex items-center space-x-3">
                      {fruit.image && (
                        <img src={fruit.image} alt={fruit.name} className="w-10 h-10 rounded object-cover" />
                      )}
                      <div>
                        <div className="font-medium">{fruit.name}</div>
                        <div className="text-sm text-gray-400">
                          <Badge className={`${getRarityColor(fruit.rarity)} text-white mr-2`}>
                            {fruit.rarity}
                          </Badge>
                          {formatValue(parseFloat(fruit.tradingValue))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Offer Total */}
            <div className="bg-gradient-to-r from-gaming-blue/20 to-gaming-purple/20 rounded-lg p-4" data-testid="offer-total">
              <div className="flex justify-between items-center">
                <span className="font-medium">Total Value:</span>
                <span className="text-xl font-bold text-gaming-gold">
                  {formatValue(getTotalValue(selectedOffer))}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Their Request */}
        <div className="glass-morphism rounded-xl p-6 hover:scale-[1.02] transition-transform duration-300" data-testid="request-section">
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <Handshake className="text-gaming-purple mr-3" />
            Their Request
          </h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">Search Fruits</label>
                <Input
                  type="text"
                  placeholder="Type fruit name..."
                  value={searchRequest}
                  onChange={(e) => setSearchRequest(e.target.value)}
                  className="bg-gaming-slate/50 border-white/10 text-white placeholder-gray-400"
                  data-testid="search-request"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">Filter by Rarity</label>
                <Select value={rarityFilterRequest} onValueChange={setRarityFilterRequest}>
                  <SelectTrigger className="bg-gaming-slate/50 border-white/10 text-white" data-testid="rarity-filter-request">
                    <SelectValue placeholder="All Rarities" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Rarities</SelectItem>
                    <SelectItem value="mythical">Mythical</SelectItem>
                    <SelectItem value="legendary">Legendary</SelectItem>
                    <SelectItem value="rare">Rare</SelectItem>
                    <SelectItem value="uncommon">Uncommon</SelectItem>
                    <SelectItem value="common">Common</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Selected Fruits Display */}
            <div className="min-h-[120px] bg-gaming-slate/30 rounded-lg p-4 border-2 border-dashed border-white/10" data-testid="selected-request">
              {selectedRequest.length === 0 ? (
                <div className="text-center text-gray-400 py-8">
                  <Handshake className="mx-auto mb-2" size={32} />
                  <p>Click fruits below to add them to their request</p>
                  <p className="text-xs">Up to 4 items per trade</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  {selectedRequest.map((fruit) => (
                    <div key={fruit.id} className="flex items-center justify-between bg-gaming-slate/50 rounded-lg p-2" data-testid={`selected-request-${fruit.name.toLowerCase()}`}>
                      <div className="flex items-center space-x-2">
                        {fruit.image && (
                          <img src={fruit.image} alt={fruit.name} className="w-8 h-8 rounded object-cover" />
                        )}
                        <div>
                          <div className="font-medium text-sm">{fruit.name}</div>
                          <div className="text-xs text-gray-400">{formatValue(parseFloat(fruit.tradingValue))}</div>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeFromRequest(fruit.id)}
                        className="h-6 w-6 p-0 text-gaming-danger hover:bg-gaming-danger/20"
                        data-testid={`remove-request-${fruit.name.toLowerCase()}`}
                      >
                        <X size={12} />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Available Fruits */}
            {searchRequest && (
              <div className="max-h-48 overflow-y-auto space-y-2" data-testid="available-request-fruits">
                {filteredRequestFruits.slice(0, 6).map((fruit) => (
                  <div
                    key={fruit.id}
                    onClick={() => addToRequest(fruit)}
                    className="flex items-center justify-between p-2 bg-gaming-slate/30 rounded-lg cursor-pointer hover:bg-gaming-slate/50 transition-colors"
                    data-testid={`fruit-request-${fruit.name.toLowerCase()}`}
                  >
                    <div className="flex items-center space-x-3">
                      {fruit.image && (
                        <img src={fruit.image} alt={fruit.name} className="w-10 h-10 rounded object-cover" />
                      )}
                      <div>
                        <div className="font-medium">{fruit.name}</div>
                        <div className="text-sm text-gray-400">
                          <Badge className={`${getRarityColor(fruit.rarity)} text-white mr-2`}>
                            {fruit.rarity}
                          </Badge>
                          {formatValue(parseFloat(fruit.tradingValue))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Request Total */}
            <div className="bg-gradient-to-r from-gaming-purple/20 to-gaming-gold/20 rounded-lg p-4" data-testid="request-total">
              <div className="flex justify-between items-center">
                <span className="font-medium">Total Value:</span>
                <span className="text-xl font-bold text-gaming-gold">
                  {formatValue(getTotalValue(selectedRequest))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trade Analysis */}
      <div className="mt-8">
        <TradeAnalysis
          tradeResult={tradeResult}
          onCalculate={calculateTrade}
          isCalculating={calculateTradeMutation.isPending}
        />
      </div>
    </div>
  );
}
