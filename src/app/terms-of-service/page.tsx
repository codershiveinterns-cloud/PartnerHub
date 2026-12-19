import { LegalPage } from "@/components/legal/LegalPage";
import { legalDocs } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

const doc = legalDocs["terms-of-service"];

export const metadata = buildMetadata({ title: doc.title, description: doc.metaDescription, path: "/terms-of-service" });

export default function Page() {
  return <LegalPage doc={doc} />;
}
