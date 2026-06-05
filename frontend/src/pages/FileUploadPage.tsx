import { useState, useRef, DragEvent } from 'react'

function FileUploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [result, setResult] = useState<{ success: boolean; message: string; data?: any } | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDrag = (e: DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true)
    else if (e.type === 'dragleave') setDragActive(false)
  }

  const handleDrop = (e: DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleUpload = async () => {
    if (!file) return
    setUploading(true)
    setResult(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/files/upload', { method: 'POST', body: formData })
      const data = await res.json()
      setResult(data)
    } catch {
      setResult({ success: false, message: 'Upload failed. Network error.' })
    } finally {
      setUploading(false)
    }
  }

  return (
    <div data-testid="file-upload-page" style={{ maxWidth: 600, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">File Upload</h1>
        <p>Practice uploading files via drag-and-drop or file picker.</p>
      </div>

      <div className="card">
        <div
          className={`${dragActive ? 'alert-info' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          style={{ border: `2px dashed ${dragActive ? 'var(--primary)' : 'var(--gray-300)'}`, borderRadius: 'var(--radius)', padding: '3rem 1rem', textAlign: 'center', cursor: 'pointer', background: dragActive ? '#eef2ff' : 'var(--gray-50)' }}
          data-testid="drop-zone"
        >
          <p style={{ fontSize: '1.1rem', color: 'var(--gray-700)' }}>
            {file ? `Selected: ${file.name}` : 'Drag & drop a file here, or click to select'}
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: '0.5rem' }}>
            Allowed: PDF, TXT, CSV, PNG, JPG, GIF, DOC, DOCX, XLSX (max 10MB)
          </p>
          <input
            type="file"
            ref={inputRef}
            onChange={handleFileChange}
            style={{ display: 'none' }}
            data-testid="file-input"
            accept=".pdf,.txt,.csv,.png,.jpg,.jpeg,.gif,.doc,.docx,.xlsx"
          />
        </div>

        {file && (
          <div className="mt-2 alert alert-info" data-testid="file-info">
            <strong>File:</strong> {file.name} ({(file.size / 1024).toFixed(1)} KB) — Type: {file.type || 'unknown'}
          </div>
        )}

        <button
          className="btn btn-primary mt-2"
          onClick={handleUpload}
          disabled={!file || uploading}
          data-testid="upload-btn"
          style={{ width: '100%' }}
        >
          {uploading ? 'Uploading...' : 'Upload File'}
        </button>

        {result && (
          <div className={`mt-2 alert ${result.success ? 'alert-success' : 'alert-danger'}`} data-testid="upload-result">
            {result.message}
            {result.data && <div className="mt-1"><code>{JSON.stringify(result.data, null, 2)}</code></div>}
          </div>
        )}
      </div>
    </div>
  )
}

export default FileUploadPage
