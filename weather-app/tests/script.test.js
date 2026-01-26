import { formatCity } from "../src/script.js";

test("formatCity trims and lowercases text", () => {
  expect(formatCity("  MOSCOW ")).toBe("moscow");
});
