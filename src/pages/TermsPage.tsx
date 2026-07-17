import LegalDocumentPage from "../components/LegalDocumentPage";
import { useSiteContent } from "../content/SiteContentProvider";

export default function TermsPage() {
  const { content } = useSiteContent();
  const page = content.legalPages.find((item) => item.slug === "tos");
  if (!page) return <main className="legal-page">Terms of service content is temporarily unavailable.</main>;
  return <LegalDocumentPage page={page} />;
}
