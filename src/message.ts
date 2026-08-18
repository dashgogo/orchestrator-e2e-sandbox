export function createMessage(name: string, suffix = ""): string {
  const normalizedName = name.trim();
  if (!normalizedName) {
    throw new Error("name must not be empty");
  }

  return `Hello, ${normalizedName}!${suffix}`;
}
