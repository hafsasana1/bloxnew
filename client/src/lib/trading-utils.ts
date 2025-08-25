export function formatValue(value: number): string {
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(1)}B`;
  } else if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  } else if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  } else {
    return value.toString();
  }
}

export function calculateTradeDifference(offerValue: number, requestValue: number): number {
  if (requestValue === 0) return 0;
  return ((offerValue - requestValue) / requestValue) * 100;
}

export function isTradeWithinRule(difference: number): boolean {
  return Math.abs(difference) <= 40;
}

export function getTradeStatus(difference: number): 'fair' | 'win' | 'lose' {
  if (Math.abs(difference) <= 40) {
    return 'fair';
  } else if (difference > 40) {
    return 'win'; // You're offering too much
  } else {
    return 'lose'; // You're offering too little
  }
}

export function getTradeRecommendation(status: string): string {
  switch (status) {
    case 'fair':
      return 'GO FOR IT';
    case 'win':
      return "YOU'RE OVERPAYING";
    case 'lose':
      return 'ASK FOR MORE';
    default:
      return 'CALCULATE FIRST';
  }
}

export function getRarityMultiplier(rarity: string): number {
  switch (rarity) {
    case 'mythical': return 5;
    case 'legendary': return 4;
    case 'rare': return 3;
    case 'uncommon': return 2;
    default: return 1;
  }
}
