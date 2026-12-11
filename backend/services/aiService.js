
const getAIRecommendation = async (problem) => {
    const text = problem.toLowerCase();

    let service = "";
    let reason = "";

    // AC-related problems
    if (
        text.includes("ac") ||
        text.includes("air conditioner") ||
        text.includes("cooling") ||
        text.includes("air condition")
    ) {
        service = "AC Repair";
        reason = "Your problem appears to be related to air conditioning or cooling.";
    }

    // Plumbing-related problems
    else if (
        text.includes("pipe") ||
        text.includes("leak") ||
        text.includes("tap") ||
        text.includes("water") ||
        text.includes("drain") ||
        text.includes("plumbing")
    ) {
        service = "Plumbing";
        reason = "Your problem appears to be related to water supply, pipes, or drainage.";
    }

    // Electrical-related problems
    else if (
        text.includes("electric") ||
        text.includes("light") ||
        text.includes("fan") ||
        text.includes("switch") ||
        text.includes("power") ||
        text.includes("wiring")
    ) {
        service = "Electrical Repair";
        reason = "Your problem appears to be related to electrical wiring or appliances.";
    }

    else {
        return "I could not identify the exact service. Please describe whether your problem is related to AC, plumbing, or electrical work.";
    }

    return `Recommended Service: ${service}

Reason: ${reason}

Please book this service to get assistance from a professional technician.`;
};

module.exports = { getAIRecommendation };
