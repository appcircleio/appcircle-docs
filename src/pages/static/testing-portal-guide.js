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
import En from "./_testing-portal-guide/en.mdx";
import Tr from "./_testing-portal-guide/tr.mdx";
import De from "./_testing-portal-guide/de.mdx";
import Fr from "./_testing-portal-guide/fr.mdx";

// Testing Portal guide for testers (BE-10428), opened from the portal's help
// link: /static/testing-portal-guide?lang=<en|tr|de|fr>. Without ?lang=, the
// browser language is used; English is the fallback. Every language uses the
// same heading IDs, so links such as #install-ios work in all of them.
const LANGUAGES = [
  {
    code: "en",
    Content: En,
    title: "Testing Portal Guide for Testers",
    description:
      "Learn how to open the Testing Portal, sign in, find a shared version, and install it on your iOS or Android device.",
  },
  {
    code: "tr",
    Content: Tr,
    title: "Test Kullanıcıları için Testing Portal Rehberi",
    description:
      "Testing Portal'ı açmayı, giriş yapmayı, paylaşılan bir sürümü bulmayı ve iOS ya da Android cihazınıza yüklemeyi öğrenin.",
  },
  {
    code: "de",
    Content: De,
    title: "Testing Portal-Anleitung für Tester",
    description:
      "Erfahren Sie, wie Sie das Testing Portal öffnen, sich anmelden, eine geteilte Version finden und auf Ihrem iOS- oder Android-Gerät installieren.",
  },
  {
    code: "fr",
    Content: Fr,
    title: "Guide du Testing Portal pour les testeurs",
    description:
      "Découvrez comment ouvrir le Testing Portal, vous connecter, trouver une version partagée et l'installer sur votre appareil iOS ou Android.",
  },
];
const CODES = LANGUAGES.map((l) => l.code);

export default function TestingPortalGuide() {
  const isBrowser = useIsBrowser();
  const { search, hash } = useLocation();
  // The static HTML is English; the browser then switches to the reader's language.
  const code = isBrowser ? pickLanguage(search, browserLanguages(), CODES) : CODES[0];
  const { Content, title, description } = LANGUAGES.find((l) => l.code === code);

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
        <script>{pendingLanguageScript(CODES)}</script>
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
