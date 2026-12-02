import sortImports from "@trivago/prettier-plugin-sort-imports";

export default {
  plugins: [sortImports],
  importOrder: [
    "^node:",
    "^@server/",
    "^@core/",
    "<THIRD_PARTY_MODULES>",
    "^\\.\\./",
    "^\\./",
  ],
  importOrderParserPlugins: ["typescript", "jsx", "decorators-legacy"],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,
  semi: true,
  bracketSpacing: true,
  endOfLine: "lf",
  trailingComma: "es5",
  useTabs: false,
  tabWidth: 2,
};
