import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import Navbar from "./tools/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Notes from "./pages/Notes.jsx";
import notes_list from "./notes/notes_list.jsx";
import pdfSources from "./notes/pdfSources.json";
import PdfViewer from "./tools/PdfViewer.jsx";
import NotFound from "./pages/NotFound.jsx";
import Contact from "./pages/Contact.jsx";
import Work from "./pages/Work.jsx";
import Resume from "./work/resume/ResumePage.jsx";
import Misc from "./pages/Misc.jsx";
import Placeholder from "./pages/Placeholder.jsx";
import work_list from "./work/work_list.jsx";
import misc_list from "./misc/misc_list.jsx";
import Footer from "./tools/Footer.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    document.body.className = isDarkMode ? "dark-mode" : "";
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">
        <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
        <main>
        <Routes>
          <Route path="*" element={<NotFound />} />
          <Route path="/" element={<Home />} />
          <Route path="/notes" element={<Notes />} />
          {Object.entries(pdfSources).map(([id, source]) => (
            <Route key={id} path={`/pdf/${id}`} element={
              <div className="note-container">
                <h1>{source.title}</h1>
                <PdfViewer {...source} />
              </div>
            } />
          ))}
          <Route path="/work" element={<Work />} />
          <Route path="/misc" element={<Placeholder title="Misc" />} />
          <Route path="/contact" element={<Contact darkMode={isDarkMode}/>} />
          {notes_list.map((note, i) => (<>
              <Route path={"/notes/" + i} element={note.element} />
              <Route path={"/notes/" + note.link} element={note.element} />
          </>))}
          <Route path="/notes/latest" element={notes_list[notes_list.length-1].element} />
          {work_list.map((work, index) => (
              <Route key={`${work.link || index}`} path={"/work/" + work.link} element={work.element} />
          ))}
          {misc_list.map(misc => 
              <Route path={"/misc/" + misc.link} element={misc.element} />
          )}
          <Route path="/work/resume" element={<Resume />} />
        </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
