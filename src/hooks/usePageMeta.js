import { useEffect } from "react";
import { SITE_URL } from "../config/business";

const upsert = (selector, create) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
};

const setMeta = (attr, key, content) => {
  const el = upsert(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement("meta");
    m.setAttribute(attr, key);
    return m;
  });
  el.setAttribute("content", content);
};

const removeEl = (selector) => document.head.querySelector(selector)?.remove();

/**
 * Sets title, description, canonical, Open Graph and robots for a page.
 * `path` is the canonical path ("/services"); omit it for pages that
 * should not be indexed (404, thank-you) and pass `noindex`.
 */
export const usePageMeta = ({ title, description, path, noindex = false }) => {
  useEffect(() => {
    document.title = title;
    if (description) {
      setMeta("name", "description", description);
      setMeta("property", "og:description", description);
    }
    setMeta("property", "og:title", title);

    if (path && !noindex) {
      const url = `${SITE_URL}${path}`;
      upsert('link[rel="canonical"]', () => {
        const l = document.createElement("link");
        l.rel = "canonical";
        return l;
      }).href = url;
      setMeta("property", "og:url", url);
    } else {
      removeEl('link[rel="canonical"]');
      removeEl('meta[property="og:url"]');
    }

    if (noindex) setMeta("name", "robots", "noindex, follow");
    else removeEl('meta[name="robots"]');
  }, [title, description, path, noindex]);
};
