import { expect, test } from "@playwright/test";
import fs from "node:fs/promises";

const viewports = [
  { width: 320, height: 568 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
];

for (const viewport of viewports) {
  test(`responsive layout at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/text-behind-image");

    await expect(page.getByRole("heading", { name: "Text Behind Image Maker" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Try the sample" })).toBeVisible();

    if (viewport.width === 1366) {
      await page.screenshot({ path: "test-results/before-desktop.png", fullPage: true });
    }

    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });
}

test("sample upload, editing, history, zoom and export", async ({ page }) => {
  test.setTimeout(180_000);
  const consoleErrors: string[] = [];
  const failedRequests: string[] = [];
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      !message.text().includes("TensorFlow Lite XNNPACK delegate")
    ) {
      consoleErrors.push(message.text());
    }
  });
  page.on("requestfailed", (request) => failedRequests.push(request.url()));

  await page.goto("/text-behind-image");
  await page.getByRole("button", { name: "Try the sample" }).click();

  await expect(page.getByText("Foreground ready", { exact: false })).toBeVisible({ timeout: 120_000 });
  await page.screenshot({ path: "test-results/after-sample-desktop.png", fullPage: true });
  await expect(page.getByRole("button", { name: "Download PNG" })).toBeEnabled();

  const textInput = page.getByLabel("Text");
  await textInput.fill("CREATE 2026");
  await page.getByLabel("Font").selectOption("Poppins");
  await page.getByLabel("Size").fill("180");
  await page.getByLabel("Weight").selectOption("700");
  await page.getByLabel("Opacity").fill("85");
  await page.getByRole("slider", { name: /^Rotation/ }).fill("12");

  await expect(page.getByLabel("Size")).toHaveValue("180");
  await expect(page.getByLabel("Opacity")).toHaveValue("85");

  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByRole("button", { name: "Redo" })).toBeEnabled();
  await page.getByRole("button", { name: "Redo" }).click();

  await page.getByRole("button", { name: "Zoom in" }).click();
  await expect(page.getByRole("button", { name: "Fit canvas to screen" })).toContainText("125%");
  await page.getByRole("button", { name: "Fit canvas to screen" }).click();
  await expect(page.getByRole("button", { name: "Fit canvas to screen" })).toContainText("100%");

  const downloadPromise = page.waitForEvent("download", { timeout: 30_000 });
  await page.getByRole("button", { name: "Download PNG" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/text-behind-image\.png$/);
  const exportPath = "test-results/export.png";
  await download.saveAs(exportPath);
  const png = await fs.readFile(exportPath);
  expect(png.subarray(1, 4).toString()).toBe("PNG");
  expect(png.readUInt32BE(16)).toBe(1200);
  expect(png.readUInt32BE(20)).toBe(800);

  await page.getByRole("button", { name: "Reset text" }).click();
  await expect(textInput).toHaveValue("CREATE");

  expect(consoleErrors).toEqual([]);
  expect(failedRequests).toEqual([]);
});

test("invalid upload shows a meaningful error", async ({ page }) => {
  await page.goto("/text-behind-image");
  const input = page.locator('input[type="file"]');
  await input.setInputFiles({
    name: "notes.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("not an image"),
  });
  await expect(page.getByText("Please upload a JPG, PNG or WebP image.")).toBeVisible();
});
