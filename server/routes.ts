import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFruitSchema, tradeCalculationSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all fruits
  app.get("/api/fruits", async (_req, res) => {
    try {
      const fruits = await storage.getAllFruits();
      res.json(fruits);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch fruits" });
    }
  });

  // Get fruit by ID
  app.get("/api/fruits/:id", async (req, res) => {
    try {
      const fruit = await storage.getFruit(req.params.id);
      if (!fruit) {
        return res.status(404).json({ message: "Fruit not found" });
      }
      res.json(fruit);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch fruit" });
    }
  });

  // Search fruits
  app.get("/api/fruits/search/:query", async (req, res) => {
    try {
      const fruits = await storage.searchFruits(req.params.query);
      res.json(fruits);
    } catch (error) {
      res.status(500).json({ message: "Failed to search fruits" });
    }
  });

  // Get fruits by rarity
  app.get("/api/fruits/rarity/:rarity", async (req, res) => {
    try {
      const fruits = await storage.getFruitsByRarity(req.params.rarity);
      res.json(fruits);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch fruits by rarity" });
    }
  });

  // Calculate trade
  app.post("/api/calculate-trade", async (req, res) => {
    try {
      const validation = tradeCalculationSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ message: "Invalid trade data", errors: validation.error.errors });
      }

      const { offerFruits, requestFruits } = validation.data;

      // Calculate total values
      const offerValue = offerFruits.reduce((sum, fruit) => sum + parseFloat(fruit.tradingValue), 0);
      const requestValue = requestFruits.reduce((sum, fruit) => sum + parseFloat(fruit.tradingValue), 0);

      // Calculate difference percentage
      const difference = requestValue === 0 ? 0 : ((offerValue - requestValue) / requestValue) * 100;
      
      // Determine trade status based on 40% rule
      let status: string;
      if (Math.abs(difference) <= 40) {
        status = "fair";
      } else if (difference > 40) {
        status = "win"; // You're offering too much
      } else {
        status = "lose"; // You're offering too little
      }

      // Save trade calculation
      const trade = await storage.createTrade({
        offerFruits: offerFruits as any,
        requestFruits: requestFruits as any,
        offerValue: offerValue.toString(),
        requestValue: requestValue.toString(),
        difference: difference.toString(),
        status,
      });

      res.json({
        trade,
        analysis: {
          offerValue,
          requestValue,
          difference: Math.round(difference * 100) / 100,
          status,
          recommendation: getTradeRecommendation(status, difference),
          isWithinRule: Math.abs(difference) <= 40,
        }
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to calculate trade" });
    }
  });

  // Get market trends
  app.get("/api/market-trends", async (_req, res) => {
    try {
      const fruits = await storage.getAllFruits();
      
      // Sort by trend percentage
      const gainers = fruits
        .filter(fruit => fruit.trend === "up")
        .sort((a, b) => parseFloat(b.trendPercentage || "0") - parseFloat(a.trendPercentage || "0"))
        .slice(0, 5);

      const losers = fruits
        .filter(fruit => fruit.trend === "down")
        .sort((a, b) => parseFloat(a.trendPercentage || "0") - parseFloat(b.trendPercentage || "0"))
        .slice(0, 5);

      // Calculate market stats
      const totalFruits = fruits.length;
      const marketActivity = Math.floor(Math.random() * 20) + 80; // Simulated activity 80-100%
      const activeTraders = Math.floor(Math.random() * 5000) + 10000; // Simulated 10k-15k traders
      
      // Find hottest fruit (highest trading value with upward trend)
      const hottestFruit = fruits
        .filter(fruit => fruit.trend === "up")
        .sort((a, b) => parseFloat(b.tradingValue) - parseFloat(a.tradingValue))[0];

      res.json({
        gainers,
        losers,
        stats: {
          totalFruits,
          marketActivity,
          activeTraders,
          hottestFruit: hottestFruit?.name || "Dragon"
        }
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch market trends" });
    }
  });

  // Get recent trades
  app.get("/api/recent-trades", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const trades = await storage.getRecentTrades(limit);
      res.json(trades);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch recent trades" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function getTradeRecommendation(status: string, difference: number): string {
  switch (status) {
    case "fair":
      return "GO FOR IT";
    case "win":
      return "YOU'RE OVERPAYING";
    case "lose":
      return "ASK FOR MORE";
    default:
      return "CALCULATE FIRST";
  }
}
