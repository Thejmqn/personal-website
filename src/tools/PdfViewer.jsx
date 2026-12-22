import { lazy, Suspense } from "react";
import "./PdfViewer.css";

const PdfDocument = lazy(() => import("./PdfDocument"));

export default function PdfViewer({ src, title }) {
  const external = src.startsWith("https://");
  return (
    <section className="pdf-viewer" aria-label={title}>
      <Suspense fallback="Loading PDF…">
        <PdfDocument key={src} src={src} />
      </Suspense>
      <a href={src} download={!external} target="_blank" rel="noopener noreferrer">
        {external ? "Open original PDF" : "Download PDF"}
      </a>
    </section>
  );
}
