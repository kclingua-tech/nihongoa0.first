import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import * as esbuild from 'esbuild';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const exportDir = path.join(rootDir, 'export');
const exportAssetsDir = path.join(exportDir, 'assets', 'aistudio');

console.log('1. Building Vite CSS/dist bundle...');
execSync('npx vite build', { stdio: 'inherit', cwd: rootDir });

// Find compiled CSS file from dist/assets
const distAssetsDir = path.join(distDir, 'assets');
const cssFiles = fs
  .readdirSync(distAssetsDir)
  .filter((f) => f.endsWith('.css'));

if (cssFiles.length === 0) {
  throw new Error('No compiled CSS file found in dist/assets');
}

const cssContent = cssFiles
  .map((f) => fs.readFileSync(path.join(distAssetsDir, f), 'utf8'))
  .join('\n');

console.log('2. Bundling React app as standalone IIFE script...');
const jsResult = await esbuild.build({
  entryPoints: [path.join(rootDir, 'src', 'main.tsx')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  loader: {
    '.css': 'empty',
  },
  write: false,
});

const jsContent = jsResult.outputFiles[0].text;

console.log('3. Generating self-contained export/index.html...');
const templateHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

let finalHtml = templateHtml.replace(
  '<script type="module" src="/src/main.tsx"></script>',
  ''
);

finalHtml = finalHtml.replace('</head>', () => `<style>${cssContent}</style>\n  </head>`);
finalHtml = finalHtml.replace('</body>', () => `<script>${jsContent}</script>\n  </body>`);

fs.mkdirSync(exportAssetsDir, { recursive: true });
fs.writeFileSync(path.join(exportDir, 'index.html'), finalHtml, 'utf8');

// Copy only the active character/person illustrations used by the lesson
const requiredImages = [
  'IMG_7382_e0182be9.jpeg',
  'IMG_9804_72d67ac9.png',
];

for (const img of requiredImages) {
  const srcPath = path.join(rootDir, 'public', 'assets', 'aistudio', img);
  const destPath = path.join(exportAssetsDir, img);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
  } else {
    console.warn(`Warning: missing image ${srcPath}`);
  }
}

const htmlKb = (Buffer.byteLength(finalHtml, 'utf8') / 1024).toFixed(1);
console.log(`Done! Export ready at export/index.html (${htmlKb} KB) + export/assets/aistudio/`);
