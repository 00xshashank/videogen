import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";

const auth = betterAuth({
    emailAndPassword: {
        enabled: true
    },
    database: prismaAdapter(prisma, {
        provider: "postgresql"
    }),
    advanced: {
        disableCSRFCheck: true,
        disableOriginCheck: true
    }

    // trustedOrigins: [
    //     'http://localhost:3000'
    // ],
    // baseURL: "http://localhost:3000"
})

export default auth;