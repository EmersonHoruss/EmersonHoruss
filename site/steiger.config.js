import fsd from "@feature-sliced/steiger-plugin";
import { defineConfig } from "steiger";

export default defineConfig([
  ...fsd.configs.recommended,
  {
    rules: {
      // This is a single-page portfolio: every widget and feature has exactly one consumer by design.
      // Merging them into pages/home to satisfy this rule would undo the modular structure.
      "fsd/insignificant-slice": "off",
    },
  },
]);
