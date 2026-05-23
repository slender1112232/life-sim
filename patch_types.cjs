const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'types', 'index.ts');
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/\r\n/g, '\n');

// Add tuitionDebt and investment properties to LifeState
const searchLife = `  lastTransaction: { amount: number, time: number, type: 'income' | 'expense' } | null;
  lastIncomeSurplus: number;
  isPaused: boolean;
  autoFreelance: boolean;
  isRetired: boolean;
  jobProgress: number;
}`;

const replaceLife = `  lastTransaction: { amount: number, time: number, type: 'income' | 'expense' } | null;
  lastIncomeSurplus: number;
  isPaused: boolean;
  autoFreelance: boolean;
  isRetired: boolean;
  jobProgress: number;
  tuitionDebt: number;
  savingsBalance: number;
  savingsDuration: number;
  stocksOwned: Record<string, number>;
  stockPrices: Record<string, number>;
  stockPrevPrices: Record<string, number>;
  stockNewsImpact: { ticker: string; multiplier: number; message: string } | null;
}`;

if (!content.includes(searchLife)) {
  console.error("Could not find searchLife in index.ts!");
  process.exit(1);
}
content = content.replace(searchLife, replaceLife);

content = content.replace(/\n/g, '\r\n');

fs.writeFileSync(filePath, content, 'utf8');
console.log("Successfully patched index.ts!");
