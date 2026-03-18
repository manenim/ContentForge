import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { studioEnv } from "./env";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "default",
  title: studioEnv.projectTitle,

  projectId: studioEnv.projectId,
  dataset: studioEnv.dataset,

  plugins: [
    structureTool(),
    visionTool(),
    presentationTool({
      previewUrl: {
        origin: studioEnv.previewOrigin,
        previewMode: {
          enable: "/api/draft",
          disable: "/api/disable-draft",
        },
      },
    }),
  ],

  schema: {
    types: schemaTypes,
  },
});
