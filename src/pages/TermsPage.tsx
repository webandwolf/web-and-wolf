import LegalDocumentPage from "../components/LegalDocumentPage";
import termsMarkdown from "../content/tos.md?raw";

export default function TermsPage() {
  return <LegalDocumentPage title="Terms of service" markdown={termsMarkdown} />;
}
