import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';

export default {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/ck-webcomponents-library/ck-webcomponents-library.js',
      format: 'umd',
      name: 'WebComponentLibrary/ck-webcomponents-library',
      sourcemap: true
    },
    {
      file: 'dist/ck-webcomponents-library/ck-webcomponents-library.esm.js',
      format: 'es',
      sourcemap: true
    },
    {
      file: 'dist/ck-webcomponents-library/ck-webcomponents-library.min.js',
      format: 'umd',
      name: 'WebComponentLibrary/ck-webcomponents-library',
      plugins: [terser()],
      sourcemap: true
    }
  ],
  plugins: [
    resolve(),
    typescript({
      declaration: true,
      declarationDir: 'dist',
      rootDir: 'src'
    })
  ]
};
