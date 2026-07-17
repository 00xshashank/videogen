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
        disableOriginCheck: true
    }
})

export default auth;