export type PostCategory = "Notes" | "Articles" | "Projects";

const routes: Record<PostCategory, string> = {
  Notes: "notes",
  Articles: "articles",
  Projects: "projects",
};

export function sectionHref(category: PostCategory): string {
  return "/" + routes[category] + "/";
}

export function postHref(category: PostCategory, id: string): string {
  return sectionHref(category) + id + "/";
}

export function tagSlug(tag: string): string {
  return tag
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function tagHref(tag: string): string {
  return "/tags/" + tagSlug(tag) + "/";
}

export function isVisiblePost(post: { draft: boolean }): boolean {
  return !post.draft;
}
