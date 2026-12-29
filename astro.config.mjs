import { defineConfig } from "astro/config";
import { rehypeHeadingIds } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// $$...$$ written on one line is display math, as it always was in these notes.
// remark-math treats it as inline, so check the source and correct the class.
function remarkDisplayMath() {
  const visit = (node, source) => {
    if (
      node.type === "inlineMath" &&
      source.startsWith("$$", node.position.start.offset)
    ) {
      node.data.hProperties.className = ["language-math", "math-display"];
    }
    node.children?.forEach((child) => visit(child, source));
  };
  return (tree, file) => visit(tree, String(file.value));
}

// Makes every section title a link to itself.
function rehypeSectionLinks() {
  return (tree) => {
    for (const node of tree.children) {
      if (node.tagName !== "h2") continue;
      node.children = [
        {
          type: "element",
          tagName: "a",
          properties: { href: `#${node.properties.id}`, className: ["anchor"] },
          children: node.children,
        },
      ];
    }
  };
}

// Astro configuration
export default defineConfig({
  site: "https://www.onuronel.dev",
  integrations: [icon(), sitemap()],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    remarkPlugins: [remarkMath, remarkDisplayMath],
    rehypePlugins: [rehypeKatex, rehypeHeadingIds, rehypeSectionLinks],
  },
});
