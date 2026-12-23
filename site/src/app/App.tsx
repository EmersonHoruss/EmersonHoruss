import { HomePage } from "@/pages/home";
import { AppProviders } from "./composition/AppProviders";

export function App() {
  return (
    <AppProviders>
      <HomePage />
    </AppProviders>
  );
}
