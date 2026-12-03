import React from "react";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import useIsBrowser from "@docusaurus/useIsBrowser";
import styles from "./styles.module.css";

// Language pills for a static page. Each language stays on the same URL and
// only changes ?lang=. The #hash is kept, so the reader stays in the same
// section when every language uses the same heading IDs.
export default function LanguageSwitcher({ languages, current }) {
  const { pathname, search, hash } = useLocation();
  const isBrowser = useIsBrowser();
  // On the first load the router reports no hash; read it from the address bar.
  const section = hash || (isBrowser ? window.location.hash : "");

  const hrefFor = (code) => {
    const params = new URLSearchParams(search);
    params.set("lang", code);
    return `${pathname}?${params.toString()}${section}`;
  };

  return (
    <nav className={styles.switcher} aria-label="Language">
      {languages.map(({ code, label }) =>
        code === current ? (
          <span key={code} lang={code} className={styles.current} aria-current="true">
            {label}
          </span>
        ) : (
          <Link key={code} lang={code} hrefLang={code} className={styles.link} to={hrefFor(code)}>
            {label}
          </Link>
        ),
      )}
    </nav>
  );
}
