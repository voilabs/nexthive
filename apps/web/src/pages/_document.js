import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  // `lang` is filled in from the active i18n locale.
  return (
    <Html>
      <Head>
        {/* Scroll-reveal content stays visible when JavaScript is off. */}
        <noscript>
          <style>{".nh-reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
