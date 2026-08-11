
//  // optimise version
// import NextAuth from "next-auth";
// import Credentials from "next-auth/providers/credentials";
// import Google from "next-auth/providers/google";
// import { MongoDBAdapter } from "@auth/mongodb-adapter";
// import { compare } from "bcryptjs";

// import clientPromise from "@/lib/database/client-promise";
// import dbConnect from "@/lib/database/db";
// import {User} from "@/lib/models/user-model";

// export const { handlers, auth, signIn, signOut } = NextAuth({
//   secret: process.env.AUTH_SECRET,

//   adapter: MongoDBAdapter(clientPromise),

//   session: {
//     strategy: "jwt",
//     maxAge: 30 * 24 * 60 * 60,
//   },

//   pages: {
//     signIn: "/signIn",
//     error: "/signIn",
//   },

//   providers: [
//     Google({
//       clientId: process.env.GOOGLE_CLIENT_ID!,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//     }),

//     Credentials({
//       name: "credentials",
//       credentials: {
//         email: { label: "Email", type: "email" },
//         password: { label: "Password", type: "password" },
//       },

//       async authorize(credentials) {
//         if (!credentials?.email || !credentials?.password) {
//           throw new Error("Invalid credentials");
//         }

//         const email = credentials.email as string;
//         const password = credentials.password as string;

//         await dbConnect();

//         const user = await User.findOne({ email }).select("+password");

//         if (!user?.password) {
//           throw new Error("Invalid credentials");
//         }

//         const isValid = await compare(password, user.password);

//         if (!isValid) {
//           throw new Error("Invalid credentials");
//         }

//         return {
//           id: user._id.toString(),
//           name: user.name,
//           email: user.email,
//           role: user.role ?? "user",
//         };
//       },
//     }),
//   ],

//   callbacks: {
//     async jwt({ token, user, trigger, session }) {
//       // Initial login
//       if (user) {
//         token.id = user.id;
//         token.role = (user as any).role ?? "user";
//         token.name = user.name;
//         token.email = user.email;
//       }

//       // client update (optional profile update)
//       if (trigger === "update" && session?.user) {
//         token.name = session.user.name;
//         if (session.user.role) {
//           token.role = session.user.role;
//         }
//       }

//       return token;
//     },

//     async session({ session, token }) {
//       if (session.user) {
//         session.user.id = token.id as string;
//         session.user.role = token.role as string;
//         session.user.name = token.name as string;
//         session.user.email = token.email as string;
//       }

//       return session;
//     },
//   },

//   events: {
//     async createUser({ user }) {
//       await dbConnect();

//       await User.findByIdAndUpdate(user.id, {
//         name: user.name ?? user.email?.split("@")[0],
//         role: "user",
//       });
//     },
//   },
// });




import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { MongoDBAdapter } from "@auth/mongodb-adapter"
import { compare } from "bcryptjs"

import { authConfig } from "./auth.config"
import clientPromise from "@/lib/database/client-promise"
import dbConnect from "@/lib/database/db"
import { User } from "@/lib/models/user-model"

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,

  adapter: MongoDBAdapter(clientPromise),

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },

  providers: [
    ...authConfig.providers,

    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials")
        }

        const email = credentials.email as string
        const password = credentials.password as string

        await dbConnect()

        const user = await User.findOne({ email }).select("+password")

        if (!user?.password) {
          throw new Error("Invalid credentials")
        }

        const isValid = await compare(password, user.password)

        if (!isValid) {
          throw new Error("Invalid credentials")
        }

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role ?? "user",
        }
      },
    }),
  ],

  events: {
    async createUser({ user }) {
      await dbConnect()
      await User.findByIdAndUpdate(user.id, {
        name: user.name ?? user.email?.split("@")[0],
        role: "user",
      })
    },
  },
})