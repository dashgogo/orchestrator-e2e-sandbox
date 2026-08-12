export function createMessage(name: string, punctuation = "!"): string {
  const normalizedName = name.trim();
  if (!normalizedName) {
    throw new Error("name must not be empty");
  }
  if (!punctuation.trim()) {
    throw new Error("punctuation must not be empty");
  }

  return `Hello, ${normalizedName}${punctuation}`;
}
