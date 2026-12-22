import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import workerUrl from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export default function PdfDocument({ src }) {
  const container = useRef(null);
  const [width, setWidth] = useState(0);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width));
    });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container}>
      {total > 1 && (
        <div className="pdf-controls">
          <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          <span aria-live="polite">Page {page} of {total}</span>
          <button type="button" disabled={page === total} onClick={() => setPage(page + 1)}>
            Next
          </button>
        </div>
      )}
      <Document
        suspense={false}
        file={src}
        onLoadSuccess={({ numPages }) => setTotal(numPages)}
        onItemClick={({ pageNumber }) => setPage(pageNumber)}
        externalLinkTarget="_blank"
        error="Unable to display this PDF. Use the link below to access the file."
      >
        {width > 0 && <Page suspense={false} pageNumber={page} width={width} />}
      </Document>
    </div>
  );
}
