// Copies the game files next to main.js, so they are packed inside the app.
const fs = require('node:fs'), { join } = require('node:path');
const from = join(__dirname, '..', '..'), to = join(__dirname, 'game');
fs.rmSync(to, { recursive: true, force: true });
for (const name of ['index.html', 'assets', 'CREDITS.txt']) fs.cpSync(join(from, name), join(to, name), { recursive: true });
