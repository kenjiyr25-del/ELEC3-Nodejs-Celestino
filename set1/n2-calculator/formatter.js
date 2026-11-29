/*
-jjjk
*/

const symbols = {
  add: "+",
  subtract: "-",
  multiply: "*",
  divide: "/",
};

const modes = {
  add: "addition",
  subtract: "subtraction",
  multiply: "multiplication",
  divide: "division",
  average: "average",
};

function formatResult(operation, numbers, result) {
  // Round to avoid long decimals such as 0.30000000000000004
  const shown = Number.isInteger(result) ? result : Number(result.toFixed(4));

  if (operation === "average") {
    return `average(${numbers.join(", ")}) = ${shown}`;
  }
  return `${numbers[0]} ${symbols[operation]} ${numbers[1]} = ${shown}`;
}

function formatOutput(operation, numbers, result) {
  return (
    `=== CALCULATOR by JJJK ===\n` +
    `${modes[operation]} mode\n\n` +
    formatResult(operation, numbers, result)+
    `\n`
    
  );
}

function formatError(message) {
  return `Error: ${message}`;
}

module.exports = { formatResult, formatOutput, formatError };