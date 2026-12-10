import { type PointerEvent, useEffect, useRef, useState } from "react";

interface SignaturePlacerProps {
  pdfDoc: import("pdfjs-dist").PDFDocumentProxy;
  pageCount: number;
  signatureDataUrl: string;
  onConfirm: (pageIndex: number, position: { x: number; y: number; width: number; height: number }) => void;
  onBack: () => void;
}

export function SignaturePlacer({ pdfDoc, pageCount, signatureDataUrl, onConfirm, onBack }: SignaturePlacerProps) {
  const [activePage, setActivePage] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [sigPos, setSigPos] = useState({ x: 50, y: 50 });
  const [sigSize, setSigSize] = useState({ width: 180, height: 70 });
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const scale = useRef(1);

  useEffect(() => {
    let cancelled = false;
    const render = async () => {
      const page = await pdfDoc.getPage(activePage);
      const baseVp = page.getViewport({ scale: 1 });
      const maxW = 800;
      const s = Math.min(1.5, maxW / baseVp.width);
      scale.current = s;
      const viewport = page.getViewport({ scale: s });
      const canvas = canvasRef.current;
      if (!canvas || cancelled) return;
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      setCanvasSize({ width: viewport.width, height: viewport.height });
      const ctx = canvas.getContext("2d")!;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvas, canvasContext: ctx, viewport }).promise;
    };
    render();
    return () => { cancelled = true; };
  }, [pdfDoc, activePage]);

  // Translate CSS pixels back into the rendered page coordinate space.
  const getPoint = (e: PointerEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    const rect = canvas?.getBoundingClientRect();
    if (!rect?.width || !rect.height) return null;
    return {
      x: (e.clientX - rect.left) * canvasSize.width / rect.width,
      y: (e.clientY - rect.top) * canvasSize.height / rect.height,
      hitX: 20 * canvasSize.width / rect.width,
      hitY: 20 * canvasSize.height / rect.height,
    };
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    const point = getPoint(e);
    if (!point) return;
    const { x, y, hitX, hitY } = point;
    if (Math.abs(x - (sigPos.x + sigSize.width)) < hitX && Math.abs(y - (sigPos.y + sigSize.height)) < hitY) {
      setResizing(true);
      dragStart.current = { x, y };
    } else if (x >= sigPos.x && x <= sigPos.x + sigSize.width && y >= sigPos.y && y <= sigPos.y + sigSize.height) {
      setDragging(true);
      dragStart.current = { x: x - sigPos.x, y: y - sigPos.y };
    } else {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const point = getPoint(e);
    if (!point) return;
    if (dragging) {
      setSigPos({
        x: Math.max(0, Math.min(point.x - dragStart.current.x, canvasSize.width - sigSize.width)),
        y: Math.max(0, Math.min(point.y - dragStart.current.y, canvasSize.height - sigSize.height)),
      });
    } else if (resizing) {
      const aspect = sigSize.height / sigSize.width;
      const maxWidth = Math.min(canvasSize.width - sigPos.x, (canvasSize.height - sigPos.y) / aspect);
      const newWidth = Math.min(maxWidth, Math.max(60, sigSize.width + point.x - dragStart.current.x));
      if (newWidth > 0) setSigSize({ width: newWidth, height: newWidth * aspect });
      dragStart.current = point;
    }
  };

  const handlePointerEnd = () => {
    setDragging(false);
    setResizing(false);
  };

  const percent = (value: number, total: number) => total ? `${100 * value / total}%` : "0%";

  const handleConfirm = async () => {
    const page = await pdfDoc.getPage(activePage);
    const baseVp = page.getViewport({ scale: 1 });
    const pdfH = baseVp.height;
    const s = scale.current;

    const pdfX = sigPos.x / s;
    const pdfSigW = sigSize.width / s;
    const pdfSigH = sigSize.height / s;
    const pdfY = pdfH - (sigPos.y / s) - pdfSigH;

    onConfirm(activePage - 1, { x: pdfX, y: pdfY, width: pdfSigW, height: pdfSigH });
  };

  return (
    <div className="glass-card rounded-2xl p-3 sm:p-8 animate-fade-in-up bg-surface-container-low border-white/5 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-headline text-2xl text-white font-black tracking-tighter uppercase">Spatial Embed</h3>

        <div className="flex items-center gap-2">
          <button onClick={() => setActivePage(Math.max(1, activePage - 1))} className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/5">
            <span className="material-symbols-outlined text-sm">chevron_left</span>
          </button>
          <span className="text-[10px] font-mono text-outline-variant uppercase tracking-widest">SLATE {activePage} / {pageCount}</span>
          <button onClick={() => setActivePage(Math.min(pageCount, activePage + 1))} className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/5">
            <span className="material-symbols-outlined text-sm">chevron_right</span>
          </button>
        </div>
      </div>

      {/* Canvas + signature overlay */}
      <div
        className="relative mx-auto rounded-2xl overflow-hidden cursor-move max-w-full touch-none select-none ring-1 ring-white/5 bg-black/40 shadow-2xl"
        style={{ width: canvasSize.width }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onLostPointerCapture={handlePointerEnd}
      >
        <canvas ref={canvasRef} className="block h-auto w-full" />

        {/* Signature Overlay */}
        <div
          className="absolute border-2 border-surface-tint shadow-[0_0_20px_rgba(0,220,229,0.4)] transition-shadow pointer-events-none"
          style={{
            left: percent(sigPos.x, canvasSize.width),
            top: percent(sigPos.y, canvasSize.height),
            width: percent(sigSize.width, canvasSize.width),
            height: percent(sigSize.height, canvasSize.height),
            backgroundColor: 'rgba(0, 220, 229, 0.05)'
          }}
        >
          <img
            src={signatureDataUrl}
            alt="Signature"
            className="w-full h-full object-contain filter brightness-0 invert"
          />
          {/* Resize handle */}
          <div
            className="absolute bottom-0 right-0 w-6 h-6 bg-surface-tint rounded-tl-xl flex items-center justify-center cursor-nwse-resize"
            style={{ marginRight: -1, marginBottom: -1 }}
          >
            <span className="material-symbols-outlined text-surface text-[14px]">open_with</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center border-t border-white/5">
        <button
          onClick={handleConfirm}
          className="flex-1 touch-manipulation bg-primary-container text-on-primary-container py-4 rounded-xl font-headline font-black text-sm tracking-widest uppercase transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_30px_rgba(0,235,245,0.15)] flex items-center justify-center gap-2"
        >
          Finalize Placement
        </button>
        <button onClick={onBack} className="px-6 py-4 rounded-xl border border-white/5 text-[10px] font-headline font-bold uppercase tracking-widest text-outline-variant hover:bg-white/5 hover:text-white transition-all">
          Redraw Identity
        </button>
      </div>
    </div>
  );
}
