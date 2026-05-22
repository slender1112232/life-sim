const fs = require('fs');
const path = require('path');

const logPath = 'C:\\\\Users\\\\Administrator\\\\.gemini\\\\antigravity\\\\brain\\\\cf42af57-4a6a-430a-bb73-f34812d846dc\\\\.system_generated\\\\logs\\\\transcript.jsonl';
if (!fs.existsSync(logPath)) {
  console.error('Log file does not exist at ' + logPath);
  process.exit(1);
}

const fileLines = fs.readFileSync(logPath, 'utf8').split('\n');

let part1 = '';
let part2 = '';

for (const line of fileLines) {
  if (!line.trim()) continue;
  try {
    const obj = JSON.parse(line);
    // Look for MODEL response containing view_file output
    if (obj.type === 'VIEW_FILE' && obj.status === 'DONE') {
      const content = obj.content || '';
      if (content.includes('File Path:') && content.includes('GameContext.tsx')) {
        // We need to parse out the file content.
        // The lines are formatted as "<line_number>: <original_line>"
        const originalLines = [];
        const linesArray = content.split('\n');
        let startParsing = false;
        for (const l of linesArray) {
          if (l.startsWith('Showing lines')) {
            startParsing = true;
            continue;
          }
          if (l.startsWith('The above content')) {
            startParsing = false;
            continue;
          }
          if (startParsing && l.trim()) {
            const match = l.match(/^\d+:\s?(.*)$/);
            if (match) {
              originalLines.push(match[1]);
            } else if (l.match(/^\d+:$/)) {
              originalLines.push('');
            }
          }
        }
        
        const fileContent = originalLines.join('\n');
        if (content.includes('Showing lines 1 to 800')) {
          part1 = fileContent;
          console.log('Found part 1, length:', fileContent.length);
        } else if (content.includes('Showing lines 800 to 1597')) {
          part2 = fileContent;
          console.log('Found part 2, length:', fileContent.length);
        }
      }
    }
  } catch (e) {
    console.error('Error parsing line:', e);
  }
}

if (part1 && part2) {
  const fullContent = part1 + '\n' + part2;
  const targetPath = path.join(__dirname, 'src', 'contexts', 'GameContext.tsx');
  fs.writeFileSync(targetPath, fullContent, 'utf8');
  console.log('Successfully recovered GameContext.tsx! Total length:', fullContent.length);
} else {
  console.error('Failed to recover both parts. Part 1 found:', !!part1, 'Part 2 found:', !!part2);
}
