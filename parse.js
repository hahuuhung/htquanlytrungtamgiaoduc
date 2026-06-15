const fs = require('fs');
const path = require('path');

const filePath = "C:\\Users\\Administrator\\.gemini\\antigravity-ide\\brain\\f2ddda7b-3c34-44d7-bfc0-f84a2733b016\\.system_generated\\steps\\88\\content.md";
const content = fs.readFileSync(filePath, 'utf8');

let output = "File length: " + content.length + "\n";

const keywords = ["gemini", "genai", "chat", "assistant", "ai", "marked", "recharts", "google", "chatbot"];

keywords.forEach(kw => {
  const regex = new RegExp(kw, 'gi');
  let match;
  let count = 0;
  let firstIdx = -1;
  while ((match = regex.exec(content)) !== null) {
    if (count === 0) firstIdx = match.index;
    count++;
  }
  output += "Keyword '" + kw + "': " + count + " matches\n";
  if (count > 0) {
    const start = Math.max(0, firstIdx - 50);
    const end = Math.min(content.length, firstIdx + 150);
    output += "  Snippet: " + content.substring(start, end).replace(/\n/g, ' ') + "\n";
  }
});

fs.writeFileSync("C:\\Users\\Administrator\\.gemini\\antigravity-ide\\brain\\f2ddda7b-3c34-44d7-bfc0-f84a2733b016\\output.txt", output, 'utf8');
console.log("Analysis written to brain folder");
