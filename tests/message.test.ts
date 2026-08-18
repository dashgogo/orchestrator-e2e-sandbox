import { describe, expect, it } from "vitest";
import { createMessage } from "../src/message.js";

describe("createMessage", () => {
  it("creates a greeting for a name", () => {
    expect(createMessage("Orchestrator")).toBe("Hello, Orchestrator!");
  });

  it("appends an optional suffix", () => {
    expect(createMessage("Orchestrator", " :)")).toBe(
      "Hello, Orchestrator! :)",
    );
  });

  it("normalizes surrounding whitespace", () => {
    expect(createMessage("  Codex  ")).toBe("Hello, Codex!");
  });

  it("rejects an empty name", () => {
    expect(() => createMessage("   ")).toThrow("name must not be empty");
  });
});
