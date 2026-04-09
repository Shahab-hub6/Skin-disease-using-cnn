import { useState, useRef, useCallback } from 'react';
import { Upload, Image as ImageIcon, X, FileImage } from 'lucide-react';

export default function FileUploader({ onFileSelect, selectedFile, onClear }) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const inputRef = useRef(null);

  const handleFile = useCallback((file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (JPG, PNG, WEBP)');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
    };
    reader.readAsDataURL(file);
    onFileSelect(file);
  }, [onFileSelect]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    handleFile(file);
  };

  const handleClear = () => {
    setPreview(null);
    if (inputRef.current) inputRef.current.value = '';
    onClear();
  };

  if (preview && selectedFile) {
    return (
      <div className="animate-scale-in">
        <div className="relative rounded-2xl overflow-hidden border-2 border-primary-200 bg-white shadow-lg">
          <img
            src={preview}
            alt="Uploaded skin image preview"
            className="w-full h-64 sm:h-80 object-contain bg-gray-50 p-2"
          />
          <button
            onClick={handleClear}
            className="absolute top-3 right-3 p-2 rounded-xl bg-white/90 backdrop-blur-sm shadow-md hover:bg-red-50 hover:text-red-500 transition-all"
            aria-label="Remove image"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="p-4 border-t border-gray-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
              <FileImage className="w-5 h-5 text-primary-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{selectedFile.name}</p>
              <p className="text-xs text-gray-500">
                {(selectedFile.size / 1024).toFixed(1)} KB • {selectedFile.type.split('/')[1].toUpperCase()}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => inputRef.current?.click()}
      className={`relative rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300 ${
        isDragging
          ? 'border-primary-400 bg-primary-50/50 scale-[1.02]'
          : 'border-gray-300 bg-gray-50/50 hover:border-primary-300 hover:bg-primary-50/30'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
        id="file-upload"
      />
      <div className="flex flex-col items-center justify-center py-16 px-6">
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 ${
            isDragging
              ? 'bg-primary-100 scale-110'
              : 'bg-gray-100'
          }`}
        >
          {isDragging ? (
            <ImageIcon className="w-8 h-8 text-primary-500" />
          ) : (
            <Upload className="w-8 h-8 text-gray-400" />
          )}
        </div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          {isDragging ? 'Drop your image here' : 'Upload Skin Image'}
        </h3>
        <p className="text-sm text-gray-500 text-center max-w-xs mb-4">
          Drag and drop an image here, or click to browse your files
        </p>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="px-2 py-1 rounded-md bg-gray-100">JPG</span>
          <span className="px-2 py-1 rounded-md bg-gray-100">PNG</span>
          <span className="px-2 py-1 rounded-md bg-gray-100">WEBP</span>
          <span className="text-gray-300">•</span>
          <span>Max 10MB</span>
        </div>
      </div>
    </div>
  );
}
