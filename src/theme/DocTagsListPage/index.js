import React from "react";
import Head from "@docusaurus/Head";
import Original from "@theme-original/DocTagsListPage";

// Tag pages are thin, auto-generated listings. Keep them crawlable so search
// engines can follow their links, but out of the index and the sitemap.
export default function DocTagsListPageWrapper(props) {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex, follow" />
      </Head>
      <Original {...props} />
    </>
  );
}
