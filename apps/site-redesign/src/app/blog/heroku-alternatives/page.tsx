import { GuideArticle, guideMetadata } from "@/components/sections/guide-article";
import { herokuAlternatives } from "@/data/guides";

// Heroku alternatives post from the head-term briefs. A static segment, so it wins over blog/[slug].
export const metadata = guideMetadata(herokuAlternatives);

export default function Page() {
  return <GuideArticle guide={herokuAlternatives} />;
}
