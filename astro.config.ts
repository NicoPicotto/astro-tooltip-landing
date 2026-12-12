import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import reveal from "astro-reveal";
import tooltip from "astro-tooltip";

export default defineConfig({
  site: "https://astro-tooltip.nicopicotto.dev",
  integrations: [tailwind(), reveal(), tooltip(), sitemap()],
});
