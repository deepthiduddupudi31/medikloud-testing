import globals from "globals";
import pluginJs from "@eslint/js";
import pluginJest from "eslint-plugin-jest";

export default [
    { languageOptions: { globals: globals.node } },
    pluginJs.configs.recommended,
    {
        files: ["**/*.test.js"],
        ...pluginJest.configs['flat/recommended'],
    }
];
