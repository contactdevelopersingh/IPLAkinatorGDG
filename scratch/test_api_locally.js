const { runEngine } = require('../lib/engine/index.js');

try {
  const gameState = {
    history: [],
    forceGuess: false,
    maxQuestions: 12
  };
  
  const result = runEngine(gameState, null, []);
  console.log("✅ Core Engine compiled and executed successfully!");
  console.log("Decision Action:", result.action);
  console.log("Total Candidates Left:", result.candidatesLeft);
  console.log("Top Suggested Questions count:", result.candidates ? result.candidates.length : 0);
  if (result.candidates && result.candidates.length > 0) {
    console.log("Top Question Phrasing:", result.candidates[0].ph);
  }
} catch (e) {
  console.error("❌ Core Engine compilation failed:", e);
  process.exit(1);
}
