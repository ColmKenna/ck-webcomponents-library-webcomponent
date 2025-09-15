# ck-webcomponents-library

The CK Web Components Library ships the `<ck-webcomponents-library>` custom element, built with TypeScript and Rollup for easy reuse in any project. It includes TypeScript typings, modern build outputs, and tooling so you can extend the library with additional components.

## Features

- Native web component implemented with the Custom Elements API
- TypeScript source with generated declaration files
- UMD, ESM, and minified bundles for flexible distribution
- Ready-to-run Rollup build and Jest testing setup
- Published through the `@colmkenna` GitHub Packages scope

## Installation

### GitHub Packages

Authenticate with the GitHub Packages registry for the `@colmkenna` scope in your `.npmrc`:

```ini
@colmkenna:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

Then install the component:

```bash
npm install @colmkenna/ck-webcomponents/ck-webcomponents-library
```

### CDN

Use the prebuilt bundle from a CDN such as UNPKG:

```html
<script src="https://unpkg.com/@colmkenna/ck-webcomponents/ck-webcomponents-library@latest/dist/ck-webcomponents-library/ck-webcomponents-library.min.js"></script>
```

## Usage

Import and register the component in your application code:

```javascript
import '@colmkenna/ck-webcomponents/ck-webcomponents-library';
// or import the class directly
import { CkWebcomponentsLibrary } from '@colmkenna/ck-webcomponents/ck-webcomponents-library';
```

Use the element in HTML:

```html
<!-- Basic usage -->
<ck-webcomponents-library></ck-webcomponents-library>

<!-- Custom greeting -->
<ck-webcomponents-library name="Developer"></ck-webcomponents-library>

<!-- Custom greeting and color -->
<ck-webcomponents-library name="Developer" color="#ff6b6b"></ck-webcomponents-library>
```

### Attributes

| Attribute | Type   | Default | Description                                   |
|-----------|--------|---------|-----------------------------------------------|
| `name`    | string | `World` | Sets the name used inside the greeting text. |
| `color`   | string | `#333`  | Overrides the accent color of the message.   |

### Properties

```javascript
const component = document.querySelector('ck-webcomponents-library');
component.name = 'New Name';
component.color = '#005fcc';
```

## Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start Rollup in watch mode:
   ```bash
   npm run dev
   ```
3. Build production bundles:
   ```bash
   npm run build
   ```
4. Serve the compiled assets locally:
   ```bash
   npm run serve
   ```

### Project Structure

```
src/
  components/
    ck-webcomponents-library/
      ck-webcomponents-library.ts
      ck-webcomponents-library.styles.ts
  index.ts

tests/
  ck-webcomponents-library/
    ck-webcomponents-library.test.ts
```

### Testing

Run the Jest test suite:

```bash
npm test
# Watch mode
npm run test:watch
# Coverage report
npm run test:coverage
```

### Linting & Formatting

```bash
npm run lint        # ESLint checks
npm run lint:fix    # ESLint with auto-fix
npm run format      # Prettier formatting
npm run format:check
```

## Publishing

Choose between GitHub Actions or manual publishing when you're ready to release.

### GitHub Actions

Create a GitHub personal access token with `packages:write` and store it as `NPM_TOKEN` in the repository secrets to enable automatic publishing on release.

### Manual Publishing

```bash
npm run build
npm login --scope=@colmkenna --registry=https://npm.pkg.github.com
npm publish
```

## Repository & Support

- Repository: https://github.com/ColmKenna/ck-webcomponents-library-webcomponent
- Issues: https://github.com/ColmKenna/ck-webcomponents-library-webcomponent/issues

## License

MIT © Colm Kenna
