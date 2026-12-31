import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

import { fetchLinkMetadata } from "./link-meta.server";

export const fetchLinkMetadataFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ url: z.string().max(2_048) }).parse(input))
  .handler(async ({ data }) => {
    try {
      return await fetchLinkMetadata(data.url);
    } catch {
      let domain = "";
      try {
        domain = new URL(data.url).hostname.replace(/^www\./i, "").slice(0, 253);
      } catch {
        // Keep the safe empty domain for malformed input.
      }
      return { title: null, image: null, domain };
    }
  });