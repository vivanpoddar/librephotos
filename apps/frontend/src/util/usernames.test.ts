import { describe, expect, it } from "vitest";
import { foldedUsername, sameUsername } from "./usernames";

describe("usernames compared as the server does", () => {
  it("folds case", () => {
    expect(sameUsername("Anna", "anna")).toBe(true);
    expect(sameUsername("ANNA", "anna")).toBe(true);
  });

  it("folds compatibility forms with NFKC before the case", () => {
    expect(foldedUsername("Ａｎｎａ")).toBe("anna");
    expect(sameUsername("Jürgen", "JU\u0308RGEN")).toBe(true);
  });

  it("tells different names apart", () => {
    expect(sameUsername("anna", "anne")).toBe(false);
  });
});
