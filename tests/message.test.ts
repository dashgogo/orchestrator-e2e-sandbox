import { describe, expect, it } from "vitest";
import { createMessage, GREETING_PREFIX } from "../src/message.js";

describe("GREETING_PREFIX", () => {
  it("exports the greeting prefix", () => {
    expect(GREETING_PREFIX).toBe("Hello, ");
  });
});

describe("createMessage", () => {
  it("creates a greeting for a name", () => {
    expect(createMessage("Orchestrator")).toBe("Hello, Orchestrator!");
  });

  it("normalizes surrounding whitespace", () => {
    expect(createMessage("  Codex  ")).toBe("Hello, Codex!");
  });

  it("rejects an empty name", () => {
    expect(() => createMessage("   ")).toThrow("name must not be empty");
  });
});
