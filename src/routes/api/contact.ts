import { createFileRoute } from "@tanstack/react-router";
import { handleContactSubmission } from "@/lib/contact";

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const result = await handleContactSubmission(request);
        return Response.json(result.body, { status: result.status });
      },
    },
  },
});
