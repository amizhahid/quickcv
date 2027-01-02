import test from "node:test";
import assert from "node:assert/strict";
import { URL_LOCALES, stripLocale, localizedPath, hreflangLanguages, isUrlLocale, isLocalizablePath } from "../lib/locale-path.ts";
import { buildLocaleMetadata, resolveLocaleRoute, getLocaleSitemapPaths, getLocaleStaticParams } from "../lib/locale-routes.ts";

test("locale path helpers keep EN root paths and prefix other locales", () => {
  assert.deepEqual([...URL_LOCALES], ["bn", "pt", "es", "fr"]);
  assert.equal(isUrlLocale("bn"), true);
  assert.equal(isUrlLocale("en"), false);
  assert.deepEqual(stripLocale("/bn"), { locale: "bn", path: "/" });
  assert.deepEqual(stripLocale("/bn/bank-job-cv"), { locale: "bn", path: "/bank-job-cv" });
  assert.deepEqual(stripLocale("/examples/teacher"), { locale: null, path: "/examples/teacher" });
  assert.equal(localizedPath("/", "en"), "/");
  assert.equal(localizedPath("/", "bn"), "/bn");
  assert.equal(localizedPath("/templates/modern", "pt"), "/pt/templates/modern");
});

test("hreflang set includes all locales and x-default to EN", () => {
  const langs = hreflangLanguages("/bank-job-cv");
  assert.equal(langs.en, "https://quickcv.cv/bank-job-cv");
  assert.equal(langs["x-default"], "https://quickcv.cv/bank-job-cv");
  assert.equal(langs.bn, "https://quickcv.cv/bn/bank-job-cv");
  assert.equal(langs.pt, "https://quickcv.cv/pt/bank-job-cv");
  assert.equal(langs.es, "https://quickcv.cv/es/bank-job-cv");
  assert.equal(langs.fr, "https://quickcv.cv/fr/bank-job-cv");
});

test("BN home and bank job metadata are localized with self canonical + hreflang", () => {
  const home = buildLocaleMetadata("bn", []);
  assert.match(String(home.title), /[\u0980-\u09FF]/);
  assert.equal(home.alternates?.canonical, "https://quickcv.cv/bn");
  assert.equal(home.alternates?.languages?.en, "https://quickcv.cv/");
  assert.equal(home.alternates?.languages?.["x-default"], "https://quickcv.cv/");
  assert.equal(home.alternates?.languages?.bn, "https://quickcv.cv/bn");

  const bank = buildLocaleMetadata("bn", ["bank-job-cv"]);
  assert.match(String(bank.title), /[\u0980-\u09FF]/);
  assert.equal(bank.alternates?.canonical, "https://quickcv.cv/bn/bank-job-cv");
  assert.equal(bank.alternates?.languages?.bn, "https://quickcv.cv/bn/bank-job-cv");
  assert.equal(bank.alternates?.languages?.en, "https://quickcv.cv/bank-job-cv");
  assert.equal(bank.alternates?.languages?.["x-default"], "https://quickcv.cv/bank-job-cv");

  const ptTemplates = buildLocaleMetadata("pt", ["templates"]);
  assert.equal(ptTemplates.alternates?.canonical, "https://quickcv.cv/pt/templates");
  assert.ok(ptTemplates.alternates?.languages);
});

test("locale routes cover requested scope and reject unknown paths", () => {
  assert.equal(resolveLocaleRoute([])?.kind, "home");
  for (const path of ["templates", "examples", "guides", "builder", "cover-letter", "photo-resizer", "ats", "pricing"]) {
    assert.ok(resolveLocaleRoute([path]), path);
  }
  assert.equal(resolveLocaleRoute(["bank-job-cv"])?.kind, "job");
  assert.equal(resolveLocaleRoute(["templates", "modern"])?.kind, "template");
  assert.equal(resolveLocaleRoute(["examples", "teacher"])?.kind, "example");
  assert.equal(resolveLocaleRoute(["guides", "cv-summary"])?.kind, "guide");
  for (const path of ["biodata", "circulars", "result-admit-card"]) {
    assert.equal(resolveLocaleRoute([path])?.kind, path, path);
    assert.equal(isLocalizablePath(`/${path}`), true, path);
  }
  assert.equal(isLocalizablePath("/admin"), false);
  assert.equal(isLocalizablePath("/c/abc"), false);
  assert.equal(isLocalizablePath("/"), true);
  assert.equal(resolveLocaleRoute(["nope"]), null);
  assert.equal(resolveLocaleRoute(["templates", "nope"]), null);
});

test("locale sitemap paths and static params include all locales and key pages", () => {
  const paths = getLocaleSitemapPaths();
  assert.ok(paths.includes("/"));
  assert.ok(paths.includes("/bank-job-cv"));
  assert.ok(paths.includes("/templates/modern"));
  assert.ok(paths.includes("/examples/teacher"));
  assert.ok(paths.includes("/guides/cv-summary"));
  assert.ok(paths.includes("/photo-resizer"));
  assert.ok(paths.includes("/cover-letter"));
  const params = getLocaleStaticParams();
  assert.equal(params.length, paths.length * 4 + 4 * 3);
  for (const locale of ["bn", "pt", "es", "fr"]) {
    assert.ok(params.some((p) => p.locale === locale && !p.slug));
    assert.ok(params.some((p) => p.locale === locale && p.slug?.join("/") === "bank-job-cv"));
    assert.ok(params.some((p) => p.locale === locale && p.slug?.join("/") === "builder"));
  }
});
