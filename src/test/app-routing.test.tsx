import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { parseSlideSearch } from "@/routes/index";
import { TOTAL_FRAMES } from "@/slides/slides";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("keeps slide 84 available in a shareable URL", () => {
    expect(parseSlideSearch({ slide: 84 })).toEqual({ slide: 84 });
  });

  it("renders Part 1 (84 frames) plus Part 2", () => {
    expect(TOTAL_FRAMES).toBeGreaterThan(84);
  });

  it("returns to slide 1 when a slide URL is invalid", () => {
    expect(parseSlideSearch({ slide: "not-a-slide" })).toEqual({ slide: 1 });
  });
});
