import { GoogleGenAI } from "@google/genai";
import { Router } from "express";
import 'dotenv/config';
import { findMatchingFaq } from "./faq.ts";
import { loadAllTrains } from "../train/train.service.ts";


export const chatRouter = Router();


const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

chatRouter.get("/general", async (req, res) => {
    const interaction = await ai.interactions.create({
        model: process.env.GEMINI_AI_MODEL as string,
        input: "Capital of Bangladesh?",
    });
    console.log(interaction.output_text);

    res.send({
        msg: interaction.output_text
    })
})


// let previousInteractionId: string | undefined;
// chatRouter.post("/general", async (req, res) => {
//     console.log("backu")
//     const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

//     if (!message) {
//         res.status(400).send({ message: "Message is required" });
//         return;
//     }

//     const interaction = await ai.interactions.create({
//         model: process.env.GEMINI_AI_MODEL as string,
//         input: message,
//     });

//     // stateful (just an idea not fully secure because it can mix up users info)
//     // const interaction = await ai.interactions.create({
//     //     model: process.env.GEMINI_AI_MODEL as string,
//     //     input: message,
//     //     ...(previousInteractionId && {
//     //         previous_interaction_id: previousInteractionId
//     //     })
//     // });
//     // previousInteractionId = interaction.id;

//     res.send({
//         msg: interaction.output_text
//     });
// })



chatRouter.post("/general", async (req, res) => {
    console.log("backu")
    const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

    if (!message) {
        res.status(400).send({ message: "Message is required" });
        return;
    }

    const faq = findMatchingFaq(message);
    let systemInstruction: string;

    if (faq) {
        systemInstruction = `You are the assistant for a railway ticketing system. The user's question matches our internal FAQ. Answer using ONLY the FAQ answer below. Keep it short and friendly. Do not invent extra policies or details.\n\nFAQ Question: ${faq.question}\nFAQ Answer: ${faq.answer}`;
    } else {
        const allTrains = await loadAllTrains();

        const trainList = allTrains
            .map(
                (train) =>
                    `- ${train.trainName} (${train.trainNumber}): ${train.from} -> ${train.to}, departs ${train.departureTime}, arrives ${train.arrivalTime}, ${train.price} BDT, ${train.totalSeats} seats`
            )
            .join("\n");

        const now = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Dhaka",
            dateStyle: "full",
            timeStyle: "short",
        }).format(new Date());

        systemInstruction = `You are the assistant for a railway ticketing system. Answer briefly and politely.
Current date and time in Bangladesh: ${now}.

Here is the current list of trains from our database:
${trainList || "No trains are currently available."}

When the user asks about trains, schedules, the next train, routes, prices, or seats, answer ONLY using the train data above. Times are in 24-hour format and trains run daily. For questions like "next train", compare the departure times with the current time above and suggest upcoming trains (if none remain today, mention the earliest train tomorrow). If the user mentions a from/to station or train name, filter accordingly. If no train matches, say so and do not invent trains, fares, seats, or schedules.
If you are unsure or the question is about a policy not covered by your data, say you do not have that information and suggest contacting support.`;
    }

    const interaction = await ai.interactions.create({
        model: process.env.GEMINI_AI_MODEL as string,
        system_instruction: systemInstruction,
        input: message,
    });

    res.send({
        msg: interaction.output_text
    });
})
