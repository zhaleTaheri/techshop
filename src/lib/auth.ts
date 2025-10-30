import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        console.log("🔐 Login attempt:", credentials?.email);

        if (!credentials?.email || !credentials?.password) {
          console.log("Missing credentials");
          return null;
        }
        const users = [
          {
            id: "1",
            name: "John Doe",
            email: "user@example.com",
            password: bcrypt.hashSync("password123", 10),
            role: "user",
          },
          {
            id: "2",
            name: "Admin User",
            email: "admin@example.com",
            password: bcrypt.hashSync("admin123", 10),
            role: "admin",
          },
        ];

        const user = users.find((u) => u.email === credentials.email);

        if (!user) {
          console.log("User not found");
          return null;
        }

        const isValid = await bcrypt.compare(
          credentials.password as string,
          user.password
        );

        if (!isValid) {
          console.log("Invalid password");
          return null;
        }

        console.log("Login successful!");
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string;
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/auth/login",
  },
});
