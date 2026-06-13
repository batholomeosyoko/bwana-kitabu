import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Set worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const PDFReader = ({ fileUrl, onClose }) => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [loading, setLoading] = useState(true);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setLoading(false);
  };

  return (
    <div className="pdf-overlay">
      <div className="pdf-reader">
        {/* Header */}
        <div className="pdf-header">
          <span>📖 Reading</span>
          <div className="pdf-controls">
            <button
              onClick={() => setPageNumber(p => Math.max(1, p - 1))}
              disabled={pageNumber <= 1}
            >
              ← Prev
            </button>
            <span>{pageNumber} / {numPages || '...'}</span>
            <button
              onClick={() => setPageNumber(p => Math.min(numPages, p + 1))}
              disabled={pageNumber >= numPages}
            >
              Next →
            </button>
          </div>
          <button className="pdf-close-btn" onClick={onClose}>✕ Close</button>
        </div>

        {/* PDF Content */}
        <div className="pdf-content">
          {loading && <div className="loading">Loading PDF...</div>}
          <Document
            file={fileUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={(err) => console.error('PDF error:', err)}
          >
            <Page
              pageNumber={pageNumber}
              width={Math.min(window.innerWidth - 64, 800)}
              renderTextLayer={true}
              renderAnnotationLayer={false}
            />
          </Document>
        </div>
      </div>
    </div>
  );
};

export default PDFReader;