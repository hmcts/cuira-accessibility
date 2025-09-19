const { expect } = require("@playwright/test");
const data = require("../data/cuiData.json");

class CuiPages {
  constructor(page) {
    this.page = page;
    this.urls = data.urls;
    this.locators = data.locators;
    this.inputs = data.inputs;
    this.elementNames = data.elementNames;
    this.links = data.links;
    this.texts = data.texts;
  }

  async logIn() {
    await this.page.goto(this.urls.demoEndpoint);
    await this.page
      .locator("button#demonew")
      .click();
    await this.page.waitForURL(this.urls.reasonableAdjustment);
    // await this.page.pause();
  }

  async clickCheckbox() {
    const firstCheckBox = this.page.locator(`[id^="${data.locators.checkBoxFirst}"]`).first();
    await firstCheckBox.click();
  }

  async clickContinueBtn() {
    await this.page.getByRole("button", { name: new RegExp(this.elementNames.continueBtn, 'i')}).click();
  }

  async getErrorSummaryLink() {
    return this.page.locator(this.links.errorSummaryLink).first();
  }

  async goToChallengedSpecificAccess() {
    await this.page
      .getByRole("link", {
        name: new RegExp(this.links.challengedSpecficAccess, "i"),
      })
      .click();
  }

  async goToLogOnsAudit() {
    await this.page
      .getByRole("link", { name: new RegExp(this.links.logOnsAudit, "i") })
      .click();
  }

  async goToDeletedUsers() {
    await this.page
      .getByRole("link", { name: new RegExp(this.links.deletedUsers, "i") })
      .click();
  }

  async firstInputField() {
    return this.page.locator(this.locators.firstInputField);
  }

  async fillChallengedSpecificAccessForm() {
    await this.page
      .getByRole("textBox", { name: this.elementNames.userId })
      .fill(this.inputs.userId);
    await this.page
      .locator(this.locators.startDate)
      .fill(this.inputs.startDate);
    await this.page.locator(this.locators.endDate).fill(this.inputs.endDate);
  }

  async fillCaseAuditSearchForm() {
    await this.page
      .getByRole("combobox", { name: this.elementNames.caseTypeID })
      .fill(this.inputs.caseTypeId);
    await this.page
      .locator(this.locators.startDate)
      .fill(this.inputs.startDate);
    await this.page.locator(this.locators.endDate).fill(this.inputs.endDate);
  }

  async fillLogOnsAuditForm() {
    await this.page
      .getByRole("textbox", { name: this.elementNames.userId })
      .fill(this.inputs.logOnsUserId);
    await this.page
      .locator(this.locators.startDate)
      .fill(this.inputs.startDate);
    await this.page.locator(this.locators.endDate).fill(this.inputs.endDate);
  }

  async fillDelUsersForm() {
    await this.page
      .getByRole("textbox", { name: this.elementNames.userId })
      .fill(this.inputs.deletedUserId);
    await this.page
      .locator(this.locators.startDate)
      .fill(this.inputs.deleteSearchStartDate);
    await this.page.locator(this.locators.endDate).fill(this.inputs.endDate);
  }

  async fillCaseAuditSearchFormKeyboard() {
    const CaseTypeIDInput = await this.page.getByRole("combobox", {
      name: new RegExp(this.elementNames.caseTypeID, "i"),
    });
    await expect(CaseTypeIDInput).toBeVisible();
    await CaseTypeIDInput.pressSequentially(this.inputs.caseTypeId);
    await CaseTypeIDInput.press("Enter");
    for (let i = 0; i < 2; i++) {
      await this.page.keyboard.press("Tab");
    }
    const startTime = await this.page.locator(this.locators.startDate);
    await expect(startTime).toBeVisible();
    await startTime.pressSequentially(this.inputs.startDateTyped);
    await startTime.press("Tab");
    await startTime.pressSequentially(this.inputs.startTimeTyped);
    for (let i = 0; i < 2; i++) {
      await this.page.keyboard.press("Tab");
    }
    const endTime = await this.page.locator(this.locators.endDate);
    await expect(endTime).toBeVisible();
    await endTime.pressSequentially(this.inputs.endDateTyped);
    await endTime.press("Tab");
    await endTime.pressSequentially(this.inputs.endTimeTyped);
    for (let i = 0; i < 3; i++) {
      await this.page.keyboard.press("Tab");
    }
    await this.page.keyboard.press("Enter");
    const results = await this.page.getByRole("heading", {
      name: new RegExp(this.elementNames.resultsHeader, "i"),
    });
    await expect(results).toBeVisible();
  }

  async contactCourtNewTabCheck() {
    const contactLink = this.page.getByRole("link", {
      name: new RegExp(this.links.contactCourtLink, "i"),
    });
    expect(await contactLink.getAttribute("target")).toBe("_blank");
    const visibleText = await contactLink.textContent();
    expect(visibleText.toLowerCase()).toContain(this.texts.newTabWarning);
  }

  async paginationNameCheck() {
    const nextPageLink = this.page.getByRole("link", {
      name: new RegExp(this.links.nextPage, "i"),
    });
    await expect(nextPageLink).toBeVisible();
    const lastPageLink = this.page.getByRole("link", {
      name: new RegExp(this.links.lastPage, "i"),
    });
    await expect(lastPageLink).toBeVisible();
    const prevPageLink = this.page.getByRole("link", {
      name: new RegExp(this.links.previousPage, "i"),
    });
    if ((await prevPageLink.count()) > 0) {
      await expect(prevPageLink).toBeVisible();
    }
  }

  async inputFieldsFocus() {
    const inputSelectors = [
      this.locators.firstInputField,
      this.locators.caseRefInputField,
      this.locators.caseTypeIdInputField,
      this.locators.jurisdictionInputField,
      this.locators.startDate,
      this.locators.endDate,
      this.locators.activitySelect,
    ];
    for (const selector of inputSelectors) {
      const input = this.page.locator(selector);
      await input.click();
      await expect(input).toBeFocused();
      await this.focusColourCheck(input);
    }
  }

  async distinctHeaders() {
    const currentUrl = this.page.url();
    let heading1, heading2, paragraph;
    let h1Name, h2Name, pText;

    if (currentUrl == (`${this.urls.base}` + `${this.urls.reasonableAdjustmentEndpoint}`)) {
      h1Name = this.elementNames.reasonableAdjustmentH1;
      h2Name = this.elementNames.reasonableAdjustmentH2;
      pText = this.elementNames.reasonableAdjustmentP;
    } else if (currentUrl == (`${this.urls.base}` + `${this.urls.buildingAdjustmentEndpoint}`)) {
      h1Name = this.elementNames.buildingAdjustmentH1;
      h2Name = this.elementNames.reasonableAdjustmentH2;
      pText = this.elementNames.reasonableAdjustmentP;
    } else if (currentUrl == (`${this.urls.base}` + `${this.urls.documentAdjustmentEndpoint}`)) {
      h1Name = this.elementNames.documentAdjustmentH1;
      h2Name = this.elementNames.reasonableAdjustmentH2;
      pText = this.elementNames.reasonableAdjustmentP;
    } else if (currentUrl === (`${this.urls.base}` + `${this.urls.communicationAdjustmentEndpoint}`)) {
      h1Name = this.elementNames.communicationAdjustmentH1;
      h2Name = this.elementNames.reasonableAdjustmentH2;
      pText = this.elementNames.reasonableAdjustmentP;
    } else if (currentUrl == (`${this.urls.base}` + `${this.urls.comfortAdjustmentEndpoint}`)) {
        h1Name = this.elementNames.comfortAdjustmentH1;
        h2Name = this.elementNames.reasonableAdjustmentH2;
        pText = this.elementNames.reasonableAdjustmentP;
    } else if (currentUrl == (`${this.urls.base}` + `${this.urls.bringSupportEndpoint}`)) {
        h1Name = this.elementNames.bringSupportH1;
        h2Name = this.elementNames.reasonableAdjustmentH2;
        pText = this.elementNames.reasonableAdjustmentP;
    } else if (currentUrl == (`${this.urls.base}` + `${this.urls.hearingAdjustmentEndpoint}`)) {
        h1Name = this.elementNames.hearingAdjustmentH1;
        h2Name = this.elementNames.reasonableAdjustmentH2;
        pText = this.elementNames.reasonableAdjustmentP;
    } else if (currentUrl == (`${this.urls.base}` + `${this.urls.reviewPageEndpoint}`)) {
        h1Name = this.elementNames.reviewPageH1;
        h2Name = this.elementNames.reviewPageH2;
        pText = this.elementNames.reasonableAdjustmentP;
    } else{
      console.log("found url:" + currentUrl);
      throw new Error("URL does not match any known page for header checks.");
    }
    
    heading1 = this.page.getByRole("heading", { name: h1Name});
    const fontSizeh1 = await heading1.evaluate((el) =>
      parseInt(getComputedStyle(el).fontSize, 10),
    );
    heading2 = this.page.getByRole("heading", { name: h2Name, exact: true });
    const fontSizeh2 = await heading2.evaluate((el) =>
      parseInt(getComputedStyle(el).fontSize, 10),
    );
    paragraph = this.page.locator("p").filter({ hasText: pText });
    const fontSizep = await paragraph.evaluate((el) =>
      parseInt(getComputedStyle(el).fontSize, 10),
    );
    expect(fontSizeh1).toBeGreaterThan(fontSizeh2);
    expect(fontSizeh2).toBeGreaterThan(fontSizep);
  }

  async evaluateHeadingOrder() {
    const main = this.page.locator("main");
    const first = main.getByRole("heading").nth(0);
    const second = main.getByRole("heading").nth(1);
    const firstTag = await first.evaluate((el) => el.tagName.toLowerCase());
    const secondTag = await second.evaluate((el) => el.tagName.toLowerCase());
    expect(firstTag).toBe("h1");
    expect(secondTag).toBe("h2");
  }

  async skipToMain() {
    const skipLink = this.page.getByRole("link", {
      name: this.elementNames.skipToMain,
    });
    await expect(skipLink).toBeVisible();
    await expect(await skipLink.getAttribute("href")).toBe(
      this.locators.mainContent,
    );
  }

  async errorHandle() {
    await this.page.locator(`[id^="${this.links.errorSummaryLink}"]`).click();
    const errorInputField = this.page.locator(`[id^="${this.locators.checkBoxFirst}"]`).first();
    await expect(errorInputField).toBeFocused();
  }

  async uniqueLinksCheck() {
    const links = this.page.locator("a");
    const count = await links.count();
    const visibleLinks = [];
    for (let i = 0; i < count; i++) {
      const link = links.nth(i);
      if (await link.isVisible()) {
        const text = (await link.innerText()).trim().toLowerCase();
        const href = await link.getAttribute("href");
        visibleLinks.push({ text, href });
      }
    }
    for (let i = 0; i < visibleLinks.length; i++) {
      for (let j = 0; j < visibleLinks.length; j++) {
        if (i !== j) {
          if (visibleLinks[i].text === visibleLinks[j].text) {
            expect(visibleLinks[i].href).toBe(visibleLinks[j].href);
          } else {
            expect(visibleLinks[i].text).not.toBe(visibleLinks[j].text);
          }
        }
      }
    }
  }

  async pageTitleUnique() {
    const titles = [];
    // await this.page.goto(this.urls.caseAudit);
    // titles.push(await this.page.title());
    // await this.page.goto(this.urls.challengedSpecficAccess);
    // titles.push(await this.page.title());
    // await this.page.goto(this.urls.logOns);
    // titles.push(await this.page.title());
    // await this.page.goto(this.urls.deletedUsers);
    // titles.push(await this.page.title());

    await this.page.goto(this.urls.reasonableAdjustmentEndpoint);
    titles.push(await this.page.title());
    await this.page.goto(this.urls.buildingAdjustmentEndpoint);
    titles.push(await this.page.title());
    await this.page.goto(this.urls.documentAdjustmentEndpoint);
    titles.push(await this.page.title());
    await this.page.goto(this.urls.communicationAdjustmentEndpoint);
    titles.push(await this.page.title());
    await this.page.goto(this.urls.comfortAdjustmentEndpoint);
    titles.push(await this.page.title());
    await this.page.goto(this.urls.bringSupportEndpoint);
    titles.push(await this.page.title());
    await this.page.goto(this.urls.hearingAdjustmentEndpoint);
    titles.push(await this.page.title());
    await this.page.goto(this.urls.reviewPageEndpoint);
    titles.push(await this.page.title());

    for (let i = 0; i < titles.length; i++) {
      for (let j = 0; j < titles.length; j++) {
        if (i !== j) {
          expect(titles[i]).not.toBe(titles[j]);
        }
      }
    }
  }
}

module.exports = { CuiPages };
