export const GREETING_PREFIX = "Hello, ";

export function createMessage(name: string): string {
  const normalizedName = name.trim();
  if (!normalizedName) {
    throw new Error("name must not be empty");
  }

  return `${GREETING_PREFIX}${normalizedName}!`;
}
