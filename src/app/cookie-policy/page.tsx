import { LegalPage } from "@/components/legal/LegalPage";
import { legalDocs } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

const doc = legalDocs["cookie-policy"];

export const metadata = buildMetadata({ title: doc.title, description: doc.metaDescription, path: "/cookie-policy" });

export default function Page() {
  return <LegalPage doc={doc} />;
}
