import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import eslint from "@eslint/js";
import checkFile from "eslint-plugin-check-file";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

const workingDirectory = process.cwd();
const sharedConfigDirectory = fileURLToPath(new URL("..", import.meta.url));

const tsconfigRootDir = existsSync(`${workingDirectory}/tsconfig.json`)
  ? workingDirectory
  : sharedConfigDirectory;

export default defineConfig(
  { ignores: ["dist/**"] },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: globals.node,
      parserOptions: {
        projectService: false,
        tsconfigRootDir,
      },
    },
  },
  {
    files: ["src/**/*.ts"],
    plugins: {
      "check-file": checkFile,
    },
    rules: {
      "check-file/filename-naming-convention": [
        "error",
        { "src/**/*.ts": "KEBAB_CASE" },
        { ignoreMiddleExtensions: true },
      ],
    },
  },
  prettierRecommended
);
