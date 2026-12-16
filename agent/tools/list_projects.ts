import { defineTool } from "eve/tools";
import { z } from "zod";
import { PROJECTS } from "@/lib/profile";

export default defineTool({
  description: "List Vamsi's public projects with a one-line summary and stack for each.",
  inputSchema: z.object({}),
  label: { start: () => "Looking up Vamsi's projects" },
  execute() {
    return {
      projects: PROJECTS.map(({ slug, name, oneLiner, stack }) => ({ slug, name, oneLiner, stack })),
    };
  },
});
