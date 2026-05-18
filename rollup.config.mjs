import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';

const production = process.env.BUILD === 'production';

const external = (id) =>
  id === 'lit' ||
  id.startsWith('lit/') ||
  id === '@awesome.me/webawesome' ||
  id.startsWith('@awesome.me/webawesome/');

export default {
  input: {
    'existdb-backup': 'src/existdb-backup.js',
    'existdb-backup-app': 'src/existdb-backup-app.js'
  },
  output: {
    dir: 'dist',
    format: 'es',
    entryFileNames: '[name].js',
    sourcemap: !production
  },
  external,
  plugins: [
    resolve({ browser: true }),
    production &&
      terser({
        ecma: 2022,
        module: true,
        format: { comments: false }
      })
  ]
};
