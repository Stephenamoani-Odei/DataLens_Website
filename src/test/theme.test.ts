import { describe, expect, it } from "vitest";
import { resolveTheme } from "../site/lib/theme.js";
describe("resolveTheme", () => {
  it("honours explicit choices", () => { expect(resolveTheme("light", true)).toBe("light"); expect(resolveTheme("dark", false)).toBe("dark"); });
  it("follows the device in system mode", () => { expect(resolveTheme("system", true)).toBe("dark"); expect(resolveTheme("system", false)).toBe("light"); });
});
