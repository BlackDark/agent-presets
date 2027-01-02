import { docsSchema } from "@astrojs/starlight/schema";
import { defineCollection } from "astro:content";
import { docs } from "./loader.ts";

export const collections = {
  docs: defineCollection({ loader: docs(), schema: docsSchema() }),
};
