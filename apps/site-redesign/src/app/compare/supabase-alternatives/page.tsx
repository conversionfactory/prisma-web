import { GuideArticle, guideMetadata } from "@/components/sections/guide-article";
import { supabaseAlternatives } from "@/data/guides";

// Supabase-leaver page from the head-term briefs. A static segment, so it wins over the compare/[slug] starter route.
export const metadata = guideMetadata(supabaseAlternatives);

export default function Page() {
  return <GuideArticle guide={supabaseAlternatives} />;
}
