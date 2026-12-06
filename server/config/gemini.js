const { GoogleGenAI } = require("@google/genai");

const get_gemini_client = () => {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("Gemini API key is missing");
    }

    return new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });
};

module.exports = get_gemini_client;