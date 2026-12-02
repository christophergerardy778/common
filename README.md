# common

Shared schemas and project configuration presets.

## Install locally

From a consuming project, install the packed package:

```sh
npm install @christophergerardy778/common@1.2.1
```

## TypeScript

Extend the Node.js TypeScript defaults and keep project-specific paths in the consuming project:

```json
{
  "extends": "@christophergerardy778/common/tsconfig/base",
  "compilerOptions": {
    "outDir": "./dist"
  },
  "include": ["src/**/*.ts"]
}
```

## ESLint

Use the shared flat config from `eslint.config.js`:

```js
export { default } from "@christophergerardy778/common/eslint";
```

The consuming project needs the ESLint packages declared as peer dependencies by this package. The presets are optional so projects using only shared schemas do not need lint tooling.

## Prettier

Use the shared Prettier config from `prettier.config.js`:

```js
export { default } from "@christophergerardy778/common/prettier";
```

The shared preset groups `@server`, `@core`, and `@ui` imports separately, then third-party and relative imports. The sorter is installed with `common`, so consuming projects do not need a separate sorter dependency. Keep ignore patterns such as `dist` in the consuming project because generated files differ by project.

## Publishing

Run the release checks and publish to GitHub Packages:

```sh
npm run publish:github
```

Validate the build, lint, formatting, and package contents without publishing:

```sh
npm run publish:github -- --dry-run
```
