import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/company-profile")({
  server: {
    handlers: {
      GET: async () => {
        const { companyProfilePdf } = await import("@/lib/company-profile-pdf");
        return new Response(companyProfilePdf() as BodyInit, {
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": 'attachment; filename="QMEP-Company-Profile.pdf"',
            "Cache-Control": "public, max-age=3600",
            "X-Content-Type-Options": "nosniff",
          },
        });
      },
    },
  },
});
