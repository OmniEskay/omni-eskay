export function formatRepoName(repoName) {
  if (!repoName) {
    return "";
  }

  const normalized = String(repoName)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");

  const tokens = normalized.split(" ").filter(Boolean);

  while (tokens.length > 1 && tokens[tokens.length - 1].toLowerCase() === "vite") {
    tokens.pop();
  }

  return tokens
    .map((token) => {
      const lower = token.toLowerCase();

      if (lower === "p2p") {
        return "P2P";
      }

      if (lower === "app") {
        return "App";
      }

      if (/^[0-9]+$/.test(token)) {
        return token;
      }

      if (/[0-9]/.test(token)) {
        return token.toUpperCase();
      }

      if (token.length <= 3) {
        return token.toUpperCase();
      }

      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}
