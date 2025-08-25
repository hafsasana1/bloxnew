import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Database, Search, Plus } from "lucide-react";
import FruitCard from "./fruit-card";
import type { Fruit } from "@shared/schema";

export default function FruitDatabase() {
  const [searchQuery, setSearchQuery] = useState("");
  const [rarityFilter, setRarityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("value-desc");
  const [displayCount, setDisplayCount] = useState(8);

  // Fetch all fruits
  const { data: fruits = [], isLoading } = useQuery<Fruit[]>({
    queryKey: ["/api/fruits"],
  });

  // Filter and sort fruits
  const getFilteredAndSortedFruits = () => {
    let filtered = fruits.filter((fruit) => {
      const matchesSearch = fruit.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRarity = !rarityFilter || rarityFilter === 'all' || fruit.rarity === rarityFilter;
      return matchesSearch && matchesRarity;
    });

    // Sort fruits
    switch (sortBy) {
      case "value-desc":
        filtered.sort((a, b) => parseFloat(b.tradingValue) - parseFloat(a.tradingValue));
        break;
      case "value-asc":
        filtered.sort((a, b) => parseFloat(a.tradingValue) - parseFloat(b.tradingValue));
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "rarity":
        const rarityOrder = { mythical: 0, legendary: 1, rare: 2, uncommon: 3, common: 4 };
        filtered.sort((a, b) => rarityOrder[a.rarity as keyof typeof rarityOrder] - rarityOrder[b.rarity as keyof typeof rarityOrder]);
        break;
    }

    return filtered;
  };

  const filteredFruits = getFilteredAndSortedFruits();
  const displayedFruits = filteredFruits.slice(0, displayCount);

  // Calculate rarity counts
  const getRarityCount = (rarity: string) => {
    return fruits.filter((fruit) => fruit.rarity === rarity).length;
  };

  const loadMore = () => {
    setDisplayCount(prev => prev + 8);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12" data-testid="database-loading">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gaming-blue"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-8" data-testid="database-header">
        <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-gaming-blue to-gaming-purple bg-clip-text text-transparent">
          Complete Fruit Database
        </h3>
        <p className="text-gray-400">All 41 Blox Fruits with real-time trading values and market trends</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8" data-testid="database-stats">
        <div className="glass-morphism p-4 text-center rounded-lg">
          <div className="text-2xl font-bold text-gaming-gold">{fruits.length}</div>
          <div className="text-sm text-gray-400">Total Fruits</div>
        </div>
        <div className="glass-morphism p-4 text-center rounded-lg">
          <div className="text-2xl font-bold text-gaming-gold">{getRarityCount("mythical")}</div>
          <div className="text-sm text-gray-400">Mythical</div>
        </div>
        <div className="glass-morphism p-4 text-center rounded-lg">
          <div className="text-2xl font-bold text-gaming-purple">{getRarityCount("legendary")}</div>
          <div className="text-sm text-gray-400">Legendary</div>
        </div>
        <div className="glass-morphism p-4 text-center rounded-lg">
          <div className="text-2xl font-bold text-gaming-blue">{getRarityCount("rare")}</div>
          <div className="text-sm text-gray-400">Rare</div>
        </div>
        <div className="glass-morphism p-4 text-center rounded-lg">
          <div className="text-2xl font-bold text-gaming-success">{getRarityCount("uncommon") + getRarityCount("common")}</div>
          <div className="text-sm text-gray-400">Common/Uncommon</div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="glass-morphism p-6 rounded-xl mb-8" data-testid="database-filters">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search fruits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-gaming-slate/50 border-white/10 text-white placeholder-gray-400 pl-10"
              data-testid="search-fruits"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          </div>
          
          <Select value={rarityFilter} onValueChange={setRarityFilter}>
            <SelectTrigger className="bg-gaming-slate/50 border-white/10 text-white" data-testid="filter-rarity">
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
          
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="bg-gaming-slate/50 border-white/10 text-white" data-testid="sort-by">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="value-desc">Highest Value</SelectItem>
              <SelectItem value="value-asc">Lowest Value</SelectItem>
              <SelectItem value="name">A-Z</SelectItem>
              <SelectItem value="rarity">By Rarity</SelectItem>
            </SelectContent>
          </Select>
          
          <div className="flex items-center justify-center">
            <span className="text-sm text-gray-400">
              Showing {displayedFruits.length} of {filteredFruits.length} fruits
            </span>
          </div>
        </div>
      </div>

      {/* Fruit Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8" data-testid="fruit-grid">
        {displayedFruits.map((fruit) => (
          <FruitCard key={fruit.id} fruit={fruit} />
        ))}
      </div>

      {/* Load More Button */}
      {displayedFruits.length < filteredFruits.length && (
        <div className="text-center" data-testid="load-more">
          <Button
            onClick={loadMore}
            variant="outline"
            className="bg-gaming-slate/50 hover:bg-gaming-slate/70 border-white/10 hover:border-gaming-blue text-white"
          >
            <Plus className="mr-2" size={16} />
            Load More Fruits ({filteredFruits.length - displayedFruits.length} remaining)
          </Button>
        </div>
      )}

      {displayedFruits.length === 0 && searchQuery && (
        <div className="text-center py-12" data-testid="no-results">
          <Database className="mx-auto mb-4 text-gray-400" size={48} />
          <h4 className="text-xl font-bold mb-2">No Fruits Found</h4>
          <p className="text-gray-400">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
}
