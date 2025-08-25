import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const fruits = pgTable("fruits", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  rarity: text("rarity").notNull(), // common, uncommon, rare, legendary, mythical
  tradingValue: decimal("trading_value", { precision: 15, scale: 2 }).notNull(),
  physicalValue: decimal("physical_value", { precision: 15, scale: 2 }).notNull(),
  trend: text("trend").notNull().default("stable"), // up, down, stable
  trendPercentage: decimal("trend_percentage", { precision: 5, scale: 2 }).default("0"),
  image: text("image"),
  description: text("description"),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

export const trades = pgTable("trades", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  offerFruits: jsonb("offer_fruits").notNull(), // array of fruit objects
  requestFruits: jsonb("request_fruits").notNull(), // array of fruit objects
  offerValue: decimal("offer_value", { precision: 15, scale: 2 }).notNull(),
  requestValue: decimal("request_value", { precision: 15, scale: 2 }).notNull(),
  difference: decimal("difference", { precision: 5, scale: 2 }).notNull(),
  status: text("status").notNull(), // fair, win, lose
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFruitSchema = createInsertSchema(fruits).omit({
  id: true,
  lastUpdated: true,
});

export const insertTradeSchema = createInsertSchema(trades).omit({
  id: true,
  createdAt: true,
});

export type InsertFruit = z.infer<typeof insertFruitSchema>;
export type Fruit = typeof fruits.$inferSelect;
export type InsertTrade = z.infer<typeof insertTradeSchema>;
export type Trade = typeof trades.$inferSelect;

export const tradeCalculationSchema = z.object({
  offerFruits: z.array(z.object({
    id: z.string(),
    name: z.string(),
    tradingValue: z.string(),
  })),
  requestFruits: z.array(z.object({
    id: z.string(),
    name: z.string(),
    tradingValue: z.string(),
  })),
});

export type TradeCalculation = z.infer<typeof tradeCalculationSchema>;
