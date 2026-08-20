export function createMessage(name: string, punctuation?: string): string {
  const normalizedName = name.trim();
  if (!normalizedName) {
    throw new Error("name must not be empty");
  }

  return `Hello, ${normalizedName}${punctuation ?? "!"}`;
}
