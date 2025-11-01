'use client';

import { useEffect, useRef, useState } from 'react';

interface VideoPreviewProps {
  images: string[];
  style: string;
  duration: number;
  isGenerating: boolean;
  videoGenerated: boolean;
}

export default function VideoPreview({ images, style, duration, isGenerating, videoGenerated }: VideoPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (videoGenerated && images.length > 0) {
      startPreview();
    }
  }, [videoGenerated, images, style, duration]);

  const startPreview = () => {
    setIsPlaying(true);
    animateCanvas();
  };

  const animateCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let imageIndex = 0;
    let frame = 0;
    const fps = 30;
    const framesPerImage = duration * fps;

    const animate = () => {
      if (imageIndex >= images.length) {
        imageIndex = 0;
        frame = 0;
      }

      const img = new Image();
      img.src = images[imageIndex];

      img.onload = () => {
        const progress = frame / framesPerImage;

        // Clear canvas
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Apply style-specific effects
        ctx.save();

        switch (style) {
          case 'cinematic':
            // Zoom and fade effect
            const scale = 1 + progress * 0.2;
            const alpha = progress < 0.1 ? progress * 10 : progress > 0.9 ? (1 - progress) * 10 : 1;
            ctx.globalAlpha = alpha;
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.scale(scale, scale);
            ctx.translate(-canvas.width / 2, -canvas.height / 2);
            break;

          case 'elegant':
            // Slow pan effect
            const panX = -progress * 50;
            ctx.translate(panX, 0);
            ctx.globalAlpha = progress < 0.15 ? progress / 0.15 : progress > 0.85 ? (1 - progress) / 0.15 : 1;
            break;

          case 'dynamic':
            // Rotation and zoom
            const angle = progress * 0.05;
            const dynScale = 1 + Math.sin(progress * Math.PI) * 0.1;
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(angle);
            ctx.scale(dynScale, dynScale);
            ctx.translate(-canvas.width / 2, -canvas.height / 2);
            break;

          case 'minimal':
            // Simple fade
            ctx.globalAlpha = progress < 0.2 ? progress / 0.2 : progress > 0.8 ? (1 - progress) / 0.2 : 1;
            break;
        }

        // Draw image centered and scaled
        const aspectRatio = img.width / img.height;
        const canvasAspect = canvas.width / canvas.height;
        let drawWidth, drawHeight, drawX, drawY;

        if (aspectRatio > canvasAspect) {
          drawHeight = canvas.height;
          drawWidth = drawHeight * aspectRatio;
          drawX = (canvas.width - drawWidth) / 2;
          drawY = 0;
        } else {
          drawWidth = canvas.width;
          drawHeight = drawWidth / aspectRatio;
          drawX = 0;
          drawY = (canvas.height - drawHeight) / 2;
        }

        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
        ctx.restore();

        // Add vignette effect
        const gradient = ctx.createRadialGradient(
          canvas.width / 2, canvas.height / 2, 0,
          canvas.width / 2, canvas.height / 2, canvas.width * 0.7
        );
        gradient.addColorStop(0, 'rgba(0,0,0,0)');
        gradient.addColorStop(1, 'rgba(0,0,0,0.5)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        frame++;
        if (frame >= framesPerImage) {
          frame = 0;
          imageIndex++;
        }

        setCurrentFrame(frame);
        animationRef.current = requestAnimationFrame(animate);
      };
    };

    animate();
  };

  const stopPreview = () => {
    setIsPlaying(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const downloadVideo = () => {
    // In a real implementation, this would use a library like ffmpeg.wasm
    // For now, we'll create a download link for the canvas
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'product-video.png';
        a.click();
        URL.revokeObjectURL(url);
      }
    });
  };

  return (
    <div className="bg-black bg-opacity-40 backdrop-blur-sm border border-purple-500 border-opacity-30 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-white mb-4">Preview</h2>

      <div className="relative bg-black rounded-lg overflow-hidden mb-4" style={{ aspectRatio: '16/9' }}>
        <canvas
          ref={canvasRef}
          width={1920}
          height={1080}
          className="w-full h-full"
        />

        {!videoGenerated && !isGenerating && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <svg className="w-20 h-20 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <p className="text-gray-400">Your video preview will appear here</p>
            </div>
          </div>
        )}

        {isGenerating && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-70">
            <div className="text-center">
              <svg className="animate-spin h-16 w-16 text-purple-500 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p className="text-white text-lg">Generating your cinematic video...</p>
            </div>
          </div>
        )}
      </div>

      {videoGenerated && (
        <div className="space-y-3">
          <div className="flex space-x-3">
            <button
              onClick={isPlaying ? stopPreview : startPreview}
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              {isPlaying ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              onClick={downloadVideo}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Download</span>
            </button>
          </div>

          <div className="bg-gray-800 bg-opacity-50 rounded-lg p-4">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Video Quality</span>
              <span className="text-green-400">1080p HD</span>
            </div>
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Total Duration</span>
              <span>{(images.length * duration).toFixed(1)}s</span>
            </div>
            <div className="flex justify-between text-sm text-gray-400">
              <span>Style</span>
              <span className="capitalize">{style}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
