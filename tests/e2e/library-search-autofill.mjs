import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const songs = [{ id: 1, title: "春雨" }, { id: 2, title: "秋风" }];
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    const path = url.pathname;
    if (path === "/" || path.startsWith("/static/")) {
      const filename = path === "/" ? "index.html" : path.slice("/static/".length);
      const contentType = { html: "text/html", js: "text/javascript", css: "text/css" }[filename.split(".").pop()];
      if (!contentType) return route.abort();
      const body = await readFile(new URL("../../app/static/" + filename, import.meta.url));
      return route.fulfill({ contentType, body });
    }
    if (path === "/songs") {
      const keyword = url.searchParams.get("keyword") || "";
      const items = songs.filter((song) => song.title.includes(keyword));
      return route.fulfill({ json: { items, total: items.length } });
    }
    const fixtures = { "/auth/me": { username: "admin" }, "/playlists": [], "/library/stats": { song_count: 2 } };
    return route.fulfill({ json: fixtures[path] || {} });
  });
  await page.goto("http://localhost/");
  await page.reload();
  const search = page.locator("#libraryKeywordInput");
  const rows = page.locator("#songList tr[data-song-id]");
  await rows.nth(1).waitFor();
  assert.equal(await search.inputValue(), "");
  await search.click();
  assert.equal(await search.inputValue(), "");
  assert.equal(await search.evaluate((input) => input.form?.getAttribute("role")), "search");
  assert.equal(await page.locator('input[type=password]').evaluateAll((fields) =>
    fields.length > 0 && fields.every((field) => field.form?.id === "changePasswordForm")), true);
  await search.fill("春雨");
  await search.press("Enter");
  await rows.nth(1).waitFor({ state: "detached" });
  assert.match(await rows.innerText(), /春雨/);
  await page.locator("#libraryKeywordClearBtn").click();
  await rows.nth(1).waitFor();
  assert.equal(await search.inputValue(), "");
  assert.match(await rows.nth(1).innerText(), /秋风/);
  console.log("音乐库搜索表单归属、刷新、聚焦、搜索和清空通过");
} finally {
  await browser.close();
}
