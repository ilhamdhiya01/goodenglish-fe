import { expect, it } from "vitest";

import { spokenForm } from "../verb-forms.helper";

it('says "red" only for the past of read', () => {
  expect(spokenForm("read", "red")).toBe("red");
  expect(spokenForm("read", "read /red/")).toBe("red");
  expect(spokenForm("read", "rid")).toBe("read");
  expect(spokenForm("read")).toBe("read");
  expect(spokenForm("bed", "red")).toBe("bed");
});
