import { describe, expect, it } from "vitest";

import { isInAppBrowser } from "../in-app-browser.helper";

describe("isInAppBrowser", () => {
  it("knows the in-app browsers", () => {
    for (const ua of [
      "Mozilla/5.0 (iPhone) AppleWebKit Mobile Instagram 300.0",
      "Mozilla/5.0 (Linux; Android 14) [FB_IAB/FB4A;FBAV/450.0;]",
      "Mozilla/5.0 (iPhone) Mobile Line/13.0.0",
      "Mozilla/5.0 (Linux; Android 13) musical_ly_2023 BytedanceWebview",
    ])
      expect(isInAppBrowser(ua)).toBe(true);
  });
  it("leaves Chrome and Safari alone", () => {
    for (const ua of [
      "Mozilla/5.0 (Linux; Android 14) AppleWebKit Chrome/131.0 Mobile Safari/537.36",
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0) Version/18.0 Mobile Safari/604.1",
    ])
      expect(isInAppBrowser(ua)).toBe(false);
  });
});
