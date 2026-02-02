import asyncWrapper from "../middlewares/asyncWrapper.js";
import { fetchSummaryFromGemini } from "../services/geminiService.js";
import appError from "../utils/appError.js";
import {statusText} from "../utils/statusText.js";

// export const handleSummarize = asyncWrapper(async (req, res, next) => {
//     const { text } = req.body;

//     if (!text) {
//         const error = appError.create('Text is required', 400, statusText.FAIL);
//         return next(error);
//     }

//     // الـ asyncWrapper سيمسك أي خطأ يخرج من هنا تلقائياً
//     const summary = await fetchSummaryFromGemini(text, process.env.GEMINI_API_KEY);

//     res.status(200).json({
//         status: statusText.SUCCESS,
//         data: { summary }
//     });
// });



export const handleSummarize = asyncWrapper(async (req, res, next) => {
    const { text } = req.body;

    if (!text) {
        const error = appError.create('Text is required', 400, statusText.FAIL);
        return next(error);
    }

    // هنا الـ Service هي اللي بتتعامل مع الـ Hybrid Logic
    const summary = await fetchSummaryFromGemini(text, process.env.GEMINI_API_KEY);

    res.status(200).json({
        status: statusText.SUCCESS,
        data: { 
            summary,
            // اختيارياً: ممكن تضيف flag هنا لو عايز تعرف المصدر
            source: summary.includes("(Summarized by Local AI)") ? "Local" : "Cloud"
        }
    });
});