import { chromium } from "playwright-core";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await b.newPage({ deviceScaleFactor: 0.45 });
p.setDefaultTimeout(3500);
await p.route("https://offline.test/",route=>route.fulfill({path:"Himalaya.html",contentType:"text/html"})); await p.goto("https://offline.test/");
await p.waitForSelector(".current");
await p.click('[aria-label="Next slide"]');
await p.waitForSelector(".current h1");
await p.evaluate(() => document.fonts.ready);
for (const width of [1440, 768, 390, 320]) {
  await p.setViewportSize({ width, height: 900 });
  console.log(width, await p.evaluate(() => document.body.scrollWidth));
  await p.waitForTimeout(800);
  await p.screenshot({ path: "/tmp/" + width + ".png" });
}
await p.locator("article button").first().click();
await p.getByText("Request a quote", { exact: true }).click();
for (const [i, s] of [
  "Test",
  "1234567890",
  "test@example.com",
  "Test road",
].entries())
  await p.locator("input").nth(i).fill(s);
const download = p.waitForEvent("download");
await p.getByText("Download request").click();
const file = await (await download).path();
const {readFileSync}=await import("node:fs");
if (!readFileSync(file,"utf8").includes("Chakki Fresh Aata · 5 kg")) throw Error("Missing pack");
await p.getByText("Quote request ready").waitFor();
console.log("passed");
await b.close();
