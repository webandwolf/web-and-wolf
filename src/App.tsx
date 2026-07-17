import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./app/router";
import { ThemeProvider } from "./components/ThemeProvider";
import { ContentStatus, SiteContentProvider } from "./content/SiteContentProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SiteContentProvider>
        <ContentStatus />
        {children}
      </SiteContentProvider>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProviders>
  );
}
