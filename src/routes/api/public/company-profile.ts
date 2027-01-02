import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/company-profile")({
  server: {
    handlers: {
      GET: async () => {
        const headers = {
          "Content-Type": "application/pdf",
          "Content-Disposition": 'attachment; filename="QMEP-Company-Profile.pdf"',
          // Short cache so an admin upload/revert shows up quickly.
          "Cache-Control": "public, max-age=60, must-revalidate",
          "X-Content-Type-Options": "nosniff",
        };
        // Admin-uploaded profile wins; otherwise the generated PDF.
        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data, error } = await supabaseAdmin.storage
            .from("site-media")
            .download("company-profile/QMEP-Company-Profile.pdf");
          if (!error && data && data.size > 0) {
            return new Response(data, { headers });
          }
        } catch {
          // Storage unavailable: fall through to the generated PDF.
        }
        const { companyProfilePdf } = await import("@/lib/company-profile-pdf");
        return new Response(companyProfilePdf() as BodyInit, { headers });
      },
    },
  },
});
