import { HashRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Faqs } from "./pages/Faqs";
import { Home } from "./pages/Home";
import { Legal, NotFound } from "./pages/Legal";
import { Location } from "./pages/Location";
import { Safety } from "./pages/Safety";
import { Tours } from "./pages/Tours";
import { Videos } from "./pages/Videos";

export function App() {
  return (
    // Hash routes stay on the directory URL, so GitHub Pages can serve index.html
    // with 200 at both /american-atv-adventures/ and the custom-domain root.
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tours" element={<Tours />} />
          <Route path="videos" element={<Videos />} />
          <Route path="safety" element={<Safety />} />
          <Route path="about" element={<About />} />
          <Route path="faqs" element={<Faqs />} />
          <Route path="location" element={<Location />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Legal which="privacy" />} />
          <Route path="terms" element={<Legal which="terms" />} />
          <Route path="cookies" element={<Legal which="cookies" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
