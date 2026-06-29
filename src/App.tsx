import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { LanguageProvider } from "./i18n";
import { HomePage } from "./pages/HomePage";
import { MusicPage } from "./pages/MusicPage";
import { StoryPage } from "./pages/StoryPage";

export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="story" element={<StoryPage />} />
          <Route path="music" element={<MusicPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </LanguageProvider>
  );
}
