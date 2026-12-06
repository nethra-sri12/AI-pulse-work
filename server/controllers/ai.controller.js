const get_gemini_client = require("../config/gemini");

// AI SUMMARY
const generate_summary = async (req, res) => {
    try {
        const { text } = req.body || {};

        if (typeof text !== "string" || text.trim() === "") {
            return res.status(400).json({
                message: "Text is required"
            });
        }

        const ai = get_gemini_client();

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `Summarize this text in simple points:\n\n${text}`
        });

        return res.status(200).json({
            message: "Summary generated successfully",
            summary: response.text
        });

    } catch (error) {
        console.error("AI Summary Error:", error.message);

        return res.status(500).json({
            message: "Error generating AI summary"
        });
    }
};


// ASK YOUR DOCUMENTS
const ask_documents = async (req, res) => {
    try {
        const { document_text, question } = req.body || {};

        if (
            typeof document_text !== "string" ||
            document_text.trim() === "" ||
            typeof question !== "string" ||
            question.trim() === ""
        ) {
            return res.status(400).json({
                message: "Document text and question are required"
            });
        }

        const ai = get_gemini_client();

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `Answer the question using only the document below.
If the answer is not available in the document, say so.

Document:
${document_text}

Question:
${question}`
        });

        return res.status(200).json({
            message: "Answer generated successfully",
            answer: response.text
        });

    } catch (error) {
        console.error("Ask Documents Error:", error.message);

        return res.status(500).json({
            message: "Error answering document question"
        });
    }
};


// EXPORT FUNCTIONS
module.exports = {
    generate_summary,
    ask_documents
};
