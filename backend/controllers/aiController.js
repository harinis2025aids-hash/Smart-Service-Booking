
const { getAIRecommendation } = require("../services/aiService");

const recommendService = async (req, res) => {
    try {
        const { problem } = req.body;

        // Check whether problem is provided
        if (!problem || !problem.trim()) {
            return res.status(400).json({
                message: "Please describe your problem"
            });
        }

        // Get recommendation from Gemini
        const recommendation = await getAIRecommendation(problem);

        res.status(200).json({
            message: "AI recommendation generated successfully",
            problem,
            recommendation
        });

    } catch (error) {
        console.error("AI Error:", error.message);

        res.status(500).json({
            message: "Failed to generate AI recommendation",
            error: error.message
        });
    }
};

module.exports = { recommendService };
