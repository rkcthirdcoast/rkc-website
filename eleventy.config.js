// Eleventy turns the editor's content (content/) into pages, using rkc.css.
// Templates live in _includes/, data loaders in _data/, output goes to _site/.
import { teamCode, teamLabel, teamShort, rkcName, chicago, isUpcoming } from "./lib/format.js";

export default function (eleventyConfig) {
  // Repo files that are not pages
  for (const f of ["README.md", "CLAUDE.md", "AGENTS.md", "admin/**", "style-sample.html", "_site/**", "node_modules/**"]) {
    eleventyConfig.ignores.add(f);
  }

  // Copied to the site as-is
  for (const p of ["rkc.css", "site.js", "fonts", "images", "admin", "style-sample.html", "_redirects", "_headers"]) {
    eleventyConfig.addPassthroughCopy(p);
  }

  // News posts are Markdown written in the editor. Raw HTML in a post (scripts, iframes, forms) is
  // shown as text, never run as code.
  eleventyConfig.amendLibrary("md", (md) => md.set({ html: false }));

  // Structured data (JSON-LD) inside <script>: escape "<" so a value can never close the tag
  eleventyConfig.addFilter("jsonLd", (obj) => JSON.stringify(obj).replace(/</g, "\\u003c"));

  // Formatting: every date shows in Central time, whatever the build server's clock
  eleventyConfig.addFilter("chicago", chicago);
  eleventyConfig.addFilter("teamLabel", teamLabel);
  eleventyConfig.addFilter("teamShort", teamShort);
  eleventyConfig.addFilter("teamCode", teamCode);
  eleventyConfig.addFilter("rkcName", rkcName);
  eleventyConfig.addFilter("upcoming", (matches) => (matches || []).filter(isUpcoming));
  eleventyConfig.addFilter("results", (matches) =>
    (matches || []).filter((m) => m.status === "final").slice().reverse());
  eleventyConfig.addFilter("forTeam", (list, team) => (list || []).filter((x) => x.team === team));
  eleventyConfig.addFilter("isUpcoming", isUpcoming);
  // Up to n other posts with the same team tag, newest first
  eleventyConfig.addFilter("relatedPosts", (posts, url, tag, n = 3) =>
    (posts || []).filter((p) => p.url !== url && p.data.team_tag === tag).slice().reverse().slice(0, n));
  // Headings never end with a period (house style). Used on intern-written headlines.
  eleventyConfig.addFilter("noEndPeriod", (t) => String(t ?? "").replace(/\s*\.+\s*$/, ""));
  eleventyConfig.addFilter("activeOnly", (list) => (list || []).filter((x) => x.active !== false));
  eleventyConfig.addFilter("byTag", (posts, tag) => (posts || []).filter((p) => p.data.team_tag === tag));
  eleventyConfig.addFilter("homeOnly", (list) => (list || []).filter((m) => m.home_away === "home"));
  eleventyConfig.addFilter("byCategory", (list, cat) => (list || []).filter((p) => (p.category || "club") === cat));
  // Latest season's finished matches for one team, oldest first, with a W-D-L record.
  eleventyConfig.addFilter("seasonResults", (matches, team) => {
    const year = (m) => Number(new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone: "America/Chicago" }).format(new Date(m.date)));
    const finals = (matches || []).filter((m) => m.team === team && m.status === "final");
    if (!finals.length) return null;
    const latest = Math.max(...finals.map(year));
    const list = finals.filter((m) => year(m) === latest).sort((a, b) => new Date(a.date) - new Date(b.date));
    const w = list.filter((m) => m.rkc_score > m.opponent_score).length;
    const l = list.filter((m) => m.rkc_score < m.opponent_score).length;
    return { year: latest, list, w, d: list.length - w - l, l };
  });
  eleventyConfig.addFilter("head", (list, n) => (list || []).slice(0, n));
  // Partner descriptions: plain text, blank line = new paragraph, [text](https://...) = link. Everything else is escaped.
  eleventyConfig.addFilter("simpleText", (text) => {
    const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    return String(text || "").trim().split(/\n\s*\n/).map((para) =>
      "<p>" + esc(para.trim()).replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>') + "</p>").join("\n");
  });
  eleventyConfig.addFilter("activeWithLogo", (list) => (list || []).filter((p) => p.active !== false && p.logo));
  // Alumni: earliest RKC season first, then by name (Tim, 2026-12-03: matches the "15 and counting" graphic)
  eleventyConfig.addFilter("alumniList", (list) => (list || []).filter((p) => p.alumni).sort((a, b) =>
    String((a.seasons || [])[0] || "9999").localeCompare(String((b.seasons || [])[0] || "9999")) ||
    String(a.name).localeCompare(String(b.name))));
  // "Sample City SC" -> "SCS": stand-in badge when an opponent has no logo
  eleventyConfig.addFilter("initials", (name) =>
    String(name || "").split(/\s+/).filter(Boolean).slice(0, 3).map((w) => w[0]).join("").toUpperCase());

  return {
    dir: { input: ".", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md"],
    htmlTemplateEngine: "njk",
    // News posts are written by interns: never run their text through a template engine
    markdownTemplateEngine: false,
  };
}
