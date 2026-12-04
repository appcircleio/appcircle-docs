import React from "react";
import clsx from "clsx";
import Head from "@docusaurus/Head";
import ErrorBoundary from "@docusaurus/ErrorBoundary";
import { PageMetadata } from "@docusaurus/theme-common";
import LayoutProvider from "@theme/Layout/Provider";
import ErrorPageContent from "@theme/ErrorPageContent";
import styles from "./styles.module.css";

// Layout for standalone pages under /static (src/pages/static).
//
// Products link to these pages directly, for example the Testing Portal's help
// link. They are reachable only by URL: no navbar, sidebar, breadcrumbs, table
// of contents, footer, search, or AI chat, and no links to the rest of the
// docs. They are kept out of the sitemap (docusaurus.config.js) and search
// engines (noindex below).
//
// To add a page, create src/pages/static/<name>.js that renders this layout.
// Put MDX content in a folder that starts with an underscore, such as
// src/pages/static/_<name>/, so Docusaurus does not turn it into a route.
export default function StaticPageLayout({ title, description, lang, className, children }) {
  return (
    <LayoutProvider>
      <PageMetadata title={title} description={description} />
      <Head>
        {/* The page title without the site name, so the page is not tied to a brand. */}
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <html lang={lang} data-static-page="" />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className={clsx("container", styles.main, className)}>
        <ErrorBoundary fallback={(params) => <ErrorPageContent {...params} />}>
          {children}
        </ErrorBoundary>
      </main>
    </LayoutProvider>
  );
}
