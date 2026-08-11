import type { NextAuthConfig } from "next-auth"
import Google from "next-auth/providers/google"

export const authConfig: NextAuthConfig = {
  secret: process.env.AUTH_SECRET,

  pages: {
    signIn: "/signIn",
    error: "/signIn",
  },

  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id
        token.role = user.role ?? "user"
        token.name = user.name
        token.email = user.email
      }
      if (trigger === "update" && session?.user) {
        token.name = session.user.name
        if (session.user.role) token.role = session.user.role
      }
      return token
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
        session.user.name = token.name as string
        session.user.email = token.email as string
      }
      return session
    },

    authorized() {
      return true // route guarding is handled in proxy.ts
    },
  },
}