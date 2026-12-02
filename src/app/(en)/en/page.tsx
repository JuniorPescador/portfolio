import { Home } from "@/components/Home";
import { sites } from "@/content/site";

export default function Page() {
  return <Home site={sites.en} />;
}
