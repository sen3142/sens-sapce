# Sen's Space

A personal notebook built with Astro for short notes, ideas in progress, longer articles, and open-source project write-ups.

## Run locally

Use Node.js 22.23.4 or newer.

    npm install
    npm run dev

The development site runs at http://localhost:4321.

## Useful commands

| Command | Purpose |
| --- | --- |
| npm run dev | Start the local development server |
| npm run build | Generate the static site in dist/ |
| npm run preview | Preview the production build locally |

## Add content

Create a Markdown file in src/content/posts/. Every entry needs a title, short description, publication date, and category.

    ---
    title: "A useful title"
    description: "A short summary for the list and page metadata."
    pubDate: 2026-11-28
    category: "Notes"
    tags: ["Astro", "Ideas"]
    ---

Use one of these categories:

- Notes for short references, observations, and working ideas.
- Articles for longer explanations and essays.
- Projects for builds that are ready to share.

Entries are listed by publication date. Set draft: true to keep an entry out of the site. Change it to false or remove it when the entry is ready to publish.

Project entries can also include repositoryUrl, demoUrl, techStack, status, and license fields. Add links only when those destinations are ready to share.

Mathematics uses remark-math and rehype-katex. The shared article layout loads KaTeX's stylesheet and supports responsive equations. Markdown stays UTF-8, and the shared page layout declares UTF-8 for every route.
