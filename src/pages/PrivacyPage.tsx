import LegalDocumentPage from "../components/LegalDocumentPage";
import privacyMarkdown from "../content/privacy.md?raw";

export default function PrivacyPage() {
  return <LegalDocumentPage title="Privacy policy" markdown={privacyMarkdown} />;
}
