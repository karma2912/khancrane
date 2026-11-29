// Google Ads + GA4 via gtag.js. All IDs come from build-time env vars
// (Vite bakes them in at build time, so redeploy after changing them).
//
// Debug: open any page with ?debug_tracking=1 to log every event to the
// console and to a small on-screen panel (sticks for the browser tab;
// ?debug_tracking=0 turns it off). GA4 events then also show in DebugView.

const env = import.meta.env;
const ADS_ID = env.VITE_GOOGLE_ADS_ID || ""; // e.g. AW-123456789
const GA4_ID = env.VITE_GA4_ID || ""; // e.g. G-XXXXXXXXXX
const LABELS = {
  call: env.VITE_ADS_LABEL_CALL || "",
  whatsapp: env.VITE_ADS_LABEL_WHATSAPP || "",
  lead: env.VITE_ADS_LABEL_LEAD || "",
};

const DEBUG_KEY = "debug_tracking";

const readDebugFlag = () => {
  try {
    const param = new URLSearchParams(window.location.search).get(DEBUG_KEY);
    if (param === "1") sessionStorage.setItem(DEBUG_KEY, "1");
    if (param === "0") sessionStorage.removeItem(DEBUG_KEY);
    return sessionStorage.getItem(DEBUG_KEY) === "1";
  } catch {
    return new URLSearchParams(window.location.search).get(DEBUG_KEY) === "1";
  }
};

const debug = typeof window !== "undefined" && readDebugFlag();
let panel;

const debugLog = (message, data) => {
  if (!debug) return;
  console.info("[tracking]", message, data ?? "");
  try {
    if (!panel) {
      panel = document.createElement("div");
      panel.setAttribute("aria-live", "polite");
      panel.style.cssText =
        "position:fixed;left:8px;bottom:8px;z-index:9999;max-width:min(92vw,420px);max-height:40vh;overflow:auto;" +
        "background:rgba(0,0,0,.85);color:#9f9;font:12px/1.4 monospace;padding:8px;border-radius:6px;pointer-events:none";
      document.body.appendChild(panel);
    }
    const line = document.createElement("div");
    line.textContent = `${new Date().toLocaleTimeString()} ${message} ${data ? JSON.stringify(data) : ""}`;
    panel.appendChild(line);
    panel.scrollTop = panel.scrollHeight;
  } catch {
    /* debug panel is best-effort */
  }
};

window.dataLayer = window.dataLayer || [];
function gtag() {
  // gtag.js expects the real `arguments` object, not an array.
  window.dataLayer.push(arguments);
}
window.gtag = window.gtag || gtag;

let started = false;

export const initTracking = () => {
  if (started) return;
  started = true;

  debugLog("config", {
    ads: ADS_ID || "(missing)",
    ga4: GA4_ID || "(missing)",
    labels: {
      call: LABELS.call || "(missing)",
      whatsapp: LABELS.whatsapp || "(missing)",
      lead: LABELS.lead || "(missing)",
    },
  });
  if (!ADS_ID && !GA4_ID) return;

  window.gtag("js", new Date());
  if (GA4_ID) {
    window.gtag("config", GA4_ID, { send_page_view: false, ...(debug ? { debug_mode: true } : {}) });
  }
  if (ADS_ID) window.gtag("config", ADS_ID);

  // Load the library after the page has rendered so it doesn't compete
  // with the hero image. Events fired before then are queued in dataLayer.
  const load = () => {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID || ADS_ID)}`;
    document.head.appendChild(s);
  };
  if (document.readyState === "complete") load();
  else window.addEventListener("load", load, { once: true });
};

const sendAdsConversion = (kind, extra = {}) => {
  const label = LABELS[kind];
  if (!ADS_ID || !label) {
    debugLog(`ads conversion "${kind}" skipped (missing ${!ADS_ID ? "VITE_GOOGLE_ADS_ID" : `label for ${kind}`})`);
    return;
  }
  const params = { send_to: `${ADS_ID}/${label}`, ...extra };
  window.gtag("event", "conversion", params);
  debugLog(`ads conversion "${kind}"`, params);
};

const sendGa4Event = (name, params = {}) => {
  if (!GA4_ID) {
    debugLog(`ga4 "${name}" skipped (missing VITE_GA4_ID)`, params);
    return;
  }
  window.gtag("event", name, { send_to: GA4_ID, ...params });
  debugLog(`ga4 "${name}"`, params);
};

export const trackPageView = (path) => {
  sendGa4Event("page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
};

export const trackCall = (placement) => {
  sendGa4Event("click_call", { placement });
  sendAdsConversion("call");
};

export const trackWhatsApp = (placement) => {
  sendGa4Event("click_whatsapp", { placement });
  sendAdsConversion("whatsapp");
};

// `id` dedupes the conversion in Google Ads if it is ever sent twice.
export const trackLead = ({ id, equipment }) => {
  sendGa4Event("generate_lead", { equipment });
  sendAdsConversion("lead", id ? { transaction_id: id } : {});
};
