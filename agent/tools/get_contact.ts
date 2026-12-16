import { defineTool } from "eve/tools";
import { z } from "zod";
import { CONTACT } from "@/lib/profile";

export default defineTool({
  description: "Get how to contact Vamsi: email, LinkedIn, GitHub, portfolio and resume PDF.",
  inputSchema: z.object({}),
  label: { start: () => "Getting Vamsi's contact links" },
  execute() {
    return CONTACT;
  },
});
