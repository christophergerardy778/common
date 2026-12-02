# common

Shared schemas and project configuration presets.

## Install locally

From a consuming project, install the packed package:

```sh
npm install ../common/common-1.1.3.tgz
```

## TypeScript

Extend the Node.js TypeScript defaults and keep project-specific paths in the consuming project:

```json
{
  "extends": "common/tsconfig/base",
  "compilerOptions": {
    "outDir": "./dist"
  },
  "include": ["src/**/*.ts"]
}
```

## ESLint

Use the shared flat config from `eslint.config.js`:

```js
export { default } from "common/eslint";
```

The consuming project needs the ESLint packages declared as peer dependencies by this package. The presets are optional so projects using only shared schemas do not need lint tooling.

## Prettier

Use the shared Prettier config from `prettier.config.js`:

```js
export { default } from "common/prettier";
```

Keep ignore patterns such as `dist` in the consuming project because generated files differ by project.
