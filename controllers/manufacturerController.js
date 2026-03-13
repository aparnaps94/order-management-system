const Manufacturer = require("../models/Manufacturer");

exports.createManufacturer = async (req, res) => {
    try {

        const manufacturer = new Manufacturer(req.body);

        await manufacturer.save();

        res.status(201).json(manufacturer);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};