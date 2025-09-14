const { execSync } = require('child_process');
const path = require('path');

console.log('🌱 Starting database population...');

try {
  // Compile TypeScript
  console.log('📦 Compiling TypeScript...');
  execSync('npx tsc', { stdio: 'inherit', cwd: path.join(__dirname, '..') });

  // Run the population script
  console.log('🍽️ Populating recipes...');
  execSync('node dist/scripts/populateRecipes.js', { 
    stdio: 'inherit', 
    cwd: path.join(__dirname, '..') 
  });

  console.log('✅ Database population completed successfully!');
} catch (error) {
  console.error('❌ Error populating database:', error.message);
  process.exit(1);
}
