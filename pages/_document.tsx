import { Head, Html, Main, NextScript } from "next/document";

// On a refresh, browsers show the top of the page for a moment before going back
// to where the visitor was, and lazy images start out blank. Going there and
// loading the images on screen before the first paint avoids both flashes.
const refreshWithoutFlash = `
try {
  var key = "scrollY";
  var nav = performance.getEntriesByType("navigation")[0];
  var y = sessionStorage.getItem(key);
  if (nav && nav.type === "reload" && y) {
    window.scrollTo(0, +y);
    document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
      var box = img.getBoundingClientRect();
      if (box.height && box.top < innerHeight && box.bottom > 0) img.loading = "eager";
    });
  }
  addEventListener("pagehide", function () {
    sessionStorage.setItem(key, window.scrollY);
  });
} catch (e) {}
`;

export default function Document() {
  return (
    // Dark from the very start, so there's no white before the page appears
    <Html lang="en" style={{ backgroundColor: "#25274D" }}>
      <Head />
      <body>
        <Main />
        <script dangerouslySetInnerHTML={{ __html: refreshWithoutFlash }} />
        <NextScript />
      </body>
    </Html>
  );
}
