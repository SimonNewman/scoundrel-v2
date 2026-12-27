import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, statSync } from 'node:fs';
import { basename } from 'node:path';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig({
  plugins: [
    {
      // The music is ~56 MB at full quality; 64 kbps keeps the single file shareable.
      name: 'compress-music',
      apply: 'build',
      enforce: 'pre',
      load(id) {
        if (!/[/\\]assets[/\\]music[/\\][^/\\]+\.mp3$/.test(id)) return;
        const { size, mtimeMs } = statSync(id);
        const dir = 'node_modules/.cache/music';
        const out = `${dir}/${basename(id, '.mp3')}-${size}-${Math.round(mtimeMs)}.mp3`;
        if (!existsSync(out)) {
          mkdirSync(dir, { recursive: true });
          try {
            execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', id, '-b:a', '64k', out + '.part.mp3']);
          } catch (error) {
            throw new Error(`Compressing ${basename(id)} needs ffmpeg on the PATH: ${error.message}`);
          }
          renameSync(out + '.part.mp3', out);
        }
        const data = readFileSync(out).toString('base64');
        return `export default ${JSON.stringify('data:audio/mpeg;base64,' + data)};`;
      },
    },
    viteSingleFile(),
    {
      name: 'jersey-license',
      transformIndexHtml(html) {
        const license = readFileSync('src/assets/fonts/OFL.txt', 'utf8');
        return html.replace('</head>', () => `<!--\n${license}-->\n</head>`);
      },
    },
  ],
});
