import { NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { loginUser } from "../actions/user";
import { collections, dbConnect } from "./dbConnect";
import { loginSchema } from "../types";
const db = await dbConnect(collections.users);
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {},
      async authorize(credentials): Promise<any> {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const { user, success } = await loginUser(parsed.data);

        try {
          if (user && success) {
            return user
          }
          return null;
        } catch (error) {
          console.error("Authorization error:", error);
          return null;
        }
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),

    GithubProvider({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      const {provider} = account || {};
      try {
        if (provider !== "credentials") {
          const { email, name, image } = user;
          const existUser = await db.findOne({ email, provider });

          if (!existUser) {
            await db.insertOne({
              email,
              name,
              image,
              role: "user",
              provider: account?.provider,
            });
          } else {
            (user as any).role = existUser.role;
          }
        }
        return true;
      } catch (error) {
        console.error("Database Error: ", error);
        return false;
      }
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
};
