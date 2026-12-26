// The ring reads the same list as the rest of the site. Edit content/projects.js.
export { PROJECTS } from "@/content/projects";
import { PROJECTS } from "@/content/projects";

export const IMAGE_FILES = PROJECTS.map((p) => `cards/${p.slug}.webp`);
