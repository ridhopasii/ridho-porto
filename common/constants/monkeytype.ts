export const MONKEYTYPE_ACCOUNT = {
  // Username lama adalah milik template (orang lain). Isi lewat env bila
  // Ridho punya akun Monkeytype sendiri.
  username: process.env.MONKEYTYPE_USERNAME || "",
  api_key: process.env.MONKEYTYPE_API_KEY,
  endpoint: "/api/monkeytype",
  monkeytype_url: process.env.MONKEYTYPE_USERNAME
    ? `https://monkeytype.com/profile/${process.env.MONKEYTYPE_USERNAME}`
    : "https://monkeytype.com/",
  is_active: Boolean(process.env.MONKEYTYPE_USERNAME && process.env.MONKEYTYPE_API_KEY),
};
