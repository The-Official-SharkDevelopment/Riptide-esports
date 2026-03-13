import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET || "riptide-dev-secret",
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials.password) return null;

        // Simple demo admin auth; replace with real Supabase or provider-based auth.
        const isAdmin =
          credentials.username === (process.env.ADMIN_USER || "admin") &&
          credentials.password === (process.env.ADMIN_PASSWORD || "riptide-admin");

        if (!isAdmin) return null;

        return {
          id: "admin",
          name: "Riptide Admin",
          role: "admin",
        } as any;
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = (token as any).role ?? "admin";
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        (token as any).role = (user as any).role ?? "admin";
      }
      return token;
    },
  },
};

