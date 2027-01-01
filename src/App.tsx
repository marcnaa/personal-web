import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { LanguageProvider } from "./i18n";
import { BlogPage } from "./pages/BlogPage";
import { HomePage } from "./pages/HomePage";
import { JiboPage } from "./pages/JiboPage";
import { MusicPage } from "./pages/MusicPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PostPage } from "./pages/PostPage";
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
            <Route path="story" element={<StoryPage />} />
            <Route path="jibo" element={<JiboPage />} />
            <Route path="uses" element={<UsesPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="blog/:slug" element={<PostPage />} />
            <Route path="music" element={<MusicPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        ))}
      </Routes>
    </LanguageProvider>
  );
}
