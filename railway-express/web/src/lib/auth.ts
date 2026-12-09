

import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGODB_URL as string);
const db = client.db("railwayDB");

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        minPasswordLength: 6,
        maxPasswordLength: 18,
    },
    user: {
        additionalFields: {
            userRole: {
                type: ["passenger", "operator", "admin"],
                input: false,
                defaultValue: "passenger",
                required: true,
            },
        },
    },
    database: mongodbAdapter(db, {
        client,
    }),
});
