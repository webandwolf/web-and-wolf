import LegalDocumentPage from "../components/LegalDocumentPage";
import { useSiteContent } from "../content/SiteContentProvider";

export default function PrivacyPage() {
  const { content } = useSiteContent();
  const page = content.legalPages.find((item) => item.slug === "privacy");
  if (!page) return <main className="legal-page">Privacy policy content is temporarily unavailable.</main>;
  return <LegalDocumentPage page={page} />;
}
