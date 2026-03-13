const Product = require("../models/Product");

exports.addProduct = async (req, res) => {
    try {
        const product = new Product(req.body);

        await product.save();

        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
exports.updateProductStatus = async (req, res) => {
    try {

        const { status, updatedByType, updatedById } = req.body;

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            {
                status,
                lastUpdatedBy: updatedByType,
                updatedById
            },
            { new: true }
        );

        res.json(product);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
exports.getFaultyProducts = async (req, res) => {
    try {

        const products = await Product.find({ status: "faulty" })
            .populate("manufacturer")
            .populate("seller");

        res.json(products);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }};