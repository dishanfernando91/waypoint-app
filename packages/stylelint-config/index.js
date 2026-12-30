/** @type {import("stylelint").Config} */
module.exports = {
  // Base: the community-standard ruleset (formatting, modern CSS, kebab-case names).
  extends: ["stylelint-config-standard"],

  // Waypoint-specific rules layered on top of the base.
  rules: {
    // Specificity: keep selectors flat and overridable.
    "declaration-no-important": true,
    "selector-max-id": 0,
    "max-nesting-depth": 3,
    "selector-max-compound-selectors": 4,

    // Consistency: use hex/rgb/hsl values rather than named colours.
    "color-named": "never",

    // Correctness: catch mistakes the base config allows.
    "block-no-empty": true,
    "declaration-block-no-duplicate-properties": true,
    "no-duplicate-selectors": true,
    "unit-no-unknown": true,
    "property-no-unknown": true,

    // Readability: prefer short hex and shorthand properties.
    "color-hex-length": "short",
    "declaration-block-no-redundant-longhand-properties": true,
  },
};
