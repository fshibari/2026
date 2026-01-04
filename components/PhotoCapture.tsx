"use client";

import { useEffect, useRef, useState } from "react";

export default function PhotoCapture({
  onCapture
}: {
  onCapture: (dataUrl: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function start() {
    setError(null);
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      setStream(s);
      if (videoRef.current) videoRef.current.srcObject = s;
    } catch {
      setError("Camera access was denied or is not available in this environment.");
    }
  }

  function stop() {
    stream?.getTracks().forEach((t) => t.stop());
    setStream(null);
  }

  function capture() {
    const v = videoRef.current;
    if (!v) return;
    const canvas = document.createElement("canvas");
    canvas.width = v.videoWidth || 1280;
    canvas.height = v.videoHeight || 720;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
    onCapture(canvas.toDataURL("image/jpeg", 0.9));
  }

  useEffect(() => {
    return () => stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4">
      <div className="font-semibold">Photo capture</div>
      <div className="text-xs text-neutral-500 mb-3">
        Use this to take the required selfie / proof photo.
      </div>

      {error && <div className="text-sm text-red-600 mb-2">{error}</div>}

      <div className="rounded-xl border border-neutral-200 overflow-hidden bg-neutral-50">
        <video ref={videoRef} autoPlay playsInline className="w-full h-auto" />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {!stream ? (
          <button
            onClick={start}
            className="rounded-xl bg-neutral-900 text-white px-4 py-2 text-sm hover:bg-neutral-800"
          >
            Start Camera
          </button>
        ) : (
          <>
            <button
              onClick={capture}
              className="rounded-xl bg-neutral-900 text-white px-4 py-2 text-sm hover:bg-neutral-800"
            >
              Take Photo
            </button>
            <button
              onClick={stop}
              className="rounded-xl border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-50"
            >
              Stop
            </button>
          </>
        )}
      </div>
    </div>
  );
}
