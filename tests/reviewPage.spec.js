const { test, expect, describe } = require("@playwright/test");
const { AxeUtils } = require("../utils/axeUtils");
const { CuiPages } = require("../page-objects/cui");
const data = require("../data/cuiData.json");

describe("@cui @reviewPage", () => {
  let reviewPage;
  let axe;

  test.beforeEach(async ({ page }) => {
    axe = new AxeUtils(page);
    reviewPage = new CuiPages(page);
    await reviewPage.logIn();
    await page.goto(data.urls.reviewPageEndpoint);
  });

  test("@axe homepage is accessible", async ({ page }) => {
    await axe.audit(page);
  });

  test("@checklist 1. Headings are visually distinct", async ({ page }) => {
    await reviewPage.distinctHeaders();
    await axe.audit({ rules: "p-as-heading" });
  });

  test("@checklist 2. Heading levels are in a logical order", async ({ page }) => {
    await reviewPage.evaluateHeadingOrder();
    await axe.audit({ rules: ["heading-order", "page-has-heading-one"] });
  });

  test("@checklist 3. Skip to main content link", async ({ page }) => {
    await reviewPage.skipToMain();
    await axe.audit({ rules: ["bypass", "skip-link"] });
  });

  test("@checklist 4. Page Title not missing", async ({ page }) => {
    await axe.audit({ rules: "document-title" });
  });

  test("@checklist 5. Page Title is descriptive", async ({ page }) => {
    expect(await page.title()).toMatch(
      new RegExp(data.elementNames.reviewPageTitle),
    );
  });

  test("@checklist 6. Page Title is unique", async ({ page }) => {
    await reviewPage.pageTitleUnique();
  });

  test("@checklist 7. Colour contrast", async ({ page }) => {
    // Must perform Manual check
    await axe.audit({ rules: "color-contrast" });
    await page.getByRole("button", { name: new RegExp(data.elementNames.newSupportBtn, "i") }).focus();
    await axe.audit({ rules: "color-contrast" });
    await page.getByRole("button", { name: new RegExp(data.elementNames.submitBtn, "i") }).hover();
    await axe.audit({ rules: "color-contrast" });
    await page.getByRole("link", { name: new RegExp(data.links.cancelLink, "i") }).hover();
    await axe.audit({ rules: "color-contrast" });
  });

  test("@checklist 8. Links open in new tab", async ({ page }) => {
    await reviewPage.contactCourtNewTabCheck();
  });

  test("@checklist 9. Links are unique", async ({ page }) => {
    await axe.audit({ rules: "link-name" });
    await axe.audit({ rules: "link-in-text-block" });
    await reviewPage.uniqueLinksCheck();
  });

  test("@checklist 10. Correct language", async ({ page }) => {
    await axe.audit({ rules: "html-has-lang" });
    await axe.audit({ rules: "html-lang-valid" });
    await axe.audit({ rules: "valid-lang" });

    const lang = await page.getAttribute("html", "lang");
    expect(lang).toBe("en");
  });

  test.skip("@checklist @smoke 11. Error handling (LAU-1148)", async ({ page }) => {
    
  });

  test("Keyboard User Test", async ({ page }) => {
    await reviewPage.fillreviewPageSearchFormKeyboard();
  });
});
