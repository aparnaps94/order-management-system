const Order = require("../models/Order");

exports.createOrder = async (req, res) => {
    try {
        const order = new Order(req.body);

        await order.save();

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getOrders = async (req, res) => {
    try {

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const skip = (page - 1) * limit;

        const orders = await Order.find()
            .populate("product")
            .populate("customer")
            .populate("seller")
            .populate("manufacturer")
            .skip(skip)
            .limit(limit);

        res.json(orders);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.mostOrderedProducts = async (req, res) => {
    try {

        const result = await Order.aggregate([
            {
                $group: {
                    _id: "$product",
                    totalOrders: { $sum: "$quantity" }
                }
            },
            {
                $sort: { totalOrders: -1 }
            },
            {
                $lookup: {
                    from: "products",
                    localField: "_id",
                    foreignField: "_id",
                    as: "product"
                }
            }
        ]);

        res.json(result);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.monthlyReport = async (req, res) => {
    try {

        const report = await Order.aggregate([
            {
                $group: {
                    _id: {
                        month: { $month: "$createdAt" },
                        year: { $year: "$createdAt" }
                    },
                    totalOrders: { $sum: 1 },
                    revenue: { $sum: "$totalPrice" }
                }
            },
            {
                $sort: { "_id.year": 1, "_id.month": 1 }
            }
        ]);

        res.json(report);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};