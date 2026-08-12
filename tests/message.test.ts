import { describe, expect, it } from "vitest";
import { createMessage } from "../src/message.js";

describe("createMessage", () => {
  it("creates a greeting for a name", () => {
    expect(createMessage("Orchestrator")).toBe("Hello, Orchestrator!");
  });

  it("uses a custom punctuation mark", () => {
    expect(createMessage("Orchestrator", "?")).toBe("Hello, Orchestrator?");
    expect(createMessage("Orchestrator", ".")).toBe("Hello, Orchestrator.");
  });

  it("rejects whitespace-only punctuation", () => {
    expect(() => createMessage("Orchestrator", "   ")).toThrow(
      "punctuation must not be empty",
    );
  });

  it("normalizes surrounding whitespace", () => {
    expect(createMessage("  Codex  ")).toBe("Hello, Codex!");
  });

  it("rejects an empty name", () => {
    expect(() => createMessage("   ")).toThrow("name must not be empty");
  });
});
