import { AuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

const nextAuthSecret = process.env.NEXTAUTH_SECRET;
if (!nextAuthSecret && process.env.NODE_ENV === "production") {
  throw new Error("NEXTAUTH_SECRET environment variable must be set in production");
}

// Provider OAuth hanya didaftarkan bila kredensialnya ada. Sebelumnya
// Google/GitHub selalu didaftarkan dengan clientId kosong sehingga callback
// gagal dengan "client_id is required" di production.
const providers: AuthOptions["providers"] = [];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  );
}

if (process.env.GITHUB_ID && process.env.GITHUB_SECRET) {
  providers.push(
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  );
}

providers.push(
  CredentialsProvider({
    name: "Demo Login",
    credentials: {
      name: { label: "Nama (Name)", type: "text", placeholder: "Ridho Robbi Pasi" },
      email: { label: "Email", type: "email", placeholder: "ridhorobbipasi@gmail.com" },
    },
    async authorize(credentials) {
      if (credentials?.name && credentials?.email) {
        return {
          id: credentials.email,
          name: credentials.name,
          email: credentials.email,
          image: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(credentials.name)}`,
        };
      }
      return null;
    },
  }),
);

export const authOptions: AuthOptions = {
  providers,
  secret: nextAuthSecret,
};
