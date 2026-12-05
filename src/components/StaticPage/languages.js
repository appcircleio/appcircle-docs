// Language and platform selection for standalone pages under /static.
// A page passes its supported codes; the first one is the fallback.

// Returns the primary subtag of a language tag ("tr-TR" -> "tr") when the
// page supports it, otherwise null.
function toSupported(tag, supported) {
  if (typeof tag !== "string") return null;
  const primary = tag.trim().toLowerCase().split(/[-_]/)[0];
  return supported.includes(primary) ? primary : null;
}

// Picks the language from the ?lang= parameter, then from the browser
// languages, and falls back to the first supported language.
export function pickLanguage(search, browserLanguages, supported) {
  const requested = toSupported(new URLSearchParams(search).get("lang"), supported);
  if (requested) return requested;
  for (const tag of browserLanguages) {
    const match = toSupported(tag, supported);
    if (match) return match;
  }
  return supported[0];
}

export function browserLanguages() {
  if (typeof navigator === "undefined") return [];
  return navigator.languages && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language];
}

// The platform of the reader's device: "ios", "android", or null on a
// computer. iPadOS reports itself as a Mac, so a Mac with a touch screen
// counts as iOS.
export function devicePlatform() {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  if (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return "ios";
  return null;
}

// Picks the platform from the ?platform= parameter, then from the device,
// and falls back to the first supported platform.
export function pickPlatform(search, device, supported) {
  const requested = String(new URLSearchParams(search).get("platform") || "").toLowerCase();
  if (supported.includes(requested)) return requested;
  if (supported.includes(device)) return device;
  return supported[0];
}

// Inline script for <head>. The static HTML is rendered in the fallback
// language (and platform); when the reader needs another one, it hides the
// content until React renders the right one, so the fallback text never
// flashes. It shows the content after 4 seconds anyway, in case the scripts
// fail. The page sets window.__staticPageReady once it has rendered, so the
// script does nothing when it runs later. Keep the platform rules in step
// with devicePlatform() above.
export function pendingLanguageScript(supported, platforms = []) {
  return `(function () {
  try {
    if (window.__staticPageReady) return;
    var supported = ${JSON.stringify(supported)};
    var platforms = ${JSON.stringify(platforms)};
    var params = new URLSearchParams(location.search);
    var pick = function (tag) {
      var primary = String(tag || "").toLowerCase().split(/[-_]/)[0];
      return supported.indexOf(primary) >= 0 ? primary : null;
    };
    var lang = pick(params.get("lang"));
    var tags = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; !lang && i < tags.length; i++) lang = pick(tags[i]);
    var platform = null;
    if (platforms.length) {
      var ua = navigator.userAgent || "";
      var requested = String(params.get("platform") || "").toLowerCase();
      var device = /android/i.test(ua) ? "android"
        : /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ? "ios" : null;
      platform = platforms.indexOf(requested) >= 0 ? requested : platforms.indexOf(device) >= 0 ? device : platforms[0];
    }
    if ((lang && lang !== supported[0]) || (platform && platform !== platforms[0])) {
      var root = document.documentElement;
      root.setAttribute("data-static-pending", "");
      setTimeout(function () { root.removeAttribute("data-static-pending"); }, 4000);
    }
  } catch (e) {}
})();`;
}
