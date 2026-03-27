import { Upload, Image as ImageIcon } from 'lucide-react';
import { useState, useCallback } from 'react';

interface WaferUploadZoneProps {
  onImageUpload: (file: File) => void;
  uploadedImage: string | null;
}

export function WaferUploadZone({ onImageUpload, uploadedImage }: WaferUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      onImageUpload(files[0]);
    }
  }, [onImageUpload]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onImageUpload(files[0]);
    }
  }, [onImageUpload]);

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-lg transition-all ${
          isDragging 
            ? 'border-[#00bfff] bg-[#00bfff]/10' 
            : 'border-gray-700 hover:border-[#00bfff]/50'
        } ${uploadedImage ? 'p-4' : 'p-12'}`}
      >
        {uploadedImage ? (
          <div className="relative">
            <img 
              src={uploadedImage} 
              alt="Uploaded wafer" 
              className="w-full h-auto rounded-lg"
            />
            <label className="absolute top-2 right-2 cursor-pointer bg-[#1a1a1a]/90 hover:bg-[#00bfff]/20 border border-[#00bfff] text-[#00bfff] px-4 py-2 rounded-lg transition-all">
              <Upload className="w-4 h-4 inline mr-2" />
              Change
              <input
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                className="hidden"
              />
            </label>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-[#00bfff]/10 flex items-center justify-center mb-4">
              <ImageIcon className="w-8 h-8 text-[#00bfff]" />
            </div>
            <p className="text-lg font-medium text-white mb-2">
              Drop wafer image here or click to upload
            </p>
            <p className="text-sm text-gray-400">
              Supports PNG, JPG, JPEG formats
            </p>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
            />
          </label>
        )}
      </div>
    </div>
  );
}
