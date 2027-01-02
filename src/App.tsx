import { Analytics } from "@vercel/analytics/react";
import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { LanguageProvider } from "./i18n";
import { AboutPage } from "./pages/AboutPage";
import { BlogPage } from "./pages/BlogPage";
import { HomePage } from "./pages/HomePage";
import { JiboPage } from "./pages/JiboPage";
import { MusicPage } from "./pages/MusicPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PostPage } from "./pages/PostPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { StoryPage } from "./pages/StoryPage";
import { UsesPage } from "./pages/UsesPage";
import { languageBases } from "./routes";

export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        {Object.values(languageBases).map((base) => (
          <Route path={base || "/"} element={<Layout />} key={base}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="story" element={<StoryPage />} />
            <Route path="jibo" element={<JiboPage />} />
            <Route path="uses" element={<UsesPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="blog/:slug" element={<PostPage />} />
            <Route path="music" element={<MusicPage />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        ))}
      </Routes>
      {/* Counts visits without cookies. What it keeps is told in the privacy page. */}
      <Analytics />
    </LanguageProvider>
  );
}
