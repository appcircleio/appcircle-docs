// Language selection for standalone pages under /static.
// A page passes its supported language codes; the first one is the fallback.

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

// Inline script for <head>. The static HTML is rendered in the fallback
// language; when the reader needs another language, it hides the content
// until React renders the right one, so the fallback text never flashes.
// It shows the content after 4 seconds anyway, in case the scripts fail.
export function pendingLanguageScript(supported) {
  return `(function () {
  try {
    var supported = ${JSON.stringify(supported)};
    var pick = function (tag) {
      var primary = String(tag || "").toLowerCase().split(/[-_]/)[0];
      return supported.indexOf(primary) >= 0 ? primary : null;
    };
    var lang = pick(new URLSearchParams(location.search).get("lang"));
    var tags = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; !lang && i < tags.length; i++) lang = pick(tags[i]);
    if (lang && lang !== supported[0]) {
      var root = document.documentElement;
      root.setAttribute("data-static-pending", "");
      setTimeout(function () { root.removeAttribute("data-static-pending"); }, 4000);
    }
  } catch (e) {}
})();`;
}
