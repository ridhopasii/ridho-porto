export const GITHUB_ACCOUNTS = {
  // GITHUB_ID adalah OAuth client id, bukan username — jangan dicampur.
  username: process.env.GITHUB_USERNAME || "ridhopasii",
  token: process.env.GITHUB_TOKEN,
  endpoint: "/api/github",
  type: "personal",
  github_url: "https://github.com/ridhopasii",
  is_active: true,
};
