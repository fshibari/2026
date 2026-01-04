"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

export default function SignatureModal({
  open,
  onClose,
  onSave
}: {
  open: boolean;
  onClose: () => void;
  onSave: (dataUrl: string) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [drawing, setDrawing] = useState(false);

  const size = useMemo(() => ({ w: 680, h: 220 }), []);

  useEffect(() => {
    if (!open) return;
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
  }, [open]);

  function getPos(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function clear() {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, c.width, c.height);
  }

  function save() {
    const c = canvasRef.current;
    if (!c) return;
    onSave(c.toDataURL("image/png"));
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-[min(92vw,760px)] rounded-2xl bg-white shadow-xl border border-neutral-200">
        <div className="px-4 py-3 border-b border-neutral-200">
          <div className="font-semibold">Signature</div>
          <div className="text-xs text-neutral-500">Sign inside the box and save.</div>
        </div>

        <div className="p-4">
          <div className="rounded-xl border border-neutral-300 overflow-hidden bg-white">
            <canvas
              ref={canvasRef}
              width={size.w}
              height={size.h}
              className="block w-full h-auto touch-none"
              onPointerDown={(e) => {
                const c = canvasRef.current;
                const ctx = c?.getContext("2d");
                if (!ctx) return;
                const { x, y } = getPos(e);
                ctx.beginPath();
                ctx.moveTo(x, y);
                setDrawing(true);
              }}
              onPointerMove={(e) => {
                if (!drawing) return;
                const c = canvasRef.current;
                const ctx = c?.getContext("2d");
                if (!ctx) return;
                const { x, y } = getPos(e);
                ctx.lineTo(x, y);
                ctx.stroke();
              }}
              onPointerUp={() => setDrawing(false)}
              onPointerLeave={() => setDrawing(false)}
            />
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={clear}
              className="rounded-xl border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-50"
            >
              Clear
            </button>
            <button
              onClick={onClose}
              className="rounded-xl border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-50"
            >
              Cancel
            </button>
            <button
              onClick={save}
              className="rounded-xl bg-neutral-900 text-white px-4 py-2 text-sm hover:bg-neutral-800 ml-auto"
            >
              Save Signature
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
