import NextAuth from "next-auth";
import Discord from "next-auth/providers/discord";
import { syncDiscordUser, getUserRole } from "@/lib/users";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Discord({
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "discord") {
        await syncDiscordUser({
          discordId: account.providerAccountId,
          username: user.name ?? "Ukendt",
          email: user.email ?? null,
          avatar: user.image ?? null,
        });
      }

      return true;
    },

    async jwt({ token, account }) {
      if (account?.provider === "discord") {
        token.discordId = account.providerAccountId;
        const role = await getUserRole(account.providerAccountId);

console.log("Discord ID:", account.providerAccountId);
console.log("Role from DB:", role);

token.discordId = account.providerAccountId;
token.role = role;
      }

      return token;
    },

    async session({ session, token }) {
      session.user.discordId = token.discordId as string;
      session.user.role = token.role as string | null;

      return session;
    },
  },
});