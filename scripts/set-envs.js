const { writeFileSync, mkdirSync } = require('fs');
require('dotenv').config();

const targetPath = './src/environments/environment.ts';
const targetPathDev = './src/environments/environment.development.ts';
const mapBoxKey = process.env['MAPBOX_KEY'];

if (!mapBoxKey) {
  throw new Error('MAPBOX_KEY is not set');
}

const envfileContent = `
export const environment = {
    MAPBOX_KEY: ${mapBoxKey}
}`;

mkdirSync('./src/environments', { recursive: true });

writeFileSync(targetPath, envfileContent);
writeFileSync(targetPathDev, envfileContent);
