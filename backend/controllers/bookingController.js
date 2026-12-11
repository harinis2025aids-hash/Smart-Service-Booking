
const Booking = require("../models/booking");
const Service = require("../models/service");

// Create a new booking
const createBooking = async (req, res) => {
    try {
        const { service, bookingDate, address } = req.body;

        // Check required fields
        if (!service || !bookingDate || !address) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        // Check whether service exists
        const selectedService = await Service.findById(service);

        if (!selectedService || !selectedService.isAvailable) {
            return res.status(404).json({
                message: "Service not found or unavailable"
            });
        }

        // Create booking
        const booking = await Booking.create({
            customer: req.user.id,
            service: selectedService._id,
            bookingDate,
            address,
            totalPrice: selectedService.price
        });

        res.status(201).json({
            message: "Booking created successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get bookings of logged-in customer
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            customer: req.user.id
        }).populate("service", "name category price");

        res.status(200).json(bookings);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createBooking,
    getMyBookings
};
