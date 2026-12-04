import React, { useEffect } from "react";
import Head from "@docusaurus/Head";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useLocation } from "@docusaurus/router";
import MDXContent from "@theme/MDXContent";
import StaticPageLayout from "@site/src/components/StaticPage/StaticPageLayout";
import {
  browserLanguages,
  pickLanguage,
  pendingLanguageScript,
} from "@site/src/components/StaticPage/languages";

// Shared page for the Testing Portal guides for testers (BE-10428), one per
// platform: /static/testing-portal-guide/ios and /static/testing-portal-guide/android,
// opened from the portal's help link with ?lang=<en|tr|de|fr>. Without ?lang=,
// the browser language is used; the first language is the fallback. Every
// language of a guide uses the same heading IDs, so links such as #sign-in
// work in all of them.
//
// languages: [{ code, Content, title, description }]
export default function GuidePage({ languages }) {
  const codes = languages.map((l) => l.code);
  const isBrowser = useIsBrowser();
  const { search, hash } = useLocation();
  // The static HTML is English; the browser then switches to the reader's language.
  const code = isBrowser ? pickLanguage(search, browserLanguages(), codes) : codes[0];
  const { Content, title, description } = languages.find((l) => l.code === code);

  useEffect(() => {
    if (!isBrowser) return;
    document.documentElement.removeAttribute("data-static-pending");
    // The browser scrolled to the #hash in the English HTML; go to the same
    // section in this language.
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) target.scrollIntoView();
    }
  }, [isBrowser, code]);

  return (
    <StaticPageLayout title={title} description={description} lang={code}>
      <Head>
        <script>{pendingLanguageScript(codes)}</script>
      </Head>
      <div data-static-content>
        <h1>{title}</h1>
        <article className="markdown">
          <MDXContent>
            <Content />
          </MDXContent>
        </article>
      </div>
    </StaticPageLayout>
  );
}
