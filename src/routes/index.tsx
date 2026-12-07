import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  ListVideo,
  Maximize,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import coursePdf from "@/assets/html-course-slides-part-1.pdf.asset.json";
import itiLogo from "@/assets/iti-logo.asset.json";
import itiPattern from "@/assets/iti-pattern.asset.json";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

const FIRST_PART_SLIDE_COUNT = 84;

export function parseSlideSearch(search: Record<string, unknown>) {
  const rawSlide = search["slide"];
  const slide = typeof rawSlide === "number" ? rawSlide : Number(rawSlide);

  return {
    slide: Number.isSafeInteger(slide) && slide > 0 ? slide : 1,
  };
}

export const Route = createFileRoute("/")({
  validateSearch: parseSlideSearch,
  head: () => ({
    meta: [
      { title: "HTML Course Presentation | ITI Menoufia" },
      {
        name: "description",
        content:
          "The first 84 slides of the HTML course presentation for ITI Menoufia, shown in their original order.",
      },
      { property: "og:title", content: "HTML Course Presentation | ITI Menoufia" },
      {
        property: "og:description",
        content: "The first 84 original slides from the ITI Menoufia HTML course.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const shellRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [pdfDocument, setPdfDocument] = useState<PDFDocumentProxy | null>(null);
  const [canvasBounds, setCanvasBounds] = useState({ width: 0, height: 0 });
  const [renderedSlide, setRenderedSlide] = useState<number | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [renderError, setRenderError] = useState(false);
  const [isSlideListOpen, setIsSlideListOpen] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);
  const [shareFeedback, setShareFeedback] = useState("");
  const [presentationError, setPresentationError] = useState(false);

  const totalSlides = pdfDocument?.numPages ?? FIRST_PART_SLIDE_COUNT;
  const activeSlide = pdfDocument
    ? Math.max(1, Math.min(search.slide, pdfDocument.numPages))
    : Math.max(1, search.slide);

  const goToSlide = useCallback(
    (requestedSlide: number) => {
      const boundedSlide = Math.min(totalSlides, Math.max(1, Math.trunc(requestedSlide)));
      void navigate({ search: { slide: boundedSlide }, replace: true });
    },
    [navigate, totalSlides],
  );

  useEffect(() => {
    let isMounted = true;
    let loadingTask: PDFDocumentLoadingTask | null = null;

    const loadPdf = async () => {
      try {
        const [pdfjs] = await Promise.all([
          import("pdfjs-dist"),
          Promise.resolve(pdfWorkerUrl),
        ]);
        if (!isMounted) return;

        pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
        const currentLoadingTask = pdfjs.getDocument({ url: coursePdf.url });
        loadingTask = currentLoadingTask;
        const document = await currentLoadingTask.promise;
        if (!isMounted) {
          await currentLoadingTask.destroy();
          return;
        }

        setPdfDocument(document);
        setLoadError(false);
      } catch {
        if (isMounted) setLoadError(true);
      }
    };

    void loadPdf();

    return () => {
      isMounted = false;
      if (loadingTask) void loadingTask.destroy();
    };
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateBounds = () => {
      const rect = viewport.getBoundingClientRect();
      setCanvasBounds((current) =>
        current.width === rect.width && current.height === rect.height
          ? current
          : { width: rect.width, height: rect.height },
      );
    };

    const observer = new ResizeObserver(updateBounds);
    observer.observe(viewport);
    updateBounds();

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!pdfDocument || !canvasBounds.width || !canvasBounds.height) return;

    let isCurrentRender = true;
    renderTaskRef.current?.cancel();

    const renderSlide = async () => {
      try {
        const page = await pdfDocument.getPage(activeSlide);
        if (!isCurrentRender) return;

        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d", { alpha: false });
        if (!canvas || !context) throw new Error("Canvas unavailable");

        const pageSize = page.getViewport({ scale: 1 });
        const fitScale = Math.min(
          canvasBounds.width / pageSize.width,
          canvasBounds.height / pageSize.height,
        );
        const viewport = page.getViewport({ scale: fitScale });
        const outputScale = window.devicePixelRatio || 1;

        canvas.width = Math.max(1, Math.floor(viewport.width * outputScale));
        canvas.height = Math.max(1, Math.floor(viewport.height * outputScale));
        context.clearRect(0, 0, canvas.width, canvas.height);

        const task = page.render({
          canvas,
          canvasContext: context,
          viewport,
          transform: [outputScale, 0, 0, outputScale, 0, 0],
        });
        renderTaskRef.current = task;
        await task.promise;

        if (isCurrentRender) {
          setRenderedSlide(activeSlide);
          setRenderError(false);
        }
      } catch {
        if (isCurrentRender) setRenderError(true);
      }
    };

    void renderSlide();

    return () => {
      isCurrentRender = false;
      renderTaskRef.current?.cancel();
    };
  }, [activeSlide, canvasBounds.height, canvasBounds.width, pdfDocument]);

  useEffect(() => {
    if (pdfDocument && activeSlide !== search.slide) goToSlide(activeSlide);
  }, [activeSlide, goToSlide, pdfDocument, search.slide]);

  useEffect(() => {
    document.title = `${activeSlide} / ${totalSlides} — HTML Course | ITI Menoufia`;
  }, [activeSlide, totalSlides]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsPresenting(document.fullscreenElement === shellRef.current);
    };

    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("button, a, input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        goToSlide(activeSlide + 1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        goToSlide(activeSlide - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goToSlide(1);
      } else if (event.key === "End") {
        event.preventDefault();
        goToSlide(totalSlides);
      } else if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        void togglePresentation();
      }
    };

    const togglePresentation = async () => {
      const shell = shellRef.current;
      if (!shell) return;

      try {
        if (document.fullscreenElement === shell) {
          await document.exitFullscreen();
        } else {
          await shell.requestFullscreen();
          setIsSlideListOpen(false);
          setPresentationError(false);
        }
      } catch {
        setPresentationError(true);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeSlide, goToSlide, totalSlides]);

  const togglePresentation = async () => {
    const shell = shellRef.current;
    if (!shell) return;

    try {
      if (document.fullscreenElement === shell) {
        await document.exitFullscreen();
      } else {
        await shell.requestFullscreen();
        setIsSlideListOpen(false);
        setPresentationError(false);
      }
    } catch {
      setPresentationError(true);
    }
  };

  const copySlideLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareFeedback("Copied");
      window.setTimeout(() => setShareFeedback(""), 1800);
    } catch {
      setShareFeedback("Copy unavailable");
      window.setTimeout(() => setShareFeedback(""), 1800);
    }
  };

  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches.item(0)?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const endX = event.changedTouches.item(0)?.clientX;
    touchStartXRef.current = null;
    if (startX === null || endX === undefined) return;

    const distance = endX - startX;
    if (Math.abs(distance) < 48) return;
    goToSlide(activeSlide + (distance < 0 ? 1 : -1));
  };

  return (
    <div className="presentation-shell" ref={shellRef}>
      <header className="presentation-header">
        <div className="presentation-brand">
          <img className="presentation-logo" src={itiLogo.url} alt="Information Technology Institute" />
          <div className="presentation-brand-copy">
            <span className="presentation-kicker">Information Technology Institute</span>
            <strong>HTML Course · Menoufia</strong>
          </div>
        </div>
        <nav className="presentation-actions" aria-label="Presentation actions">
          <Button
            variant="ghost"
            size="sm"
            aria-label={isSlideListOpen ? "Close slide list" : "Open slide list"}
            aria-expanded={isSlideListOpen}
            title={isSlideListOpen ? "Close slide list" : "Open slide list"}
            onClick={() => setIsSlideListOpen((open) => !open)}
          >
            <ListVideo aria-hidden="true" />
            <span className="action-label">Slides</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            aria-label="Copy link to this slide"
            title="Copy link to this slide"
            onClick={() => void copySlideLink()}
          >
            <Copy aria-hidden="true" />
            <span className="action-label">{shareFeedback || "Share"}</span>
          </Button>
          <Button
            variant="default"
            size="sm"
            aria-label={isPresenting ? "Exit presentation" : "Start presentation"}
            title={isPresenting ? "Exit presentation" : "Start presentation (F)"}
            onClick={() => void togglePresentation()}
          >
            {isPresenting ? <X aria-hidden="true" /> : <Maximize aria-hidden="true" />}
            <span className="action-label">{isPresenting ? "Exit" : "Present"}</span>
          </Button>
        </nav>
      </header>

      <main className="presentation-workspace">
        {isSlideListOpen && (
          <aside className="slide-list-panel" aria-label="Slide list">
            <div className="slide-list-heading">
              <div>
                <strong>Slides</strong>
                <span>{totalSlides} pages</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close slide list"
                title="Close slide list"
                onClick={() => setIsSlideListOpen(false)}
              >
                <X aria-hidden="true" />
              </Button>
            </div>
            <div className="slide-list-items">
              {Array.from({ length: totalSlides }, (_, index) => index + 1).map((slideNumber) => (
                <Button
                  key={slideNumber}
                  variant="ghost"
                  size="sm"
                  className={`slide-list-item${activeSlide === slideNumber ? " is-active" : ""}`}
                  aria-current={activeSlide === slideNumber ? "page" : undefined}
                  onClick={() => goToSlide(slideNumber)}
                >
                  <span className="slide-list-number">{String(slideNumber).padStart(2, "0")}</span>
                  <span>Slide {slideNumber}</span>
                </Button>
              ))}
            </div>
          </aside>
        )}

        <section className="presentation-stage" aria-label={`Slide ${activeSlide} of ${totalSlides}`}>
          <div
            className="slide-canvas-frame"
            ref={viewportRef}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <canvas
              ref={canvasRef}
              className="slide-canvas"
              role="img"
              aria-label={`Original HTML course slide ${activeSlide}`}
            />
            {(!pdfDocument || renderedSlide !== activeSlide) && !loadError && !renderError && (
              <div className="slide-status" role="status">
                <span className="loading-mark" aria-hidden="true" />
                Loading slide {activeSlide}…
              </div>
            )}
            {(loadError || renderError) && (
              <div className="slide-status slide-status-error" role="alert">
                <strong>Slide couldn’t be displayed.</strong>
                <span>Refresh the page to try again.</span>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="presentation-controls" aria-label="Slide navigation">
        <div className="slide-control-group">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous slide"
            title="Previous slide (←)"
            disabled={activeSlide <= 1}
            onClick={() => goToSlide(activeSlide - 1)}
          >
            <ArrowLeft aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next slide"
            title="Next slide (→)"
            disabled={activeSlide >= totalSlides}
            onClick={() => goToSlide(activeSlide + 1)}
          >
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
        <div className="slide-counter" aria-live="polite">
          <span>{String(activeSlide).padStart(2, "0")}</span>
          <span className="counter-divider">/</span>
          <span>{String(totalSlides).padStart(2, "0")}</span>
        </div>
        <div className="control-hint">Use ← → to navigate</div>
      </footer>

      <img className="presentation-pattern" src={itiPattern.url} alt="" aria-hidden="true" />
      {presentationError && (
        <p className="presentation-error" role="status">
          Presentation mode isn’t available in this browser.
        </p>
      )}
    </div>
  );
}
