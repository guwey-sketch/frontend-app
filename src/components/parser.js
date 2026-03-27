const fs = require('fs');
const path = require('path');

function parseFile(filename) {
  const filePath = path.resolve(filename);
  const fileContent = fs.readFileSync(filePath, 'utf8');
  
  const lines = fileContent.split('\n');
  const ast = [];
  let currentFunction = null;
  
  lines.forEach((line) => {
    const trimmedLine = line.trim();
    
    if (trimmedLine.startsWith('function')) {
      const functionName = trimmedLine.match(/\w+/g)[1];
      currentFunction = { name: functionName, parameters: [] };
      ast.push({ type: 'function', node: currentFunction });
    } else if (trimmedLine.startsWith('return')) {
      const expression = trimmedLine.match(/return\s+(.*)/)[1];
      if (currentFunction) {
        currentFunction.returnStatement = expression;
      }
    } else if (trimmedLine.match(/\w+\s*\(/)) {
      const parameterList = trimmedLine.match(/\w+\s*\(/)[0];
      const parameterNames = parameterList.split(/\s*,\s*/).map((param) => param.trim());
      if (currentFunction) {
        currentFunction.parameters = parameterNames;
      }
    } else if (trimmedLine.match(/return\s*\w+/)) {
      const expression = trimmedLine.match(/return\s*(\w+)/)[1];
      if (currentFunction) {
        currentFunction.returnStatement = expression;
      }
    }
  });
  
  return ast;
}

module.exports = { parseFile };