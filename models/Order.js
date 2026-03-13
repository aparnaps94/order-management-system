const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
    },

    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer"
    },

    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Seller"
    },

    manufacturer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Manufacturer"
    },

    quantity: Number,

    totalPrice: Number

}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);