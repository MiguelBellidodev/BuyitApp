import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  providers: [
    // Proveedor Oficial de Google OAuth 2.0
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "demo-google-client-id",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "demo-google-client-secret",
    }),

    // Proveedor Demo de Contingencia para testing ágil sin credenciales de Google Cloud
    CredentialsProvider({
      id: "demo-google",
      name: "Google Demo",
      credentials: {
        email: { label: "Email", type: "text" },
        name: { label: "Name", type: "text" },
      },
      async authorize(credentials) {
        const email = credentials?.email || "comerciante.demo@buyit.app";
        const name = credentials?.name || "Martín Benítez (Demo)";
        const image = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&fit=crop";

        try {
          let user = await prisma.user.findUnique({
            where: { email },
            include: { stores: true },
          });

          if (!user) {
            user = await prisma.user.create({
              data: {
                email,
                name,
                image,
                role: "MERCHANT",
              },
              include: { stores: true },
            });
          }

          return {
            id: user.id,
            name: user.name,
            email: user.email,
            image: user.image,
            role: user.role,
          };
        } catch {
          return {
            id: "user-demo-id",
            name,
            email,
            image,
            role: "MERCHANT",
          };
        }
      },
    }),
  ],

  pages: {
    signIn: "/login",
    newUser: "/onboarding",
  },

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async signIn({ user, account }) {
      if (!user.email) return false;

      try {
        let dbUser = await prisma.user.findUnique({
          where: { email: user.email },
        });

        if (!dbUser) {
          dbUser = await prisma.user.create({
            data: {
              email: user.email,
              name: user.name || "Nuevo Comerciante",
              image: user.image || null,
              role: "MERCHANT",
            },
          });
        }
      } catch (e) {
        console.warn("⚠️ [Auth SignIn] Prisma fallback activo.");
      }

      return true;
    },

    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role || "MERCHANT";
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET || "buyit-secret-super-secure-key-2026",
};
