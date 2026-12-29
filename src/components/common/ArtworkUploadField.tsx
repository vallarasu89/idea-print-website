import React, { useState } from 'react';
import { UploadCloud, FileText } from 'lucide-react';

export interface UploadedArtwork {
  name: string;
  previewUrl?: string;
}

export interface ArtworkUploadFieldProps {
  label?: string;
  required?: boolean;
  value: UploadedArtwork | null;
  onChange: (file: UploadedArtwork | null) => void;
  error?: string;
}

export const ArtworkUploadField: React.FC<ArtworkUploadFieldProps> = ({
  label = 'UPLOAD ARTWORK',
  required = false,
  value,
  onChange,
  error,
}) => {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div>
      <div className="text-xs font-bold text-slate-800 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </div>

      <label className="block p-4 bg-slate-50 hover:bg-sky-50/40 rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#0284c7] text-center cursor-pointer transition-colors">
        <UploadCloud className="w-5 h-5 text-[#0284c7] mx-auto mb-1" />
        <div className="text-xs font-bold text-slate-800">
          Click to upload PNG, JPG, PDF, AI, or PSD
        </div>
        <input
          type="file"
          accept=".pdf,.ai,.eps,.psd,.tif,.tiff,.png,.jpg,.jpeg"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              onChange({
                name: f.name,
                previewUrl: f.type.startsWith('image/') ? URL.createObjectURL(f) : undefined,
              });
            }
          }}
          className="hidden"
        />
      </label>

      {value && (
        <div className="mt-2 flex items-center gap-3 p-2.5 rounded-xl bg-sky-50/70 border border-[#0284c7]/30 text-xs">
          {value.previewUrl ? (
            <button
              type="button"
              onClick={() => setShowPreview(true)}
              className="shrink-0 rounded-lg overflow-hidden border border-slate-200 hover:ring-2 hover:ring-[#0284c7] cursor-pointer"
              title="Click to preview"
            >
              <img src={value.previewUrl} alt={value.name} className="w-10 h-10 object-cover" />
            </button>
          ) : (
            <FileText className="w-5 h-5 text-[#0284c7] shrink-0" />
          )}
          <span className="font-bold text-slate-800 truncate flex-1">{value.name}</span>
          <button
            type="button"
            onClick={() => onChange(null)}
            className="text-xs font-bold text-red-500 hover:underline"
          >
            Remove
          </button>
        </div>
      )}

      {error && <p className="text-[11px] font-semibold text-red-500 mt-1">{error}</p>}

      {showPreview && value?.previewUrl && (
        <div
          onClick={() => setShowPreview(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl max-h-[85vh] bg-white rounded-2xl p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setShowPreview(false)}
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-red-500 transition-colors shadow-lg text-xs font-bold"
            >
              ✕
            </button>
            <img
              src={value.previewUrl}
              alt={value.name}
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
