const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'types', 'index.ts');
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/\r\n/g, '\n');

const searchStr = `  jobProgress: number;
  tuitionDebt: number;
}`;

const replaceStr = `  jobProgress: number;
  tuitionDebt: number;
  savingsBalance: number;
  savingsDuration: number;
  stocksOwned: Record<string, number>;
  stockPrices: Record<string, number>;
  stockPrevPrices: Record<string, number>;
  stockNewsImpact: { ticker: string; multiplier: number; message: string } | null;
}`;

if (!content.includes(searchStr)) {
  console.error("Could not find target block in index.ts!");
  process.exit(1);
}

content = content.replace(searchStr, replaceStr);
content = content.replace(/\n/g, '\r\n');

fs.writeFileSync(filePath, content, 'utf8');
console.log("Successfully patched index.ts!");
