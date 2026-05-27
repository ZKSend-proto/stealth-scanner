import { describe, it, expect } from "vitest";
import { parseMemo } from "../lib/parse.js";

describe("parseMemo", () => {
  it("accepts well-formed nt1:", () => {
    expect(parseMemo("nt1:4mN9X3vfdLxoRpQ8K2vS7nMzqL5vY8N4t3uPx6Gw2hYC")).not.toBeNull();
  });
  it("rejects non-nt1", () => {
    expect(parseMemo("hello")).toBeNull();
    expect(parseMemo("nt2:abc")).toBeNull();
  });
});
