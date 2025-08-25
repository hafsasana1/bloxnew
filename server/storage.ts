import { type Fruit, type InsertFruit, type Trade, type InsertTrade } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Fruit operations
  getFruit(id: string): Promise<Fruit | undefined>;
  getAllFruits(): Promise<Fruit[]>;
  getFruitsByRarity(rarity: string): Promise<Fruit[]>;
  searchFruits(query: string): Promise<Fruit[]>;
  createFruit(fruit: InsertFruit): Promise<Fruit>;
  updateFruit(id: string, fruit: Partial<Fruit>): Promise<Fruit | undefined>;
  
  // Trade operations
  getTrade(id: string): Promise<Trade | undefined>;
  createTrade(trade: InsertTrade): Promise<Trade>;
  getRecentTrades(limit?: number): Promise<Trade[]>;
}

export class MemStorage implements IStorage {
  private fruits: Map<string, Fruit>;
  private trades: Map<string, Trade>;

  constructor() {
    this.fruits = new Map();
    this.trades = new Map();
    this.initializeFruits();
  }

  private initializeFruits() {
    // Initialize with real Blox Fruits data from research
    const fruitsData: Omit<Fruit, 'id' | 'lastUpdated'>[] = [
      // Mythical Fruits
      {
        name: "Dragon",
        rarity: "mythical",
        tradingValue: "555000000",
        physicalValue: "15000000",
        trend: "up",
        trendPercentage: "15.2",
        image: "/api/placeholder/dragon.jpg",
        description: "The most powerful and valuable fruit in the game"
      },
      {
        name: "Kitsune",
        rarity: "mythical",
        tradingValue: "500000000",
        physicalValue: "8000000",
        trend: "up",
        trendPercentage: "12.8",
        image: "/api/placeholder/kitsune.jpg",
        description: "Second rarest and most expensive Blox Fruit"
      },
      
      // Legendary Fruits
      {
        name: "Buddha",
        rarity: "legendary",
        tradingValue: "10000000",
        physicalValue: "1200000",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/buddha.jpg",
        description: "Perfect for grinding to max level"
      },
      {
        name: "Shadow",
        rarity: "legendary",
        tradingValue: "8500000",
        physicalValue: "2900000",
        trend: "up",
        trendPercentage: "8.4",
        image: "/api/placeholder/shadow.jpg",
        description: "One of the best devil fruits in Blox Fruits"
      },
      {
        name: "Dough",
        rarity: "legendary",
        tradingValue: "7500000",
        physicalValue: "2800000",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/dough.jpg",
        description: "Versatile and powerful legendary fruit"
      },
      {
        name: "Control",
        rarity: "legendary",
        tradingValue: "6800000",
        physicalValue: "3200000",
        trend: "down",
        trendPercentage: "-3.1",
        image: "/api/placeholder/control.jpg",
        description: "Telekinetic powers with area control"
      },
      {
        name: "Venom",
        rarity: "legendary",
        tradingValue: "6200000",
        physicalValue: "3000000",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/venom.jpg",
        description: "Poison-based legendary fruit"
      },
      {
        name: "Spirit",
        rarity: "legendary",
        tradingValue: "5800000",
        physicalValue: "3400000",
        trend: "up",
        trendPercentage: "5.2",
        image: "/api/placeholder/spirit.jpg",
        description: "Ghostly powers with special abilities"
      },
      
      // Rare Fruits
      {
        name: "Blizzard",
        rarity: "rare",
        tradingValue: "5200000",
        physicalValue: "2400000",
        trend: "up",
        trendPercentage: "8.4",
        image: "/api/placeholder/blizzard.jpg",
        description: "Ice-based rare fruit with freezing abilities"
      },
      {
        name: "Magma",
        rarity: "rare",
        tradingValue: "3800000",
        physicalValue: "850000",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/magma.jpg",
        description: "One of the best devil fruits in Blox Fruits"
      },
      {
        name: "Light",
        rarity: "rare",
        tradingValue: "3500000",
        physicalValue: "650000",
        trend: "up",
        trendPercentage: "2.8",
        image: "/api/placeholder/light.jpg",
        description: "Speed-based logia fruit"
      },
      {
        name: "Gravity",
        rarity: "rare",
        tradingValue: "3200000",
        physicalValue: "2500000",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/gravity.jpg",
        description: "Control gravitational forces"
      },
      {
        name: "Rumble",
        rarity: "rare",
        tradingValue: "2900000",
        physicalValue: "2100000",
        trend: "down",
        trendPercentage: "-1.5",
        image: "/api/placeholder/rumble.jpg",
        description: "Lightning-based elemental fruit"
      },
      {
        name: "Phoenix",
        rarity: "rare",
        tradingValue: "2700000",
        physicalValue: "1800000",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/phoenix.jpg",
        description: "Mythical bird with healing abilities"
      },
      {
        name: "Ice",
        rarity: "rare",
        tradingValue: "2400000",
        physicalValue: "350000",
        trend: "up",
        trendPercentage: "3.2",
        image: "/api/placeholder/ice.jpg",
        description: "Freezing logia fruit"
      },
      
      // Uncommon Fruits
      {
        name: "Diamond",
        rarity: "uncommon",
        tradingValue: "600000",
        physicalValue: "600000",
        trend: "down",
        trendPercentage: "-6.7",
        image: "/api/placeholder/diamond.jpg",
        description: "Overpriced fruit to avoid"
      },
      {
        name: "Love",
        rarity: "uncommon",
        tradingValue: "800000",
        physicalValue: "950000",
        trend: "down",
        trendPercentage: "-4.2",
        image: "/api/placeholder/love.jpg",
        description: "Another overpriced fruit to avoid"
      },
      {
        name: "Rubber",
        rarity: "uncommon",
        tradingValue: "450000",
        physicalValue: "750000",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/rubber.jpg",
        description: "Stretching paramecia fruit"
      },
      {
        name: "Barrier",
        rarity: "uncommon",
        tradingValue: "350000",
        physicalValue: "800000",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/barrier.jpg",
        description: "Defensive paramecia fruit"
      },
      
      // Common Fruits
      {
        name: "Rocket",
        rarity: "common",
        tradingValue: "5000",
        physicalValue: "5000",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/rocket.jpg",
        description: "Lowest value fruit in the game"
      },
      {
        name: "Bomb",
        rarity: "common",
        tradingValue: "8000",
        physicalValue: "5000",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/bomb.jpg",
        description: "Explosive paramecia fruit"
      },
      {
        name: "Spike",
        rarity: "common",
        tradingValue: "12000",
        physicalValue: "7500",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/spike.jpg",
        description: "Sharp spike-based fruit"
      },
      {
        name: "Chop",
        rarity: "common",
        tradingValue: "15000",
        physicalValue: "30000",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/chop.jpg",
        description: "Cutting paramecia fruit"
      },
      {
        name: "Spring",
        rarity: "common",
        tradingValue: "18000",
        physicalValue: "60000",
        trend: "stable",
        trendPercentage: "0",
        image: "/api/placeholder/spring.jpg",
        description: "Bouncing paramecia fruit"
      }
    ];

    fruitsData.forEach(fruitData => {
      const id = randomUUID();
      const fruit: Fruit = {
        ...fruitData,
        id,
        lastUpdated: new Date(),
      };
      this.fruits.set(id, fruit);
    });
  }

  async getFruit(id: string): Promise<Fruit | undefined> {
    return this.fruits.get(id);
  }

  async getAllFruits(): Promise<Fruit[]> {
    return Array.from(this.fruits.values());
  }

  async getFruitsByRarity(rarity: string): Promise<Fruit[]> {
    return Array.from(this.fruits.values()).filter(fruit => fruit.rarity === rarity);
  }

  async searchFruits(query: string): Promise<Fruit[]> {
    const searchTerm = query.toLowerCase();
    return Array.from(this.fruits.values()).filter(fruit =>
      fruit.name.toLowerCase().includes(searchTerm) ||
      fruit.rarity.toLowerCase().includes(searchTerm)
    );
  }

  async createFruit(insertFruit: InsertFruit): Promise<Fruit> {
    const id = randomUUID();
    const fruit: Fruit = {
      ...insertFruit,
      id,
      lastUpdated: new Date(),
      image: insertFruit.image || null,
      description: insertFruit.description || null,
      trendPercentage: insertFruit.trendPercentage || null,
      trend: insertFruit.trend || "stable",
    };
    this.fruits.set(id, fruit);
    return fruit;
  }

  async updateFruit(id: string, updates: Partial<Fruit>): Promise<Fruit | undefined> {
    const existing = this.fruits.get(id);
    if (!existing) return undefined;

    const updated: Fruit = {
      ...existing,
      ...updates,
      lastUpdated: new Date(),
    };
    this.fruits.set(id, updated);
    return updated;
  }

  async getTrade(id: string): Promise<Trade | undefined> {
    return this.trades.get(id);
  }

  async createTrade(insertTrade: InsertTrade): Promise<Trade> {
    const id = randomUUID();
    const trade: Trade = {
      ...insertTrade,
      id,
      createdAt: new Date(),
    };
    this.trades.set(id, trade);
    return trade;
  }

  async getRecentTrades(limit: number = 10): Promise<Trade[]> {
    return Array.from(this.trades.values())
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime())
      .slice(0, limit);
  }
}

export const storage = new MemStorage();
