import posthog from "posthog-js/dist/module.full.no-external";

/** The part of the statistics that needs a yes: it sets cookies and records visits. See stats.ts. */
export function start(key: string | undefined) {
  if (!key) return;
  if (!posthog.__loaded)
    posthog.init(key, {
      api_host: "https://eu.i.posthog.com",
      ui_host: "https://eu.posthog.com",
      defaults: "2025-11-30",
      // Everything is in our own files, so that no script comes from another site.
      disable_external_dependency_loading: true,
      disable_surveys: true,
      cross_subdomain_cookie: false,
      // Visits.tsx counts each page once, as it does for everybody.
      capture_pageview: false,
      capture_pageleave: true,
      autocapture: true,
      capture_heatmaps: true,
      capture_performance: { web_vitals: true, network_timing: false },
      session_recording: { maskAllInputs: true },
    });
  return posthog;
}

/** Taking back the yes removes what it left in the browser. */
export async function stop() {
  if (posthog.__loaded) {
    posthog.opt_out_capturing();
    // Otherwise it writes the cookie again when the page closes.
    posthog.set_config({ disable_persistence: true });
  }
  for (const storage of [localStorage, sessionStorage]) {
    for (const name of Object.keys(storage)) if (/^_*ph_/.test(name)) storage.removeItem(name);
  }
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (/^_*ph_/.test(name)) document.cookie = `${name}=; path=/; max-age=0`;
  }
  // A new start without the script.
  location.reload();
}
