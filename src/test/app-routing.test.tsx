import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches every Avalon page instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const routes = [
      "/",
      "/services",
      "/marketing",
      "/technology",
      "/design",
      "/market-research",
      "/seo-optimization",
      "/our-works",
      "/about-us",
      "/blog",
      "/ebook",
      "/contact",
    ];

    for (const route of routes) {
      const matches = router.matchRoutes(route);
      expect(matches.at(-1)?.routeId, route).not.toBe(rootRouteId);
    }
  });
});
