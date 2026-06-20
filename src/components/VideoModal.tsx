"use client";

import { useEffect, useRef } from "react";
import { X, ExternalLink } from "lucide-react";

interface VideoModalProps {
  url: string;
  title: string;
  platform: string | null;
  onClose: () => void;
}

export default function VideoModal({ url, title, platform, onClose }: VideoModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  // Check if URL is embeddable
  const isEmbeddable = url.includes("bilibili.com") || url.includes("youtube.com");

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            {platform && <span className="text-xs text-gray-500">{platform}</span>}
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Video area */}
        <div className="flex-1 bg-black flex items-center justify-center relative min-h-[400px]">
          {isEmbeddable ? (
            <iframe
              src={url.replace("https://www.bilibili.com/video/", "https://player.bilibili.com/player.html?bvid=")}
              className="w-full h-full absolute inset-0"
              allowFullScreen
              title={title}
            />
          ) : (
            <div className="text-center text-white p-8">
              <p className="text-lg mb-4">此视频平台不支持内嵌播放</p>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                在新窗口打开视频
              </a>
              <p className="text-sm text-gray-400 mt-3">点击按钮将在新标签页中打开，不会离开当前页面</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
