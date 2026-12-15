import { GoogleGenAI } from "@google/genai";
import { Router } from "express";
import 'dotenv/config';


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
chatRouter.post("/general", async (req, res) => {
    console.log("backu")
    const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

    if (!message) {
        res.status(400).send({ message: "Message is required" });
        return;
    }

    const interaction = await ai.interactions.create({
        model: process.env.GEMINI_AI_MODEL as string,
        input: message,
    });

    // stateful (just an idea not fully secure because it can mix up users info)
    // const interaction = await ai.interactions.create({
    //     model: process.env.GEMINI_AI_MODEL as string,
    //     input: message,
    //     ...(previousInteractionId && {
    //         previous_interaction_id: previousInteractionId
    //     })
    // });
    // previousInteractionId = interaction.id;

    res.send({
        msg: interaction.output_text
    });
})
