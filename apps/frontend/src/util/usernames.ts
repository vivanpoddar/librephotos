export const foldedUsername = (username: string) => username.normalize("NFKC").toLowerCase();

export const sameUsername = (one: string, other: string) => foldedUsername(one) === foldedUsername(other);
