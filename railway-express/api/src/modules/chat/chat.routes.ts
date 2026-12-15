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
