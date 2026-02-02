import { pipeline } from '@xenova/transformers';

let localSummarizer;


const getLocalSummarizer = async () => {
    if (!localSummarizer) {
        console.log("Initializing T5-Small Local Model...");
        localSummarizer = await pipeline('summarization', 'Xenova/t5-small');
    }
    return localSummarizer;
};

export const fetchSummaryFromGemini = async (text, apiKey) => {

    try {
        const modelName = "gemini-1.5-flash"; 
        const url = `https://generativelanguage.googleapis.com/v1/models/${modelName}:generateContent?key=${apiKey}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: `Summarize: ${text}` }] }]
            })
        });

        const data = await response.json();
        const result = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (result) return result;
        
        throw new Error("Gemini returned empty result");

    } catch (error) {
        console.warn("Gemini Cloud Failed, falling back to T5-Small Local...");

        
        try {
            const summarizer = await getLocalSummarizer();
            const output = await summarizer(text, {
                max_new_tokens: 100,
                chunk_length: 512
            });
            return output[0].summary_text + " (Summarized by Local AI)";
        } catch (localError) {
            console.error("Local Model Error:", localError);
            return "Summary failed on both Cloud and Local models.";
        }
    }
};