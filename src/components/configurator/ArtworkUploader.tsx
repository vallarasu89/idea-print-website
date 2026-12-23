import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Trash2, RefreshCw } from 'lucide-react';
import { apiRequest } from '../../lib/api';
import type { ArtworkFile } from '../../types';

interface ArtworkUploaderProps {
  artwork: ArtworkFile | null;
  onUploaded: (artwork: ArtworkFile | null) => void;
}

const ACCEPTED_EXT = ['pdf', 'png', 'jpg', 'jpeg', 'tif', 'tiff'];

export const ArtworkUploader: React.FC<ArtworkUploaderProps> = ({ artwork, onUploaded }) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setError(null);
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!ACCEPTED_EXT.includes(ext)) {
      setError('Unsupported format. Please upload PDF, PNG, JPG, JPEG, or TIFF.');
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError('File exceeds 50MB maximum limit.');
      return;
    }

    setUploading(true);
    setProgress(35);
    try {
      const formData = new FormData();
      formData.append('file', file);
      setProgress(70);
      const uploaded = await apiRequest<ArtworkFile>('/artworks/upload', {
        method: 'POST',
        body: formData,
      });
      setProgress(100);
      onUploaded(uploaded);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  if (artwork) {
    const isImage = artwork.fileType.startsWith('image/');
    return (
      <div className="border border-emerald-200 bg-emerald-50/50 rounded-xl p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {isImage ? (
              <img
                src={artwork.fileUrl}
                alt={artwork.fileName}
                className="w-14 h-14 rounded-lg object-cover border border-gray-200 bg-white shrink-0"
              />
            ) : (
              <div className="w-14 h-14 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0">
                <FileText className="w-7 h-7 text-brand-600" />
              </div>
            )}
            <div className="min-w-0">
              <p className="font-semibold text-sm text-ink-900 truncate">{artwork.fileName}</p>
              <p className="text-xs text-ink-500">
                {(artwork.fileSize / (1024 * 1024)).toFixed(2)} MB •{' '}
                <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Ready for Prepress Review
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="p-2 text-xs font-medium text-ink-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Replace
            </button>
            <button
              type="button"
              onClick={() => onUploaded(null)}
              className="p-2 text-red-600 bg-white border border-gray-200 rounded-lg hover:bg-red-50"
              aria-label="Remove Artwork"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.png,.jpg,.jpeg,.tif,.tiff"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
        }}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer border-2 border-dashed rounded-xl p-6 text-center transition ${
          dragging
            ? 'border-brand-600 bg-brand-50'
            : 'border-gray-300 bg-gray-50/70 hover:border-brand-600/60 hover:bg-white'
        }`}
      >
        <UploadCloud className="w-8 h-8 text-brand-600 mx-auto mb-2" />
        <p className="text-sm font-semibold text-ink-900">
          {uploading ? `Uploading artwork (${progress}%)...` : 'Drag & drop print artwork or click to browse'}
        </p>
        <p className="text-xs text-ink-500 mt-1">
          Accepted: PDF, PNG, JPG, JPEG, TIFF • Max 50MB • 0.25" bleed recommended
        </p>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.png,.jpg,.jpeg,.tif,.tiff"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
