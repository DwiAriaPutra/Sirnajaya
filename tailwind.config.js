const config = require("./public/tailwind-config.js");

config.content = [
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
  "./test/**/*.html",
];
config.plugins = [
  require("@tailwindcss/forms"),
  require("@tailwindcss/container-queries"),
];

module.exports = config;