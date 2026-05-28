const fs = require('fs');
const code = fs.readFileSync('src/index.css', 'utf-8');
const lines = code.split('\n');
let stack = [];
for (let i = 0; i < lines.length; i++) {
    for (let j = 0; j < lines[i].length; j++) {
        if (lines[i][j] === '{') stack.push({line: i+1, col: j+1});
        else if (lines[i][j] === '}') {
            if (stack.length > 0) stack.pop();
            else console.log(`Unmatched } at line ${i+1}, col ${j+1}`);
        }
    }
}
if (stack.length > 0) {
    console.log(`Unmatched { at line ${stack[stack.length-1].line}, col ${stack[stack.length-1].col}`);
}
