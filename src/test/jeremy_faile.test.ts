import { describe, expect, it } from "vitest";
describe("intentional failing test", () => {
  it("should add 1 + 1 to equal 2", () => {
    expect(1 + 1).toBe(3);
  });
});