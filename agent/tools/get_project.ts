import { defineTool } from "eve/tools";
import { z } from "zod";
import { findProject, PROJECTS } from "@/lib/profile";

export default defineTool({
  description:
    "Get the details, stack and links for one of Vamsi's projects. Accepts a project name or slug, e.g. 'RAGOps Lab' or 'import-doctor'.",
  inputSchema: z.object({ project: z.string().min(1).max(80) }),
  label: { start: ({ project }) => `Reading about ${project}` },
  execute({ project }) {
    const found = findProject(project);
    if (!found) {
      return { found: false, available: PROJECTS.map((p) => p.name) };
    }
    return { found: true, project: found };
  },
});
