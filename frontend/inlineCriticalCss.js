const Critters = require('critters');
const fs = require('fs');
const path = require('path');

const critters = new Critters({
  // You can customize options here
  path: path.join(__dirname, 'dist'), // Adjust this path to your Vite build directory
  preload: 'swap',
  inlineFonts: true,
});

(async () => {
  const indexPath = path.join(__dirname, 'dist', 'index.html');
  const indexHtml = fs.readFileSync(indexPath, 'utf-8');
  const newHtml = await critters.process(indexHtml);
  fs.writeFileSync(indexPath, newHtml);
})();
