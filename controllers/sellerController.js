const Seller = require("../models/Seller");

exports.createSeller = async (req, res) => {
    try {

        const seller = new Seller(req.body);

        await seller.save();

        res.status(201).json(seller);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};