import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, statSync } from 'node:fs';
import { basename } from 'node:path';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { output } from './scripts/output.js';
import { ADVENTURE } from './src/game/features.js';

// The music is ~56 MB at full quality; 64 kbps keeps the single file shareable.
function compressMusic(id) {
  const { size, mtimeMs } = statSync(id);
  const dir = 'node_modules/.cache/music';
  const out = `${dir}/${basename(id, '.mp3')}-${size}-${Math.round(mtimeMs)}.mp3`;
  if (!existsSync(out)) {
    mkdirSync(dir, { recursive: true });
    try {
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', id, '-b:a', '64k', out + '.part.mp3']);
      renameSync(out + '.part.mp3', out);
    } catch (error) {
      throw new Error(`Compressing ${basename(id)} needs ffmpeg on the PATH: ${error.message}`);
    }
  }
  return out;
}

// The browser can paint between inline scripts as the standalone HTML streams
// in. The deferred game module reads the assembled URLs after parsing finishes.
function embeddedMedia() {
  const assets = [];
  const types = { mp3: 'audio/mpeg', webp: 'image/webp', png: 'image/png' };
  return {
    name: 'embedded-media',
    apply: 'build',
    enforce: 'pre',
    load(id) {
      const match = id.match(/[/\\]assets[/\\](music|sound|images)[/\\].*\.(mp3|webp|png)$/);
      if (!match) return;
      const file = match[1] === 'music' ? compressMusic(id) : id;
      const data = readFileSync(file).toString('base64');
      const index = assets.push(`data:${types[match[2]]};base64,${data}`) - 1;
      return `export default document.getElementById('loading').assets[${index}];`;
    },
    transformIndexHtml() {
      const total = assets.reduce((sum, url) => sum + url.length, 0);
      const size = 384 * 1024;
      const tags = [];
      let received = 0;
      assets.forEach((url, index) => {
        for (let offset = 0; offset < url.length; offset += size) {
          const chunk = url.slice(offset, offset + size);
          received += chunk.length;
          tags.push({
            tag: 'script',
            injectTo: 'body',
            children: `document.getElementById('loading').addChunk(${index},"${chunk}",${Math.floor(90 * received / total)})`,
          });
        }
      });
      return tags;
    },
  };
}

// Build the site first. Only the play entry should inline the game and its media.
export default defineConfig(({ mode }) => ({
  base: './',
  define: { 'process.env.ADVENTURE': JSON.stringify(process.env.ADVENTURE ?? '') },
  build: {
    outDir: output,
    ...(mode === 'game' && { rollupOptions: { input: 'play/index.html' }, emptyOutDir: false }),
  },
  plugins: [
    mode === 'game' && embeddedMedia(),
    mode === 'game' && viteSingleFile(),
    {
      // Keeps the <!-- adventure --> or <!-- no adventure --> blocks in index.html.
      name: 'adventure-blocks',
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html.replace(/ *<!-- (no )?adventure -->\n(.*?) *<!-- end -->\n/gs,
          (_, without, block) => (ADVENTURE === !without ? block : '')),
      },
    },
    {
      name: 'jersey-license',
      transformIndexHtml(html) {
        const license = readFileSync('src/assets/fonts/OFL.txt', 'utf8');
        return html.replace('</head>', () => `<!--\n${license}\n-->\n</head>`);
      },
    },
  ],
}));
