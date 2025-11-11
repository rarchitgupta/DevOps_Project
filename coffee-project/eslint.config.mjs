import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import prettier from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js, prettier },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
    rules: {
      "no-undef": "off",
      "no-unused-vars": "off",
      "prettier/prettier": "error",
    },
  },
  prettierConfig,
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
]);
