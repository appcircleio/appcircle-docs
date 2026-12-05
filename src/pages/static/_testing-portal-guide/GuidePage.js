import React, { useEffect } from "react";
import Head from "@docusaurus/Head";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useLocation } from "@docusaurus/router";
import MDXContent from "@theme/MDXContent";
import StaticPageLayout from "@site/src/components/StaticPage/StaticPageLayout";
import {
  browserLanguages,
  devicePlatform,
  pickLanguage,
  pickPlatform,
  pendingLanguageScript,
} from "@site/src/components/StaticPage/languages";

// Page for the Testing Portal guide for testers (BE-10428), with one guide per
// platform in several languages:
// /static/testing-portal-guide?platform=<ios|android>&lang=<en|tr|de|fr>.
// Without ?platform=, the device decides (iPhone or iPad: iOS, Android:
// Android); on a computer the first platform is shown. Without ?lang=, the
// browser language is used; the first language is the fallback. Every
// language of a guide uses the same heading IDs, so links such as #sign-in
// work in all of them.
//
// guides: { [platform]: [{ code, Content, title, description }] }
export default function GuidePage({ guides }) {
  const platforms = Object.keys(guides);
  const codes = guides[platforms[0]].map((l) => l.code);
  const isBrowser = useIsBrowser();
  const { search, hash } = useLocation();
  // The static HTML is the fallback guide; the browser then switches to the
  // reader's platform and language.
  const platform = isBrowser ? pickPlatform(search, devicePlatform(), platforms) : platforms[0];
  const code = isBrowser ? pickLanguage(search, browserLanguages(), codes) : codes[0];
  const { Content, title, description } = guides[platform].find((l) => l.code === code);

  useEffect(() => {
    if (!isBrowser) return;
    // Tells the pending script not to hide the page if it runs after this
    // render, as it can when the <head> script is added on the client.
    window.__staticPageReady = true;
    document.documentElement.removeAttribute("data-static-pending");
    // The browser scrolled to the #hash in the fallback HTML; go to the same
    // section in this guide.
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [isBrowser, platform, code]);

  return (
    <StaticPageLayout title={title} description={description} lang={code}>
      <Head>
        <script>{pendingLanguageScript(codes, platforms)}</script>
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
