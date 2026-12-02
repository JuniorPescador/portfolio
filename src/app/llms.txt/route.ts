import { sites } from "@/content/site";
import { llmsResponse } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  return llmsResponse(sites.pt);
}
