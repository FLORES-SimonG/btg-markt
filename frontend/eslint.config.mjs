import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tseslint from "typescript-eslint";

const minimumBindingLength = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      tooShort: "Local binding '{{name}}' must contain at least three characters.",
    },
  },
  create(context) {
    return {
      "Program:exit"() {
        const reported = new Set();
        for (const scope of context.sourceCode.scopeManager.scopes) {
          for (const variable of scope.variables) {
            for (const identifier of variable.identifiers) {
              if (
                identifier.name.length < 3 &&
                identifier.name !== "cn" &&
                !reported.has(identifier)
              ) {
                reported.add(identifier);
                context.report({
                  node: identifier,
                  messageId: "tooShort",
                  data: { name: identifier.name },
                });
              }
            }
          }
        }
      },
    };
  },
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{ts,tsx,mts,cts}"],
    extends: [tseslint.configs.strictTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports" },
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        { args: "all", caughtErrors: "all", ignoreRestSiblings: false },
      ],
    },
  },
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    plugins: {
      project: {
        rules: {
          "minimum-binding-length": minimumBindingLength,
        },
      },
    },
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: "error",
    },
    rules: {
      "project/minimum-binding-length": "error",
      "no-restricted-syntax": [
        "error",
        {
          selector: "VariableDeclarator[init.name='console']",
          message:
            "Do not alias or destructure console. Call console.warn or console.error directly.",
        },
      ],
      "no-console": ["error", { allow: ["warn", "error"] }],
      "no-debugger": "error",
      "no-alert": "error",
      "no-eval": "error",
      "no-var": "error",
      "prefer-const": "error",
      eqeqeq: ["error", "always"],
      curly: ["error", "all"],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
