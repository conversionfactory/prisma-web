import { GuideArticle, guideMetadata } from "@/components/sections/guide-article";
import { firebaseToPostgresql } from "@/data/guides";

// Firebase to PostgreSQL guide from the head-term briefs.
export const metadata = guideMetadata(firebaseToPostgresql);

export default function Page() {
  return <GuideArticle guide={firebaseToPostgresql} />;
}
