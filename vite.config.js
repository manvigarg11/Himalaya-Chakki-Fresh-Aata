import { readFileSync } from "node:fs";

export default {
  base: "./",
  build: { assetsInlineLimit: 10000000 },
  plugins: [{
    name: "react-entry",
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        if (ctx.path !== "/index.html" && ctx.path !== "/") return html;
        return readFileSync(new URL("./template.html", import.meta.url), "utf8");
      }
    }
  }]
};
