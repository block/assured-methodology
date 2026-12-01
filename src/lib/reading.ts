/**
 * Reading position and visited pages, kept in the reader's own browser.
 *
 * Two localStorage keys, both read and written inside try/catch so the
 * site renders and works identically when storage is blocked:
 *
 * - `assured-visited`: JSON array of docs paths the reader has opened.
 * - `assured-last-page`: JSON `{ path, title }` of the last docs page read,
 *   for the "Continue where you left off" link on the home page, the
 *   introduction and Start Here.
 *
 * Nothing here is sent anywhere. Stored values are treated as untrusted
 * input on read: a path must look like a docs route, a title is only ever
 * inserted as text.
 */

const VISITED_KEY = "assured-visited";
const LAST_KEY = "assured-last-page";
const MAX_VISITED = 400;

/** Fired on document after the tracker has recorded a visit and marked the
 *  page's ticks, so components that measure layout (PillNav) can re-measure. */
export const READING_MARKED_EVENT = "assured:reading-marked";

/** Pages that host the resume link. They are marked visited like any other
 *  page but never become the resume target: coming back to the introduction
 *  must not overwrite the chapter page the reader actually left off at. */
const NOT_RESUMABLE = new Set(["/docs/intro/", "/docs/start/"]);

const DOCS_PATH = /^\/docs\/[a-z0-9/_-]*$/i;

/** Trailing-slash, fragment-free, query-free form of a path. */
export function normalizePath(href: string): string {
  const path = href.split("#")[0].split("?")[0];
  return path.endsWith("/") ? path : `${path}/`;
}

function isDocsPath(path: string): boolean {
  return DOCS_PATH.test(path) && !path.includes("//");
}

export function readVisited(): Set<string> {
  try {
    const parsed: unknown = JSON.parse(
      localStorage.getItem(VISITED_KEY) ?? "[]",
    );
    if (!Array.isArray(parsed)) return new Set();
    return new Set(
      parsed.filter((p): p is string => typeof p === "string" && isDocsPath(p)),
    );
  } catch {
    return new Set();
  }
}

export interface LastPage {
  path: string;
  title: string;
}

export function readLastPage(): LastPage | null {
  try {
    const parsed: unknown = JSON.parse(
      localStorage.getItem(LAST_KEY) ?? "null",
    );
    if (!parsed || typeof parsed !== "object") return null;
    const { path, title } = parsed as Partial<LastPage>;
    if (
      typeof path !== "string" ||
      typeof title !== "string" ||
      !isDocsPath(path) ||
      title.trim() === ""
    ) {
      return null;
    }
    return { path, title: title.slice(0, 160) };
  } catch {
    return null;
  }
}

/** Remember that the reader opened this docs page. Returns the visited set
 *  as it stands afterwards (the in-memory set even if storage refuses). */
export function recordVisit(rawPath: string, title: string): Set<string> {
  const path = normalizePath(rawPath);
  const visited = readVisited();
  if (!isDocsPath(path)) return visited;
  if (!visited.has(path)) {
    visited.add(path);
    // Oldest entries fall off first (Set keeps insertion order).
    while (visited.size > MAX_VISITED) {
      const oldest = visited.values().next().value;
      if (oldest === undefined) break;
      visited.delete(oldest);
    }
    try {
      localStorage.setItem(VISITED_KEY, JSON.stringify([...visited]));
    } catch {
      // Storage unavailable: ticks just won't persist.
    }
  }
  if (!NOT_RESUMABLE.has(path) && title.trim() !== "") {
    try {
      const last: LastPage = { path, title: title.trim().slice(0, 160) };
      localStorage.setItem(LAST_KEY, JSON.stringify(last));
    } catch {
      // Same: the resume link just won't appear.
    }
  }
  return visited;
}

/**
 * Reveal the tick on every visited page link in the document. A link opts
 * in with data-visit-path (its target) and holds a [data-visit-tick]
 * element, hidden until its page counts as visited. The page being read is
 * skipped: its row already says "you are here".
 */
export function markVisitedLinks(
  visited: Set<string>,
  currentPath: string,
): void {
  const current = normalizePath(currentPath);
  document
    .querySelectorAll<HTMLElement>("[data-visit-path]")
    .forEach((link) => {
      const path = normalizePath(link.dataset.visitPath ?? "");
      const isVisited = visited.has(path) && path !== current;
      link.toggleAttribute("data-visited", isVisited);
      const tick = link.querySelector<HTMLElement>("[data-visit-tick]");
      if (tick) tick.hidden = !isVisited;
    });
}
