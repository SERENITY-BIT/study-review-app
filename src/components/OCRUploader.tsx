"use client";

import { useState, useRef } from "react";
import { Upload, Camera, Loader2, FileText, RefreshCw } from "lucide-react";

interface OCRUploaderProps {
  chapterId: string;
  onResult: (ocrText: string, feedback: string) => void;
}

export default function OCRUploader({ chapterId, onResult }: OCRUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    // Preview
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);

    // Upload to Supabase Storage
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("chapterId", chapterId);

      // First upload image
      const uploadRes = await fetch("/api/upload-homework", {
        method: "POST",
        body: formData,
      });
      const { imageUrl } = await uploadRes.json();

      // Then process OCR
      setUploading(false);
      setProcessing(true);
      const ocrRes = await fetch("/api/ocr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: preview?.split(",")[1], chapterId }),
      });
      const { ocrText, feedback } = await ocrRes.json();
      onResult(ocrText, feedback);
    } catch (err) {
      console.error("Upload error:", err);
    }
    setUploading(false);
    setProcessing(false);
  };

  return (
    <div className="card">
      <h3 className="text-lg font-bold text-gray-900 mb-4">📸 拍照上传作业批改</h3>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        className="hidden"
      />

      {!preview ? (
        <div
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/50 transition-all"
        >
          <Camera className="w-10 h-10 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600 font-medium">点击拍照或上传作业图片</p>
          <p className="text-sm text-gray-400 mt-1">支持 JPG、PNG 格式，建议拍摄清晰</p>
        </div>
      ) : (
        <div>
          <img src={preview} alt="作业预览" className="w-full max-h-96 object-contain rounded-lg mb-4" />

          {(uploading || processing) && (
            <div className="flex items-center justify-center gap-2 text-indigo-600 py-4">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{uploading ? "上传中..." : "AI 正在批改..."}</span>
            </div>
          )}

          <button
            onClick={() => { setPreview(null); fileRef.current?.click(); }}
            className="btn-secondary text-sm flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" />
            重新拍照
          </button>
        </div>
      )}
    </div>
  );
}
