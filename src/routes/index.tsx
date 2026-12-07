import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  ListVideo,
  Maximize,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import itiLogo from "@/assets/iti-logo.asset.json";
import itiPattern from "@/assets/iti-pattern.asset.json";
import { FRAMES, SLIDES, TOTAL_FRAMES } from "@/slides/slides";

const DECK_W = 1920;
const DECK_H = 1080;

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
          "HTML course presentation for ITI Menoufia: from the first tag to file paths.",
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
      if (rect.width) setScale(rect.width / DECK_W);
    };
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    update();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (activeSlide !== search.slide) goToSlide(activeSlide);
  }, [activeSlide, goToSlide, search.slide]);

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
                  <span>{SLIDES[FRAMES[slideNumber - 1]!.slide]!.title}</span>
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
            <div
              className="deck-scaler"
              style={{ width: DECK_W, height: DECK_H, transform: `scale(${scale})`, transformOrigin: "top left" }}
            >
              <div className="deck d-fade" key={activeSlide}>
                {SLIDES[frame.slide]!.render(frame.step, activeSlide)}
              </div>
            </div>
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
