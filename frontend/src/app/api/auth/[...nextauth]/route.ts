import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

const handler = NextAuth({
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_ID || "mock-client-id",
            clientSecret: process.env.GOOGLE_SECRET || "mock-client-secret",
            profile(profile) {
                return {
                    id: profile.sub,
                    name: profile.name,
                    email: profile.email,
                };
            }
        }),
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email", placeholder: "you@example.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                // Simple mock authentication: any non-empty input is approved for mockup purposes
                if (credentials?.email && credentials?.password) {
                    const extractedName = credentials.email.split("@")[0].replace(/[^a-zA-Z]/g, " ");
                    const formattedName = extractedName.charAt(0).toUpperCase() + extractedName.slice(1);
                    return {
                        id: "1",
                        name: formattedName.trim() || "User",
                        email: credentials.email,
                    };
                }
                return null;
            }
        })
    ],
    pages: {
        signIn: '/login', // Custom login page
    },
    session: {
        strategy: "jwt",
    }
});

export { handler as GET, handler as POST };
