function FileDownloadPage() {
  const sampleFiles = [
    { name: 'sample.txt', description: 'Plain text file', size: '1 KB' },
    { name: 'data.csv', description: 'CSV spreadsheet data', size: '2 KB' },
    { name: 'report.pdf', description: 'PDF document', size: '50 KB' },
    { name: 'image.png', description: 'PNG image file', size: '15 KB' },
  ]

  return (
    <div data-testid="file-download-page" style={{ maxWidth: 600, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">File Download</h1>
        <p>Practice downloading files and verifying download completion.</p>
      </div>

      <div className="card">
        <h3 className="mb-2">Available Files</h3>
        <div className="table-container">
          <table data-testid="download-table">
            <thead>
              <tr>
                <th>File Name</th>
                <th>Description</th>
                <th>Size</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {sampleFiles.map((file, i) => (
                <tr key={file.name} data-testid={`download-row-${i}`}>
                  <td data-testid={`file-name-${i}`}>{file.name}</td>
                  <td>{file.description}</td>
                  <td>{file.size}</td>
                  <td>
                    <a
                      href={`/api/files/download/${file.name}`}
                      className="btn btn-primary"
                      style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
                      data-testid={`download-btn-${i}`}
                      download
                    >
                      Download
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-1">Secure Downloads (requires login)</h3>
        <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          These files require authentication. Login first to access them.
        </p>
        <a
          href="/api/files/download-secure/confidential.pdf"
          className="btn btn-outline"
          data-testid="secure-download-btn"
        >
          Download Secure File
        </a>
      </div>
    </div>
  )
}

export default FileDownloadPage
