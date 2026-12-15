import React, { useState } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import {
  MEDIA_ASSETS,
  MEDIA_ASSET_LABELS,
  MediaAssetKey,
} from '../data/hospitalData';

interface MediaManagerModalProps {
  isOpen: boolean;
  overrides: Partial<Record<MediaAssetKey, string>>;
  onUpdateOverrides: (next: Partial<Record<MediaAssetKey, string>>) => void;
  onClose: () => void;
}

export const MediaManagerModal: React.FC<MediaManagerModalProps> = ({
  isOpen,
  overrides,
  onUpdateOverrides,
  onClose,
}) => {
  const [drafts, setDrafts] = useState<Partial<Record<MediaAssetKey, string>>>(overrides);

  if (!isOpen) return null;

  const handleFileUpload = (key: MediaAssetKey, file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDrafts((prev) => ({ ...prev, [key]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    onUpdateOverrides(drafts);
    onClose();
  };

  const handleResetAll = () => {
    setDrafts({});
    onUpdateOverrides({});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F3D3E]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-manager-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl clinical-border max-w-2xl w-full max-h-[85vh] flex flex-col shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b clinical-divider flex items-center justify-between">
          <div>
            <h3 id="media-manager-title" className="font-serif text-xl font-semibold text-[#1A2421]">
              Hospital Media Asset Configuration
            </h3>
            <p className="text-xs text-[#52605C]">
              Defaults point directly to amulyahospitals.com. Swap any URL or upload a local file if
              needed.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#FAF9F6] flex items-center justify-center text-[#52605C] cursor-pointer"
            aria-label="Close media manager"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {MEDIA_ASSET_LABELS.map(({ key, label }) => {
            const currentVal = drafts[key] ?? '';
            return (
              <div
                key={key}
                className="p-3.5 rounded-xl bg-[#FAF9F6] clinical-border space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1A2421]">{label}</span>
                  <label className="inline-flex items-center gap-1 text-xs font-medium text-[#0F3D3E] hover:text-[#D95D39] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Local</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handleFileUpload(key, e.target.files?.[0])}
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={currentVal}
                  placeholder={MEDIA_ASSETS[key]}
                  onChange={(e) =>
                    setDrafts((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  className="w-full px-3 py-1.5 rounded-lg border border-[#0F3D3E]/15 bg-white text-xs text-[#1A2421] focus:outline-none focus:ring-1 focus:ring-[#0F3D3E]"
                />
              </div>
            );
          })}
        </div>

        <div className="px-6 py-4 border-t clinical-divider bg-[#FAF9F6] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52605C] hover:text-[#1A2421] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to amulyahospitals.com</span>
          </button>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#0F3D3E]/15 text-xs font-semibold text-[#1A2421] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 rounded-xl bg-[#0F3D3E] text-white text-xs font-semibold cursor-pointer"
            >
              Save Overrides
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
