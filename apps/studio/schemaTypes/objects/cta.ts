import { defineField, defineType } from "sanity";

export default defineType({
  name: "cta",
  title: "Call to Action",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "buttonLabel",
      title: "Button Label",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "buttonUrl",
      title: "Button URL",
      type: "string",
      validation: (Rule) =>
        Rule.required().custom((value) => {
          if (!value) {
            return "Button URL is required";
          }

          const isRelative = value.startsWith("/") || value.startsWith("#");
          const isAbsolute =
            value.startsWith("http://") ||
            value.startsWith("https://") ||
            value.startsWith("mailto:") ||
            value.startsWith("tel:");

          return isRelative || isAbsolute
            ? true
            : "Use a relative path, anchor, or absolute URL.";
        }),
    }),
  ],
});
