import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Copy, ListVideo, Maximize, Printer, X } from "lucide-react";

import { FRAMES, SLIDES, TOTAL_FRAMES } from "@/slides/slides";

const DECK_W = 1920;
const DECK_H = 1080;

export function parseSlideSearch(search: Record<string, unknown>) {
  const rawSlide = search["slide"];
  const slide = typeof rawSlide === "number" ? rawSlide : Number(rawSlide);
  const result: { slide: number; print?: true } = {
    slide: Number.isSafeInteger(slide) && slide > 0 ? slide : 1,
  };
  const rawPrint = search["print"];
  if (rawPrint !== undefined && rawPrint !== false && rawPrint !== "false" && rawPrint !== "0") {
    result.print = true;
  }
  return result;
}

export const Route = createFileRoute("/")({
  validateSearch: parseSlideSearch,
  head: () => ({
    meta: [
      { title: "HTML Course Presentation | ITI Menoufia" },
      {
        name: "description",
        content: "HTML course presentation for ITI Menoufia: from the first tag to file paths.",
      },
      { property: "og:title", content: "HTML Course Presentation | ITI Menoufia" },
      {
        property: "og:description",
        content: "HTML course slides, ITI Menoufia.",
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
  const touchStartXRef = useRef<number | null>(null);

  const [scale, setScale] = useState(0.5);
  const [isSlideListOpen, setIsSlideListOpen] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);
  const [shareFeedback, setShareFeedback] = useState("");
  const [presentationError, setPresentationError] = useState(false);

  const totalSlides = TOTAL_FRAMES;
  const printing = search.print === true;
  const activeSlide = Math.max(1, Math.min(search.slide, totalSlides));

  const frame = FRAMES[activeSlide - 1]!;

  const goToSlide = useCallback(
    (requestedSlide: number) => {
      const boundedSlide = Math.min(totalSlides, Math.max(1, Math.trunc(requestedSlide)));
      void navigate({ search: { slide: boundedSlide }, replace: true });
    },
    [navigate, totalSlides],
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const update = () => {
      const rect = viewport.getBoundingClientRect();
      if (rect.width && rect.height) {
        setScale(Math.min(rect.width / DECK_W, rect.height / DECK_H));
      }
    };
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    update();
    return () => observer.disconnect();
  }, [printing]);

  useEffect(() => {
    if (!printing && activeSlide !== search.slide) goToSlide(activeSlide);
  }, [activeSlide, goToSlide, search.slide, printing]);

  useEffect(() => {
    document.title = printing
      ? "HTML Course — print / PDF | ITI Menoufia"
      : `${activeSlide} / ${totalSlides} — HTML Course | ITI Menoufia`;
  }, [activeSlide, totalSlides, printing]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsPresenting(document.fullscreenElement === shellRef.current);
    };

    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const togglePresentation = useCallback(async () => {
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
  }, []);

  useEffect(() => {
    if (printing) return;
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

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeSlide, goToSlide, totalSlides, togglePresentation, printing]);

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

  /* Print / PDF: every frame at its native 1920 × 1080, one per page. */
  if (printing) {
    return (
      <div className="print-deck">
        <div className="slide-chrome print:hidden sticky top-0 z-10 bg-ink px-6 py-3 text-center text-ink-foreground">
          Press Ctrl / ⌘ + P and choose “Save as PDF” — {totalSlides} pages, background graphics on.
        </div>
        {FRAMES.map((f, i) => (
          <div key={i} className="print-slide">
            {SLIDES[f.slide]!.render(f.step, i + 1)}
          </div>
        ))}
      </div>
    );
  }

  const progress = (activeSlide / totalSlides) * 100;

  return (
    <div className="presentation-shell" ref={shellRef}>
      <main className="presentation-workspace">
        {isSlideListOpen && (
          <aside className="slide-list-panel" aria-label="Slide list">
            <div className="slide-list-heading">
              <div>
                <strong>Slides</strong>
                <span>{totalSlides} pages</span>
              </div>
              <button
                type="button"
                className="deck-btn is-icon"
                aria-label="Close slide list"
                title="Close slide list"
                onClick={() => setIsSlideListOpen(false)}
              >
                <X aria-hidden="true" />
              </button>
            </div>
            <div className="slide-list-items">
              {Array.from({ length: totalSlides }, (_, index) => index + 1).map((slideNumber) => (
                <button
                  type="button"
                  key={slideNumber}
                  className={`slide-list-item${activeSlide === slideNumber ? " is-active" : ""}`}
                  aria-current={activeSlide === slideNumber ? "page" : undefined}
                  onClick={() => goToSlide(slideNumber)}
                >
                  <span className="slide-list-number">{String(slideNumber).padStart(2, "0")}</span>
                  <span>{SLIDES[FRAMES[slideNumber - 1]!.slide]!.title}</span>
                </button>
              ))}
            </div>
          </aside>
        )}

        <section
          className="presentation-stage"
          aria-label={`Slide ${activeSlide} of ${totalSlides}`}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="stage-viewport" ref={viewportRef}>
            <div className="deck-scaler" style={{ transform: `scale(${scale})` }}>
              <div key={activeSlide} className="h-full w-full">
                {SLIDES[frame.slide]!.render(frame.step, activeSlide)}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="presentation-controls" aria-label="Slide navigation">
        <div className="slide-control-group">
          <button
            type="button"
            className="deck-btn is-icon"
            aria-label="Previous slide"
            title="Previous slide (←)"
            disabled={activeSlide <= 1}
            onClick={() => goToSlide(activeSlide - 1)}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="deck-btn is-icon"
            aria-label="Next slide"
            title="Next slide (→)"
            disabled={activeSlide >= totalSlides}
            onClick={() => goToSlide(activeSlide + 1)}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
        <div className="slide-counter" aria-live="polite">
          <span>{String(activeSlide).padStart(2, "0")}</span>
          <span>/</span>
          <span>{String(totalSlides).padStart(2, "0")}</span>
        </div>
        <nav className="presentation-actions" aria-label="Presentation actions">
          <button
            type="button"
            className="deck-btn"
            aria-label={isSlideListOpen ? "Close slide list" : "Open slide list"}
            aria-expanded={isSlideListOpen}
            title={isSlideListOpen ? "Close slide list" : "Open slide list"}
            onClick={() => setIsSlideListOpen((open) => !open)}
          >
            <ListVideo aria-hidden="true" />
            <span className="action-label">Slides</span>
          </button>
          <button
            type="button"
            className="deck-btn"
            aria-label="Copy link to this slide"
            title="Copy link to this slide"
            onClick={() => void copySlideLink()}
          >
            <Copy aria-hidden="true" />
            <span className="action-label">{shareFeedback || "Share"}</span>
          </button>
          <a
            className="deck-btn"
            href="/?print=1"
            target="_blank"
            rel="noreferrer"
            title="Open the print / PDF view"
          >
            <Printer aria-hidden="true" />
            <span className="action-label">Print / PDF</span>
          </a>
          <button
            type="button"
            className="deck-btn is-primary"
            aria-label={isPresenting ? "Exit presentation" : "Start presentation"}
            title={isPresenting ? "Exit presentation" : "Start presentation (F)"}
            onClick={() => void togglePresentation()}
          >
            {isPresenting ? <X aria-hidden="true" /> : <Maximize aria-hidden="true" />}
            <span className="action-label">{isPresenting ? "Exit" : "Present (F)"}</span>
          </button>
        </nav>
      </footer>
      <div className="presentation-progress" style={{ width: `${progress}%` }} />

      {presentationError && (
        <p className="presentation-error" role="status">
          Presentation mode isn’t available in this browser.
        </p>
      )}
    </div>
  );
}
