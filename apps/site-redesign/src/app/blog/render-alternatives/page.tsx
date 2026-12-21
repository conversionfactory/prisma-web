import { GuideArticle, guideMetadata } from "@/components/sections/guide-article";
import { renderAlternatives } from "@/data/guides";

// Render alternatives post from the head-term briefs. A static segment, so it wins over blog/[slug].
export const metadata = guideMetadata(renderAlternatives);

export default function Page() {
  return <GuideArticle guide={renderAlternatives} />;
}
