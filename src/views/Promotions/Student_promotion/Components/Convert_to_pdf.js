import React, { useState } from 'react';

const DocumentConverter = () => {
  const [file, setFile] = useState(null);
  const [pdfLink, setPdfLink] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
  };

  const convertToPdf = async () => {
    if (!file) {
      alert('Please select a file to convert.');
      return;
    }

    const formData = new FormData();
    formData.append('document', file);

    try {
      const response = await fetch('/convert-to-pdf', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        // Assuming the server returns the URL of the converted PDF
        const pdfUrl = await response.text();
        setPdfLink(pdfUrl);
      } else {
        const errorData = await response.json();
        alert(`Conversion error: ${errorData.error}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred during conversion.');
    }
  };

  return (
    <div>
      <h2>Document to PDF Converter</h2>
      <input type="file" accept=".xlsx, .xls, .doc, .docx" onChange={handleFileChange} />
      <button onClick={convertToPdf}>Convert to PDF</button>

      {pdfLink && (
        <div>
          <h3>Converted PDF:</h3>
          <a href={pdfLink} download="converted.pdf">
            Download PDF
          </a>
        </div>
      )}
    </div>
  );
};

export default DocumentConverter;
