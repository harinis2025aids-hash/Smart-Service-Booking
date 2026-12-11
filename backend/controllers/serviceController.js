
const Service = require("../models/service");

// Add a new service
const createService = async (req, res) => {
    try {
        const { name, description, category, price, duration } = req.body;

        const service = await Service.create({
            name,
            description,
            category,
            price,
            duration
        });

        res.status(201).json({
            message: "Service created successfully",
            service
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all services
const getServices = async (req, res) => {
    try {
        const services = await Service.find({ isAvailable: true });

        res.status(200).json(services);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createService,
    getServices
};
